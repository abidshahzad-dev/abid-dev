import { SkillCategory } from '@/types';

export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'Tailwind CSS', level: 93 },
      // { name: 'Framer Motion', level: 80 },
      { name: 'HTML5 / CSS3', level: 98 },
      { name: 'SCSS / SASS', level: 88 },
    ],
  },
  {
    category: 'CMS',
    skills: [
      { name: 'WordPress', level: 97 },
      { name: 'WooCommerce', level: 92 },
      { name: 'Drupal', level: 85 },
      { name: 'Sanity CMS', level: 78 },
      { name: 'Contentful', level: 72 },
      { name: 'Headless CMS', level: 82 },
    ],
  },
  {
    category: 'Backend & Tooling',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Supabase', level: 75 },
      { name: 'Git / GitHub', level: 92 },
      { name: 'Vercel', level: 88 },
      { name: 'VS Code / Figma', level: 90 },
      { name: 'REST APIs', level: 88 },
      { name: 'Docker', level: 65 },
      { name: 'MySQL / PostgreSQL', level: 75 },
    ],
  },
];

export const techStackBadges = [
  { name: 'Next.js', color: '#ffffff' },
  { name: 'React', color: '#61DAFB' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Tailwind CSS', color: '#06B6D4' },
  { name: 'WordPress', color: '#21759B' },
  { name: 'Drupal', color: '#0678BE' },
  // { name: 'Framer Motion', color: '#FF0050' },
  { name: 'Node.js', color: '#8CC84B' },
  { name: 'Supabase', color: '#3ECF8E' },
];
