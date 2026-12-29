'use client';

import { motion } from 'framer-motion';
import {
  Globe,
  Code2,
  LayoutDashboard,
  Layers,
  Zap,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { services } from '@/lib/data/services';
import { SectionHeader } from '@/components/ui/SectionHeader';
import Link from 'next/link';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  wordpress: ({ className }) => <Globe className={className} />,
  react: ({ className }) => <Code2 className={className} />,
  dashboard: ({ className }) => <LayoutDashboard className={className} />,
  drupal: ({ className }) => <Layers className={className} />,
  optimization: ({ className }) => <Zap className={className} />,
  consulting: ({ className }) => <MessageSquare className={className} />,
};

export function ServicesGrid() {
  return (
    <section className="section-padding bg-white dark:bg-[#050816]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="What I Offer"
          title="Services I "
          highlight="Provide"
          description="End-to-end full stack development services — from design to deployment. I help businesses build fast, beautiful, and maintainable web products."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || (() => <Code2 />);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 flex flex-col hover:border-indigo-500/40 transition-all duration-300 group"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center mb-5 group-hover:from-indigo-500/30 group-hover:to-purple-500/30 transition-all">
                  <Icon className="w-6 h-6 text-indigo-500" />
                </div>

                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                  {service.features.length > 4 && (
                    <li className="text-xs text-slate-400 dark:text-slate-600 pl-5">
                      +{service.features.length - 4} more included
                    </li>
                  )}
                </ul>

                {/* Price + CTA */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-white/10">
                  {service.price && (
                    <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {service.price}
                    </span>
                  )}
                  <Link
                    href="/contact"
                    className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                  >
                    Get Started →
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
