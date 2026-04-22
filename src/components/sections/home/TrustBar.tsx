'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, Zap, Award } from 'lucide-react';

const stats = [
  {
    icon: Award,
    value: '50+',
    label: 'Projects Delivered',
    sub: 'across 4 continents',
  },
  {
    icon: Zap,
    value: '94+',
    label: 'Avg. Lighthouse Score',
    sub: 'performance guaranteed',
  },
  {
    icon: TrendingUp,
    value: '38%',
    label: 'Avg. Traffic Increase',
    sub: 'post-launch, tracked 90 days',
  },
  {
    icon: Users,
    value: '30+',
    label: 'Happy Clients',
    sub: '98% would hire again',
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-slate-100 dark:border-white/6 bg-slate-50/60 dark:bg-[#080d1c]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map(({ icon: Icon, value, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-4"
            >
              <div className="shrink-0 w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/15 flex items-center justify-center">
                <Icon className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <div className="text-2xl font-black gradient-text leading-none">{value}</div>
                <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{label}</div>
                <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
