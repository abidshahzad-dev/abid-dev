'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { WorkerRequest, WorkerResponse } from './model-protocol';
import type { ChatMessage } from './prompt';

export type ModelState = { status: 'off' } | { status: 'loading'; percent: number } | { status: 'ready' } | { status: 'failed' };

/** A slow device gets the instant answer instead of a long wait. */
const ANSWER_TIMEOUT_MS = 45_000;

/** Starts the in-browser model on request and asks it questions. `ask` gives null when there is no usable reply. */
export function useModel() {
  const [state, setState] = useState<ModelState>({ status: 'off' });
  const worker = useRef<Worker | null>(null);
  const waiting = useRef(new Map<number, (text: string | null) => void>());
  const nextId = useRef(0);

  const shutDown = useCallback(() => {
    worker.current?.terminate();
    worker.current = null;
    for (const resolve of waiting.current.values()) resolve(null);
    waiting.current.clear();
  }, []);

  useEffect(() => shutDown, [shutDown]);

  const start = useCallback(() => {
    if (worker.current) return;
    const fail = () => {
      shutDown();
      setState({ status: 'failed' });
    };
    setState({ status: 'loading', percent: 0 });
    const created = new Worker(new URL('./model.worker.ts', import.meta.url), { type: 'module' });
    worker.current = created;
    created.onerror = fail;
    created.onmessage = ({ data }: MessageEvent<WorkerResponse>) => {
      if (data.type === 'progress') setState({ status: 'loading', percent: data.percent });
      else if (data.type === 'ready') setState({ status: 'ready' });
      else if (data.type === 'load-error') fail();
      else {
        waiting.current.get(data.id)?.(data.type === 'answer' ? data.text : null);
        waiting.current.delete(data.id);
      }
    };
    created.postMessage({ type: 'load' } satisfies WorkerRequest);
  }, [shutDown]);

  const turnOff = useCallback(() => {
    shutDown();
    setState({ status: 'off' });
  }, [shutDown]);

  const ask = useCallback((messages: ChatMessage[]): Promise<string | null> => {
    const current = worker.current;
    if (!current) return Promise.resolve(null);
    const id = nextId.current++;
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        current.postMessage({ type: 'stop' } satisfies WorkerRequest);
        waiting.current.delete(id);
        resolve(null);
      }, ANSWER_TIMEOUT_MS);
      waiting.current.set(id, (text) => {
        clearTimeout(timer);
        resolve(text);
      });
      current.postMessage({ type: 'generate', id, messages } satisfies WorkerRequest);
    });
  }, []);

  return { state, start, turnOff, ask };
}
