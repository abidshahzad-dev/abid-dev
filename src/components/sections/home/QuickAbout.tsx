'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, Globe, Code } from 'lucide-react';

const highlights = [
  {
    icon: Code,
    title: 'Clean Code',
    desc: 'TypeScript-first, well-structured, and maintainable code.',
  },
  {
    icon: Zap,
    title: 'High Performance',
    desc: 'Lighthouse 90+ scores on every project delivered.',
  },
  {
    icon: Globe,
    title: 'SEO & Accessibility',
    desc: 'Built for search engines and all users from day one.',
  },
];

export function QuickAbout() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-[#0d1224]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Avatar + decorative */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 blur-2xl opacity-30 animate-pulse" />
              {/* Avatar */}
              <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-indigo-900/60 via-purple-900/40 to-slate-900/60 border border-white/10 flex items-center justify-center overflow-hidden glass">
                <div className="text-center">
                  <div className="text-7xl font-black gradient-text">AS</div>
                  <div className="text-xs text-slate-500 mt-2 tracking-widest uppercase">Frontend Dev</div>
                </div>
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-4 -right-4 glass px-3 py-2 rounded-xl text-xs font-semibold text-indigo-400 border border-indigo-500/20"
              >
                4.5+ Years
              </motion.div>
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ repeat: Infinity, duration: 3.5 }}
                className="absolute -bottom-4 -left-4 glass px-3 py-2 rounded-xl text-xs font-semibold text-purple-400 border border-purple-500/20"
              >
                50+ Projects
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-5 leading-tight">
              Crafting Digital Experiences{' '}
              <span className="gradient-text">That Matter</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              I'm <strong className="text-slate-900 dark:text-white">Abid Shahzad</strong>, a frontend developer with 4.5+ years
              of experience building scalable web solutions. I specialize in modern JavaScript frameworks and CMS platforms —
              delivering high-performance sites that drive real business results.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              From enterprise Drupal portals to WooCommerce stores to SaaS dashboards, I bring both technical depth and design sensibility to every project.
            </p>

            <div className="space-y-4 mb-8">
              {highlights.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition-colors group"
            >
              More About Me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
