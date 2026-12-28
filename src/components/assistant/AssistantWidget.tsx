'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

// The panel brings the site content with it, so it is only fetched when a visitor opens the chat.
const AssistantPanel = dynamic(() => import('./AssistantPanel').then((module) => module.AssistantPanel), { ssr: false });

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  // Once opened the panel stays mounted, so the conversation and a loaded model survive closing it.
  const [opened, setOpened] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  };

  return (
    <>
      <button
        ref={launcher}
        type="button"
        onClick={() => {
          setOpened(true);
          setOpen(true);
        }}
        aria-label="Ask the assistant"
        aria-expanded={open}
        className={cn(
          'fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full shadow-lg hover:from-indigo-500 hover:to-purple-500 hover:shadow-indigo-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
          open && 'invisible'
        )}
      >
        <MessageCircle className="w-5 h-5" aria-hidden />
        <span className="hidden sm:inline">Ask about my work</span>
      </button>
      {opened && <AssistantPanel open={open} onClose={close} />}
    </>
  );
}
