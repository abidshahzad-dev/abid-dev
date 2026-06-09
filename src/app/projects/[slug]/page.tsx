import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, CheckCircle2, TrendingUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '@/lib/data/projects';
import { Badge } from '@/components/ui/Badge';
import { ProjectImage } from '@/components/ui/ProjectImage';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.description,
  };
}

const categoryColors: Record<string, 'indigo' | 'purple' | 'cyan' | 'green'> = {
  'Next.js': 'indigo',
  React: 'cyan',
  WordPress: 'purple',
  Drupal: 'green',
};

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();
  const heroImage = project.heroImage || project.image;

  return (
    <article className="min-h-screen bg-white dark:bg-bg-primary pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          All Case Studies
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant={categoryColors[project.category] || 'indigo'}>
              {project.category}
            </Badge>
            {project.featured && <Badge variant="amber">Featured</Badge>}
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
            {project.title}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {project.longDescription}
          </p>

          {/* Links */}
          <div className="flex flex-wrap gap-3 mt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-linear-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 glass border border-slate-200 dark:border-white/10 rounded-xl hover:border-indigo-500/30 transition-all"
              >
                <FaGithub className="w-4 h-4" />
                Source Code
              </a>
            )}
          </div>
        </div>

        {/* Hero image */}
        <div className="w-full h-72 md:h-96 rounded-2xl bg-linear-to-br from-indigo-900/40 via-purple-900/30 to-slate-900/50 border border-white/10 mb-12 overflow-hidden relative">
          <ProjectImage
            src={heroImage}
            alt={`${project.title} hero image`}
            title={project.title}
            loading="eager"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {project.problem && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  The Problem
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.problem}
                </p>
              </section>
            )}

            {project.solution && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  The Solution
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {project.solution}
                </p>
              </section>
            )}

            {project.impact && project.impact.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Results
                </h2>
                <ul className="space-y-2.5">
                  {project.impact.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                      <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.features && (
              <section>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  Key Features
                </h2>
                <ul className="space-y-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {project.result && (
              <div className="glass rounded-2xl p-5 border-green-500/20 bg-green-500/5">
                <h3 className="text-xs font-bold tracking-widest uppercase text-green-600 dark:text-green-400 mb-2">
                  Bottom Line
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-snug">
                  {project.result}
                </p>
              </div>
            )}

            <div className="glass rounded-2xl p-5">
              <h3 className="text-xs font-bold tracking-widest uppercase text-slate-500 dark:text-slate-500 mb-4">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-5">
              <h3 className="text-xs font-bold tracking-widest uppercase text-slate-500 dark:text-slate-500 mb-4">
                Category
              </h3>
              <Badge variant={categoryColors[project.category] || 'indigo'}>
                {project.category}
              </Badge>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

