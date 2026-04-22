'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';

const skillGroups = [
  {
    category: 'Frontend',
    color: 'indigo',
    skills: [
      'React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)',
      'Tailwind CSS', 'Framer Motion', 'HTML5 / CSS3', 'SCSS / SASS',
    ],
  },
  {
    category: 'CMS & E-commerce',
    color: 'purple',
    skills: [
      'WordPress', 'WooCommerce', 'Drupal 10', 'Sanity CMS',
      'Contentful', 'Headless CMS', 'ACF / CPT', 'Gutenberg',
    ],
  },
  {
    category: 'Backend & Tooling',
    color: 'cyan',
    skills: [
      'Node.js', 'REST APIs', 'Supabase', 'MySQL / PostgreSQL',
      'Git / GitHub', 'Vercel', 'Docker', 'Figma',
    ],
  },
];

const colorMap: Record<string, string> = {
  indigo: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
  purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
  cyan:   'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
};

const headerColorMap: Record<string, string> = {
  indigo: 'text-indigo-600 dark:text-indigo-400',
  purple: 'text-purple-600 dark:text-purple-400',
  cyan:   'text-cyan-600 dark:text-cyan-400',
};

export function Skills() {
  return (
    <section className="section-padding bg-white dark:bg-bg-primary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Expertise"
          title="Skills & "
          highlight="Technologies"
          description="Tools I use to ship production-grade work — not a buzzword list."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: gi * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className={`text-xs font-bold tracking-widest uppercase mb-5 ${headerColorMap[group.color]}`}>
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gi * 0.08 + si * 0.04 }}
                    className={`text-xs font-medium px-2.5 py-1 rounded-lg border ${colorMap[group.color]}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
