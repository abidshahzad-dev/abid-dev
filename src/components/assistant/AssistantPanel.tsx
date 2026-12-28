'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, Sparkles, X } from 'lucide-react';
import { answerFromSite, type AssistantLink, SUGGESTIONS } from '@/lib/assistant/answer';
import { DOWNLOAD_NOTE } from '@/lib/assistant/model-protocol';
import { buildMessages, completeSentences, isGrounded } from '@/lib/assistant/prompt';
import { useModel } from '@/lib/assistant/use-model';
import { cn } from '@/lib/utils';

interface Message {
  id: number;
  from: 'visitor' | 'assistant';
  text: string;
  links?: AssistantLink[];
  /** Written by the model rather than taken from the site as it is. */
  written?: boolean;
}

const WELCOME: Message = {
  id: 0,
  from: 'assistant',
  text: "Hi! I can answer questions about Abid's services, prices, projects and experience.",
};

const MAX_QUESTION = 300;

export function AssistantPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const model = useModel();
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, busy, open]);

  const add = (message: Omit<Message, 'id'>) => setMessages((current) => [...current, { ...message, id: nextId.current++ }]);

  const send = async (raw: string) => {
    const text = raw.trim().slice(0, MAX_QUESTION);
    if (!text || busy) return;
    setQuestion('');
    add({ from: 'visitor', text });
    const instant = answerFromSite(text);
    if (model.state.status === 'ready' && instant.context.length) {
      setBusy(true);
      const written = completeSentences((await model.ask(buildMessages(text, instant.context))) ?? '');
      setBusy(false);
      if (isGrounded(written, text, instant.context)) {
        add({ from: 'assistant', text: written, links: instant.links.slice(0, 1), written: true });
        return;
      }
    }
    add({ from: 'assistant', text: instant.text, links: instant.links });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void send(question);
  };

  return (
    <section
      role="dialog"
      aria-label="Site assistant"
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
      }}
      className={cn(
        'fixed inset-x-3 bottom-3 z-[60] flex flex-col h-[min(34rem,calc(100dvh-1.5rem))] sm:left-auto sm:right-5 sm:bottom-5 sm:w-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] shadow-2xl shadow-black/30',
        !open && 'hidden'
      )}
    >
      <header className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-white/10">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Ask about Abid&apos;s work</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close assistant"
          className="p-2 -mr-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      <div ref={log} role="log" aria-live="polite" className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={cn('flex flex-col', message.from === 'visitor' ? 'items-end' : 'items-start')}>
            <p
              className={cn(
                'max-w-[88%] px-3.5 py-2.5 text-sm leading-relaxed rounded-2xl whitespace-pre-line [overflow-wrap:anywhere]',
                message.from === 'visitor'
                  ? 'bg-indigo-600 text-white rounded-br-md'
                  : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 rounded-bl-md'
              )}
            >
              {message.text}
            </p>
            {message.written && <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">Written by AI, so check the page for details</span>}
            {!!message.links?.length && (
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5">
                {message.links.map((link) => (
                  <Link key={link.href} href={link.href} className="text-xs font-medium text-indigo-600 dark:text-indigo-400 underline-offset-2 hover:underline">
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
        {messages.length === 1 && (
          <div className="flex flex-col items-start gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => void send(suggestion)}
                className="px-3 py-2 text-left text-sm text-indigo-600 dark:text-indigo-300 border border-indigo-500/30 rounded-xl hover:bg-indigo-500/10 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
        {busy && <p className="text-sm text-slate-500 dark:text-slate-400 motion-safe:animate-pulse">Writing an answer…</p>}
      </div>

      <div className="px-4 pt-2 text-xs text-slate-500 dark:text-slate-400">
        {(model.state.status === 'off' || model.state.status === 'failed') && (
          <button type="button" onClick={model.start} className="flex items-center gap-1.5 py-1 text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden />
            {model.state.status === 'off' ? `Turn on AI answers (downloads ${DOWNLOAD_NOTE})` : "AI answers couldn't start on this device. Try again"}
          </button>
        )}
        {model.state.status === 'loading' && (
          <div className="flex items-center gap-2 py-1">
            <progress value={model.state.percent} max={100} aria-label="AI model download" className="flex-1 h-1.5 appearance-none rounded-full overflow-hidden bg-slate-200 dark:bg-white/10 [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-indigo-500 [&::-moz-progress-bar]:bg-indigo-500" />
            <span className="tabular-nums">{model.state.percent < 100 ? `${model.state.percent}%` : 'Starting…'}</span>
            <button type="button" onClick={model.turnOff} className="underline-offset-2 hover:underline">
              Cancel
            </button>
          </div>
        )}
        {model.state.status === 'ready' && (
          <div className="flex items-center justify-between gap-2 py-1">
            <span>AI answers are on and run on your device</span>
            <button type="button" onClick={model.turnOff} className="underline-offset-2 hover:underline">
              Turn off
            </button>
          </div>
        )}
      </div>

      <form onSubmit={submit} className="flex items-center gap-2 p-3">
        <input
          ref={input}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={MAX_QUESTION}
          aria-label="Your question"
          placeholder="Ask a question"
          autoComplete="off"
          className="flex-1 min-w-0 px-3.5 py-2.5 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 bg-slate-100 dark:bg-white/5 border border-transparent focus:border-indigo-500 rounded-xl outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={busy || !question.trim()}
          aria-label="Send"
          className="shrink-0 p-2.5 text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:hover:bg-indigo-600 rounded-xl transition-colors"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </form>
    </section>
  );
}
