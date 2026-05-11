'use client';

import { motion } from 'framer-motion';
import { techStackBadges } from '@/lib/data/skills';

const logos: Record<string, string> = {
  'Next.js': 'N',
  'React': 'R',
  'TypeScript': 'TS',
  'Tailwind CSS': 'TW',
  'WordPress': 'WP',
  'Drupal': 'D',
  // 'Framer Motion': 'FM',
  'Node.js': 'NJ',
  'Elementor Pro': 'EP',
  'WpBakery': 'WB',
  'Gutenberg': 'GB',
  'Bricks Builder': 'BB',
  'Contact Form 7': 'CF7',
  'Custom Post Types': 'CPT',
  'ACF': 'ACF',
};

export function TechStack() {
  const doubled = [...techStackBadges, ...techStackBadges];

  return (
    <section className="py-16 bg-slate-50 dark:bg-bg-secondary border-y border-slate-200 dark:border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-xs font-semibold tracking-widest uppercase text-slate-400 dark:text-slate-600">
          Technologies I work with
        </p>
      </div>

      <div className="relative flex overflow-hidden">
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-slate-50 dark:bg-bg-secondary to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-slate-50 dark:bg-bg-secondary to-transparent z-10" />

        <motion.div
          className="flex gap-6 pr-6"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: 'linear',
          }}
        >
          {doubled.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="flex items-center gap-3 glass px-5 py-3 rounded-xl shrink-0 hover:border-indigo-500/40 transition-all duration-300 group"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ backgroundColor: tech.color === '#ffffff' ? '#334155' : tech.color + '33', color: tech.color === '#ffffff' ? '#94a3b8' : tech.color }}
              >
                {logos[tech.name] || tech.name.charAt(0)}
              </div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
