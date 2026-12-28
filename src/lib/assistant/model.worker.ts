import { InterruptableStoppingCriteria, pipeline, type ProgressInfo, type TextGenerationPipeline } from '@huggingface/transformers';
import { MODEL_ID, type WorkerRequest, type WorkerResponse } from './model-protocol';

const MAX_NEW_TOKENS = 80;

const post = (message: WorkerResponse) => self.postMessage(message);
const stopper = new InterruptableStoppingCriteria();
let generator: TextGenerationPipeline | null = null;

/** The small f16 weights need a graphics card with half-precision support. */
async function canUseGpu(): Promise<boolean> {
  try {
    const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<{ features: { has(name: string): boolean } } | null> } }).gpu;
    const adapter = await gpu?.requestAdapter();
    return adapter?.features.has('shader-f16') ?? false;
  } catch {
    return false;
  }
}

async function create(device: 'webgpu' | 'wasm'): Promise<void> {
  let last = -1;
  generator = await pipeline('text-generation', MODEL_ID, {
    device,
    dtype: device === 'webgpu' ? 'q4f16' : 'q4',
    progress_callback: (info: ProgressInfo) => {
      if (info.status !== 'progress_total') return;
      const percent = Math.floor(info.progress);
      if (percent !== last) post({ type: 'progress', percent });
      last = percent;
    },
  });
  // A first tiny run compiles the model, and shows now rather than later whether this device can run it.
  await generator('Hi', { max_new_tokens: 1 });
  post({ type: 'ready', device });
}

async function load(): Promise<void> {
  try {
    if (await canUseGpu()) {
      try {
        return await create('webgpu');
      } catch (error) {
        console.warn('Assistant model: graphics card failed, using the processor', error);
      }
    }
    await create('wasm');
  } catch (error) {
    console.error('Assistant model could not start', error);
    generator = null;
    post({ type: 'load-error' });
  }
}

async function generate(request: Extract<WorkerRequest, { type: 'generate' }>): Promise<void> {
  if (!generator) return post({ type: 'answer-error', id: request.id });
  try {
    stopper.reset();
    const output = await generator(request.messages, {
      max_new_tokens: MAX_NEW_TOKENS,
      do_sample: false,
      repetition_penalty: 1.1,
      stopping_criteria: stopper,
    });
    const reply = (output as { generated_text: { content: string }[] }[])[0].generated_text.at(-1)?.content ?? '';
    post({ type: 'answer', id: request.id, text: reply.trim() });
  } catch (error) {
    console.error('Assistant model could not answer', error);
    post({ type: 'answer-error', id: request.id });
  }
}

self.addEventListener('message', (event: MessageEvent<WorkerRequest>) => {
  if (event.data.type === 'load') void load();
  else if (event.data.type === 'generate') void generate(event.data);
  else stopper.interrupt();
});
