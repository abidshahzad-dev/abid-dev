'use client';

import { motion } from 'framer-motion';
import { skills } from '@/lib/data/skills';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function Skills() {
  return (
    <section className="section-padding bg-white dark:bg-[#050816]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Expertise"
          title="Skills & "
          highlight="Technologies"
          description="Technologies I've worked with extensively across projects big and small."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((category, ci) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-sm font-bold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 mb-6">
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {skill.name}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: si * 0.05 + ci * 0.1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
