'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function CTASection() {
  return (
    <section className="section-padding bg-white dark:bg-bg-primary relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-100 bg-indigo-600/10 dark:bg-indigo-600/15 blur-[100px] rounded-full" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Availability indicator */}
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-green-600 dark:text-green-400 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Currently accepting projects
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-5 leading-tight">
            Got a project in mind?
            <br />
            <span className="gradient-text">Let&apos;s build it right.</span>
          </h2>

          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">
            Most projects start with a 30-minute call. No sales pitch — just an honest look at your problem and whether I&apos;m the right person to solve it.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <Button href="/contact" size="lg" variant="primary">
              <MessageSquare className="w-4 h-4" />
              Start the Conversation
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="/projects" size="lg" variant="secondary">
              <Calendar className="w-4 h-4" />
              View My Work First
            </Button>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 dark:text-slate-500">
            {[
              'Reply within 24 hours',
              'No-obligation conversation',
              'Fixed-price projects available',
            ].map((signal) => (
              <span key={signal} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-indigo-500" />
                {signal}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
