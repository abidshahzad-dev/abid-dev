'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, ArrowRight, TrendingUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { ProjectImage } from '@/components/ui/ProjectImage';
import { projects } from '@/lib/data/projects';

const featured = projects.filter((p) => p.featured).slice(0, 3);

const categoryColors: Record<string, 'indigo' | 'purple' | 'cyan' | 'green'> = {
  'Next.js': 'indigo',
  React: 'cyan',
  WordPress: 'purple',
  Drupal: 'green',
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export function FeaturedProjects() {
  return (
    <section className="section-padding bg-white dark:bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Case Studies"
          title="Selected "
          highlight="Work"
          description="Real projects, real numbers. Every engagement is driven by a problem worth solving."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <motion.article
              key={project.slug}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -5 }}
              className="group glass rounded-2xl overflow-hidden flex flex-col hover:border-indigo-500/40 transition-all duration-300"
            >
              {/* Card image */}
              <div className="relative h-40 bg-linear-to-br from-indigo-900/40 via-purple-900/30 to-slate-900/60 overflow-hidden flex items-center justify-center">
                <ProjectImage
                  src={project.image}
                  alt={`${project.title} featured image`}
                  title={project.title}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                <div className="absolute top-3 right-3">
                  <Badge variant={categoryColors[project.category] ?? 'indigo'}>
                    {project.category}
                  </Badge>
                </div>
              </div>

              <div className="flex flex-col flex-1 p-6">
                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                  {project.title}
                </h3>

                {/* Description (outcome-focused) */}
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Result callout */}
                {project.result && (
                  <div className="flex items-start gap-2 mb-4 p-3 rounded-xl bg-green-500/5 border border-green-500/20">
                    <TrendingUp className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-xs text-green-600 dark:text-green-400 font-medium leading-snug">
                      {project.result}
                    </span>
                  </div>
                )}

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Footer links */}
                <div className="flex items-center justify-between">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 inline-flex items-center gap-1.5 group/link"
                  >
                    Full Case Study
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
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
                        className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                        aria-label="Live site"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 rounded-xl hover:bg-indigo-500/10 transition-all duration-200"
          >
            All Case Studies
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

