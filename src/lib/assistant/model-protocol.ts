import type { ChatMessage } from './prompt';

/** The small language model, downloaded from Hugging Face and run in the visitor's browser. Apache-2.0. */
export const MODEL_ID = 'HuggingFaceTB/SmolLM2-360M-Instruct';

/** Download sizes shown before the visitor agrees: compressed weights for a graphics card, or for the processor. */
export const DOWNLOAD_NOTE = '270–390 MB, once';

export type WorkerRequest = { type: 'load' } | { type: 'generate'; id: number; messages: ChatMessage[] } | { type: 'stop' };

export type WorkerResponse =
  | { type: 'progress'; percent: number }
  | { type: 'ready'; device: 'webgpu' | 'wasm' }
  | { type: 'load-error' }
  | { type: 'answer'; id: number; text: string }
  | { type: 'answer-error'; id: number };
