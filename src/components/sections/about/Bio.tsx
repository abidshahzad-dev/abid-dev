'use client';

import { motion } from 'framer-motion';
import { Download, MapPin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function Bio() {
  return (
    <section className="section-padding bg-white dark:bg-[#050816]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Avatar column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col items-center lg:items-start gap-6"
          >
            <div className="relative">
              <div className="w-56 h-56 rounded-3xl bg-gradient-to-br from-indigo-900/60 via-purple-900/40 to-slate-900/60 border border-white/10 glass flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-black gradient-text">AS</div>
                  <div className="text-xs text-slate-500 mt-1 tracking-widest uppercase">Frontend Dev</div>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 glass px-3 py-1.5 rounded-lg border border-green-500/20">
                <span className="flex items-center gap-1.5 text-xs font-medium text-green-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Available
                </span>
              </div>
            </div>

            {/* Quick facts */}
            <div className="glass rounded-2xl p-5 w-full max-w-xs space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-indigo-500 shrink-0" />
                <span className="text-slate-600 dark:text-slate-400">Pakistan (Remote Worldwide)</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                <a
                  href="mailto:hello@abidshahzad.dev"
                  className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors"
                >
                  hello@abidshahzad.dev
                </a>
              </div>
            </div>

            <a
              href="/Abid-Shahzad-CV.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg hover:shadow-indigo-500/30"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </motion.div>

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              About Me
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              I build{' '}
              <span className="gradient-text">fast, beautiful</span>
              <br /> web experiences
            </h1>

            <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                I'm <strong className="text-slate-900 dark:text-white">Abid Shahzad</strong>, a frontend developer based in Pakistan with 4.5+ years of experience building production-grade websites and web applications. I specialize in modern JavaScript frameworks — particularly <strong className="text-slate-800 dark:text-slate-200">Next.js</strong> and <strong className="text-slate-800 dark:text-slate-200">React</strong> — alongside deep expertise in <strong className="text-slate-800 dark:text-slate-200">WordPress</strong> and <strong className="text-slate-800 dark:text-slate-200">Drupal</strong>.
              </p>
              <p>
                My work spans across industries: from building enterprise Drupal portals serving thousands of users to crafting high-converting WooCommerce stores, to architecting modern SaaS dashboards with real-time data visualization.
              </p>
              <p>
                I believe great frontend work sits at the intersection of engineering excellence and design sensibility. Every project I take on is optimized for performance (Lighthouse 90+), accessibility (WCAG 2.1), and long-term maintainability.
              </p>
              <p>
                Outside of client work, I contribute to open-source projects and enjoy sharing knowledge with the developer community through writing and mentoring.
              </p>
            </div>

            {/* Key numbers */}
            <div className="grid grid-cols-3 gap-6 mt-10">
              {[
                { value: '4.5+', label: 'Years of Experience' },
                { value: '50+', label: 'Projects Delivered' },
                { value: '30+', label: 'Happy Clients' },
              ].map(({ value, label }) => (
                <div key={label} className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold gradient-text">{value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
