import type { Metadata } from 'next';
import { ServicesGrid } from '@/components/sections/services/ServicesGrid';
import { SectionHeader } from '@/components/ui/SectionHeader';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Full stack development services by Abid Shahzad — WordPress, React/Next.js, Dashboard UI, Drupal, and website optimization.',
};

export default function ServicesPage() {
  return (
    <>
      <div className="pt-20 bg-white dark:bg-[#050816]">
        <ServicesGrid />
      </div>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50 dark:bg-[#0d1224]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Ready to start your{' '}
            <span className="gradient-text">project</span>?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
            Let&apos;s discuss your requirements and build something remarkable together.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg hover:shadow-indigo-500/30"
          >
            Get a Free Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
