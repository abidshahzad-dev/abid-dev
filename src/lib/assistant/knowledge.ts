import { experiences } from '@/lib/data/experience';
import { projects } from '@/lib/data/projects';
import { services } from '@/lib/data/services';
import { skills } from '@/lib/data/skills';

export type EntryKind = 'profile' | 'contact' | 'service' | 'project' | 'experience' | 'skills';

/** One piece of the site the assistant can answer from, with the page it links to. */
export interface KnowledgeEntry {
  id: string;
  kind: EntryKind;
  title: string;
  href: string;
  /** Short text shown in a backup answer. */
  summary: string;
  /** Longer text used for searching and given to the model. */
  text: string;
  /** Extra search words that are not in the text. */
  keywords: string[];
  price?: string;
  tech?: string[];
  liveUrl?: string;
}

/** Facts that live in page components rather than in src/lib/data. Keep in step with Bio, Footer and SocialLinks. */
export const PROFILE = {
  name: 'Abid Shahzad',
  email: 'abidshahzid42@gmail.com',
  whatsapp: 'https://wa.me/+923194620040',
  linkedin: 'https://www.linkedin.com/in/abid-shahzad-1b8086273/',
  github: 'https://github.com/AbidShahzadDev',
} as const;

/** Site copy is written with **bold** and a few unfilled [placeholders]; neither belongs in an answer. */
export function cleanText(input: string): string {
  return input
    .replace(/\*\*/g, '')
    .replace(/\s*(?:–\s*)?(?:(?:tailored )?for )?\[[^\]]*\]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,])/g, '$1')
    .trim();
}

const profileEntries: KnowledgeEntry[] = [
  {
    id: 'about',
    kind: 'profile',
    title: 'About Abid',
    href: '/about',
    summary:
      'Abid Shahzad is a full stack developer with 4.5+ years of experience in Next.js, React, WordPress and Drupal. He is based in Pakistan and works remotely with clients worldwide.',
    text: 'Abid Shahzad is a full stack developer with 4.5+ years of experience building production applications for startups, agencies and enterprise clients. He works in Next.js, React, WordPress and Drupal, and has delivered 50+ projects. He is based in Pakistan and works remotely with clients worldwide.',
    keywords: ['who', 'years of experience', 'bio', 'background', 'location', 'based', 'live', 'country', 'yourself', 'cv', 'resume'],
  },
  {
    id: 'contact',
    kind: 'contact',
    title: 'Contact',
    href: '/contact',
    summary: `Email ${PROFILE.email}, message him on WhatsApp, or use the contact form. Abid replies within 24 hours.`,
    text: `Contact Abid by email at ${PROFILE.email}, on WhatsApp, on LinkedIn, or with the contact form. He replies within 24 hours. He is available for freelance projects and full-time opportunities.`,
    keywords: ['hire', 'email', 'phone', 'whatsapp', 'call', 'message', 'reach', 'touch', 'talk', 'available', 'availability', 'freelance', 'linkedin', 'github', 'quote', 'book'],
  },
];

const serviceEntries: KnowledgeEntry[] = services.map((service) => ({
  id: `service-${service.id}`,
  kind: 'service',
  title: service.title,
  href: '/services',
  summary: cleanText(service.description),
  text: `${cleanText(service.description)} Includes: ${service.features.join(', ')}.`,
  keywords: ['service', service.id],
  price: service.price,
}));

const projectEntries: KnowledgeEntry[] = projects.map((project) => ({
  id: `project-${project.slug}`,
  kind: 'project',
  title: cleanText(project.title),
  href: `/projects/${encodeURIComponent(project.slug)}`,
  summary: cleanText(project.description),
  text: [project.description, project.problem, project.solution, project.result].filter(Boolean).map((part) => cleanText(part as string)).join(' '),
  keywords: ['project', project.slug, project.category, ...project.tech],
  tech: project.tech,
  liveUrl: project.liveUrl || undefined,
}));

const experienceEntries: KnowledgeEntry[] = experiences.map((job) => ({
  id: job.id,
  kind: 'experience',
  title: `${job.role} at ${job.company}`,
  href: '/about',
  summary: `${job.role} at ${job.company}, ${job.period}.`,
  text: `${job.period}. ${cleanText(job.description)} ${job.achievements.map(cleanText).join('. ')}.`,
  keywords: ['experience', 'job', 'work', 'career', 'company', 'employer', ...job.tech],
  tech: job.tech,
}));

const skillEntries: KnowledgeEntry[] = skills.map((group) => {
  const names = group.skills.map((skill) => skill.name).join(', ');
  return {
    id: `skills-${group.category.toLowerCase().replace(/[^a-z]+/g, '-')}`,
    kind: 'skills',
    title: `${group.category} skills`,
    href: '/about',
    summary: `${group.category}: ${names}.`,
    text: `Abid's ${group.category} skills are ${names}.`,
    keywords: ['skill', 'stack', 'technology', 'tool', 'know'],
  };
});

export const knowledge: KnowledgeEntry[] = [
  ...profileEntries,
  ...serviceEntries,
  ...projectEntries,
  ...experienceEntries,
  ...skillEntries,
];
