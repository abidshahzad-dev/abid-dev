'use client';

import { motion } from 'framer-motion';
import { Quote, TrendingUp } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { testimonials } from '@/lib/data/testimonials';

const avatarColors = [
  'from-indigo-500 to-purple-600',
  'from-purple-500 to-pink-600',
  'from-cyan-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
];

export function Testimonials() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Client Feedback"
          title="What Clients "
          highlight="Say"
          description="Outcomes first. These are the people who've seen the work in production."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-2xl p-7 flex flex-col gap-5 hover:border-indigo-500/30 transition-colors duration-300"
            >
              {/* Quote icon */}
              <Quote className="w-7 h-7 text-indigo-500/50 shrink-0" />

              {/* Quote text */}
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-[15px] flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Result badge */}
              {t.result && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600 dark:text-green-400 bg-green-500/8 dark:bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full self-start">
                  <TrendingUp className="w-3 h-3" />
                  {t.result}
                </div>
              )}

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-slate-100 dark:border-white/6">
                <div className={`w-10 h-10 rounded-full bg-linear-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.role}, {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
