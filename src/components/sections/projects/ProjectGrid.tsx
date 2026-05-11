'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
// import { FaGithub } from 'react-icons/fa';
import { projects } from '@/lib/data/projects';
import { Badge } from '@/components/ui/Badge';
import type { ProjectCategory } from '@/types';

type ProjectFilter = 'All' | 'React / Next.js' | 'WordPress' | 'Drupal';

const categories: ProjectFilter[] = ['All', 'React / Next.js', 'WordPress', 'Drupal'];

const categoryColors: Record<string, 'indigo' | 'purple' | 'cyan' | 'green'> = {
  'Next.js': 'indigo',
  React: 'cyan',
  WordPress: 'purple',
  Drupal: 'green',
};

export function ProjectGrid() {
  const [active, setActive] = useState<ProjectFilter>('All');

  const matchesActiveFilter = (category: ProjectCategory) => {
    if (active === 'All') return true;
    if (active === 'React / Next.js') return category === 'React' || category === 'Next.js';
    return category === active;
  };

  const filtered = projects.filter((p) => matchesActiveFilter(p.category));

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              active === cat
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                : 'glass text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-indigo-500/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl overflow-hidden flex flex-col hover:border-indigo-500/40 transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="relative h-44 bg-linear-to-br from-indigo-900/40 via-purple-900/30 to-slate-900/50 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-indigo-500/30 to-purple-500/30 border border-white/10 flex items-center justify-center text-xl font-bold text-white/40">
                    {project.title.charAt(0)}
                  </div>
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
                <div className="absolute top-3 right-3">
                  <Badge variant={categoryColors[project.category] || 'indigo'}>
                    {project.category}
                  </Badge>
                </div>
                {project.featured && (
                  <div className="absolute top-3 left-3">
                    <Badge variant="amber">Featured</Badge>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1 mb-3">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-sm font-medium text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 group/link hover:text-indigo-500 transition-colors"
                  >
                    Details
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                  {/* <div className="flex gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        aria-label="GitHub"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        aria-label="Live"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div> */}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
