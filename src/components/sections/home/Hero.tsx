'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const proofPoints = [
  'Lighthouse 94+ on every delivery',
  '50+ projects shipped',
  'Available now',
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-bg-primary py-28">
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.55, scale: 1 }}
          transition={{ duration: 2.5 }}
          className="absolute -top-48 -right-48 w-125 h-125 rounded-full bg-indigo-600/20 dark:bg-indigo-600/25 blur-[120px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.45, scale: 1 }}
          transition={{ duration: 2.5, delay: 0.4 }}
          className="absolute -bottom-48 -left-48 w-125 h-125 rounded-full bg-purple-600/20 dark:bg-purple-600/25 blur-[120px]"
        />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.045]"
          style={{
            backgroundImage: `radial-gradient(circle, #6366f1 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Availability pill */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Open to new projects
          </span>
        </motion.div>

        {/* Primary headline — outcome-focused */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white mb-6"
        >
          I build web products
          <br />
          <span className="gradient-text">that drive real growth.</span>
        </motion.h1>

        {/* Subheadline — who you help + what you use */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          Senior full stack developer helping startups and agencies ship faster,
          rank higher, and convert more — with{' '}
          <span className="text-indigo-500 font-semibold">Next.js</span>,{' '}
          <span className="text-purple-500 font-semibold">React</span>, and{' '}
          <span className="text-cyan-500 font-semibold">WordPress</span>.
        </motion.p>

        {/* Social proof micro-list */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-10"
        >
          {proofPoints.map((point) => (
            <span key={point} className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-500 shrink-0" />
              {point}
            </span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4 mb-20"
        >
          <Button href="/contact" size="lg" variant="primary">
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button href="/projects" size="lg" variant="secondary">
            View Case Studies
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Key numbers */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-10"
        >
          {[
            { value: '4.5+', label: 'Years Experience' },
            { value: '50+', label: 'Projects Delivered' },
            { value: '30+', label: 'Clients Worldwide' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl md:text-4xl font-black gradient-text">{value}</div>
              <div className="text-xs text-slate-500 dark:text-slate-500 mt-1 tracking-wide">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll nudge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-5 h-8 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-indigo-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
