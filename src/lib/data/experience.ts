import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Senior Frontend Developer',
    company: 'TechVision Agency',
    period: '2022 — Present',
    description:
      'Leading frontend development for enterprise clients across e-commerce, SaaS, and corporate sectors. Architecting scalable Next.js applications and WordPress solutions.',
    achievements: [
      'Led a team of 4 developers on a $500K enterprise Drupal portal project',
      'Improved average client site performance from 45 to 92 Lighthouse score',
      'Introduced TypeScript and modern React patterns across all projects',
      'Delivered 20+ production websites with zero critical post-launch issues',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'WordPress', 'Drupal', 'Tailwind CSS'],
  },
  {
    id: 'exp-2',
    role: 'Frontend Developer',
    company: 'PixelCraft Studio',
    period: '2021 — 2022',
    description:
      'Developed custom WordPress themes and React applications for SMB clients. Specialized in WooCommerce solutions and performance optimization.',
    achievements: [
      'Built 15+ custom WordPress themes for clients in retail, healthcare, and finance',
      'Reduced page load times by 60% through performance optimization',
      'Integrated payment gateways (Stripe, PayPal) for 8 WooCommerce stores',
      'Mentored 2 junior developers and established coding standards',
    ],
    tech: ['WordPress', 'WooCommerce', 'React', 'JavaScript', 'SCSS', 'PHP'],
  },
  {
    id: 'exp-3',
    role: 'Web Developer',
    company: 'Nexus Digital',
    period: '2019 — 2021',
    description:
      'Full-stack web development with a focus on WordPress CMS, custom plugin development, and front-end implementation from Figma designs.',
    achievements: [
      'Developed custom WordPress plugins downloaded 2,000+ times on WP.org',
      'Converted 30+ PSD/Figma designs to pixel-perfect responsive HTML/CSS',
      'Maintained and upgraded legacy PHP applications to modern standards',
      'Integrated third-party APIs (Mailchimp, HubSpot, Salesforce)',
    ],
    tech: ['WordPress', 'PHP', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
  },
];
