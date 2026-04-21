'use client';

import { motion } from 'framer-motion';
import { experiences } from '@/lib/data/experience';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Briefcase } from 'lucide-react';

export function Timeline() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-[#0d1224]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Career"
          title="Work "
          highlight="Experience"
          description="My professional journey building web solutions for clients around the world."
        />

        <div className="mt-14 relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative flex gap-6"
              >
                {/* Icon */}
                <div className="relative z-10 shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>

                {/* Content */}
                <div className="glass rounded-2xl p-6 flex-1 hover:border-indigo-500/30 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-indigo-600 dark:text-indigo-400 font-medium text-sm">
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-500 bg-slate-100 dark:bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="space-y-1.5 mb-4">
                    {exp.achievements.map((a, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span className="text-indigo-500 mt-1 shrink-0">▸</span>
                        {a}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
