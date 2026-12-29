"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, X } from "lucide-react";
import {
  answerFromSite,
  type AssistantLink,
  SUGGESTIONS,
} from "@/lib/assistant/answer";
import { askServer } from "@/lib/assistant/ask";
import { MAX_QUESTION } from "@/lib/assistant/chat";
import { cn } from "@/lib/utils";
import { AnswerText } from "./AnswerText";

interface Message {
  id: number;
  from: "visitor" | "assistant";
  text: string;
  links?: AssistantLink[];
  /** The site's own text, shown when a live answer could not be had. */
  saved?: boolean;
}

const WELCOME: Message = {
  id: 0,
  from: "assistant",
  text: "Hi! Ask me about Abid's work, or tell me about your project and I'll say how he can help.",
};

export function AssistantPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, busy, open]);

  const send = async (raw: string) => {
    const text = raw.trim().slice(0, MAX_QUESTION);
    if (!text || busy) return;
    const asked: Message = { id: nextId.current++, from: "visitor", text };
    const answerId = nextId.current++;
    const show = (answer: Omit<Message, "id" | "from">) =>
      setMessages((current) => [
        ...current.filter((message) => message.id !== answerId),
        { ...answer, id: answerId, from: "assistant" },
      ]);
    const conversation = [
      ...messages.filter((message) => message !== WELCOME),
      asked,
    ];
    setQuestion("");
    setMessages((current) => [...current, asked]);
    setBusy(true);
    try {
      await askServer(
        conversation.map((message) => ({
          role: message.from === "visitor" ? "user" : "assistant",
          content: message.text,
        })),
        (answer) => show({ text: answer }),
      );
    } catch {
      const { text: savedText, links } = answerFromSite(text);
      show({ text: savedText, links, saved: true });
    }
    setBusy(false);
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
        if (event.key === "Escape") onClose();
      }}
      className={cn(
        "fixed inset-x-3 bottom-3 z-[60] flex flex-col h-[min(34rem,calc(100dvh-1.5rem))] sm:left-auto sm:right-5 sm:bottom-5 sm:w-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] shadow-2xl shadow-black/30",
        !open && "hidden",
      )}
    >
      <header className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-white/10">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
          Ask about Abid&apos;s work
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close assistant"
          className="p-2 -mr-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </header>
      <div
        ref={log}
        role="log"
        aria-live="polite"
        aria-busy={busy}
        className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex flex-col",
              message.from === "visitor" ? "items-end" : "items-start",
            )}
          >
            <p
              className={cn(
                "max-w-[88%] px-3.5 py-2.5 text-sm leading-relaxed rounded-2xl whitespace-pre-line [overflow-wrap:anywhere]",
                message.from === "visitor"
                  ? "bg-indigo-600 text-white rounded-br-md"
                  : "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 rounded-bl-md",
              )}
            >
              {message.from === "assistant" ? (
                <AnswerText text={message.text} />
              ) : (
                message.text
              )}
            </p>
            {message.saved && (
              <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Quick answer from the site. Live answers aren&apos;t available
              </span>
            )}
            {!!message.links?.length && (
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5">
                {message.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-xs font-medium text-indigo-600 dark:text-indigo-400 underline-offset-2 hover:underline"
                  >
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
        {busy && messages[messages.length - 1].from === "visitor" && (
          <p className="text-sm text-slate-500 dark:text-slate-400 motion-safe:animate-pulse">
            Writing an answer…
          </p>
        )}
      </div>
      <form
        onSubmit={submit}
        className="flex items-center gap-2 px-3 pt-3 pb-2"
      >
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
      </form>{" "}
    </section>
  );
}
