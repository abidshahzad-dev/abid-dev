'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const wins = [
  {
    metric: '8.3 s → 1.4 s',
    context: 'WooCommerce rebuild — LCP cut by 83%',
  },
  {
    metric: '2 hrs → 10 sec',
    context: 'SaaS dashboard replaced manual CSV exports',
  },
  {
    metric: '12 tools → 1',
    context: 'Drupal intranet unified a 5,000-person org',
  },
  {
    metric: '3 days → 1 hr',
    context: 'Project app onboarding time slashed',
  },
];

export function QuickAbout() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Left: Proof-board */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {wins.map(({ metric, context }, i) => (
              <motion.div
                key={metric}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 hover:border-indigo-500/30 transition-colors duration-300"
              >
                <div className="text-xl font-black gradient-text mb-1 leading-tight">{metric}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">{context}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              About
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-5 leading-tight">
              I don&apos;t just write code.{' '}
              <span className="gradient-text">I fix problems.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              I&apos;m <strong className="text-slate-900 dark:text-white font-semibold">Abid Shahzad</strong> — a full stack developer with 4.5+ years
              solving real business problems with Next.js, React, and WordPress. I work with startups
              and agencies that need code shipped on time, with zero hand-holding.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              My work has cut load times by 83%, generated measurable organic traffic gains,
              and replaced manual workflows entirely. The numbers on the left aren&apos;t estimates — they&apos;re from actual projects.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors group"
            >
              Full Story
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

