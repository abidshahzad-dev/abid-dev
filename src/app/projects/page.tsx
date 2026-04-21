import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectGrid } from '@/components/sections/projects/ProjectGrid';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'A portfolio of projects by Abid Shahzad — Next.js apps, React dashboards, WordPress stores, and Drupal enterprise sites.',
};

export default function ProjectsPage() {
  return (
    <section className="section-padding bg-white dark:bg-[#050816] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <SectionHeader
          badge="Portfolio"
          title="My "
          highlight="Projects"
          description="A curated collection of projects showcasing my expertise across modern JavaScript frameworks and CMS platforms."
        />
        <div className="mt-12">
          <ProjectGrid />
        </div>
      </div>
    </section>
  );
}
