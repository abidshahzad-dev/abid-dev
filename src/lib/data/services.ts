import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'wordpress',
    title: 'WordPress Development',
    description:
      'Custom WordPress solutions from scratch — themes, plugins, WooCommerce stores, and high-performance setups that outperform the competition.',
    icon: 'wordpress',
    features: [
      'Custom Theme Development',
      'WooCommerce Stores',
      'Plugin Development',
      'Gutenberg Custom Blocks',
      'WordPress Optimization',
      'Headless WordPress (REST/GraphQL)',
      'ACF & CPT Integration',
      'WPML Multilingual',
    ],
    price: 'Starting at $1,500',
  },
  {
    id: 'react-nextjs',
    title: 'React / Next.js Development',
    description:
      'Modern, blazing-fast web applications and websites using React 18 and Next.js 14 with Server Components, TypeScript, and Tailwind CSS.',
    icon: 'react',
    features: [
      'Next.js App Router',
      'Server & Client Components',
      'TypeScript Best Practices',
      'Tailwind CSS Styling',
      'API Routes & Serverless',
      'Authentication (NextAuth)',
      'Database Integration',
      'Vercel Deployment',
    ],
    price: 'Starting at $2,000',
  },
  {
    id: 'dashboard',
    title: 'Dashboard UI Development',
    description:
      'Beautiful, data-rich admin dashboards and internal tools with complex data visualization, real-time updates, and role-based access control.',
    icon: 'dashboard',
    features: [
      'Custom Dashboard Design',
      'Data Visualization (Chart.js)',
      'Role-Based Access Control',
      'Real-Time Updates',
      'Export to PDF/CSV',
      'Responsive & Accessible',
      'Dark/Light Theme',
      'Integration with any API',
    ],
    price: 'Starting at $2,500',
  },
  {
    id: 'drupal',
    title: 'Drupal Development',
    description:
      'Enterprise-grade Drupal 10 solutions including custom module development, content migrations, REST/JSON:API, and decoupled architectures.',
    icon: 'drupal',
    features: [
      'Custom Module Development',
      'Drupal 10 Migrations',
      'REST & JSON:API',
      'Views & Rules Configuration',
      'Twig Theme Development',
      'Multilingual Setup',
      'Performance Optimization',
      'Decoupled (Headless) Drupal',
    ],
    price: 'Starting at $2,000',
  },
  {
    id: 'optimization',
    title: 'Website Optimization',
    description:
      'Achieve Lighthouse 90+ scores. Full performance audits and fixes covering Core Web Vitals, SEO, accessibility, and security.',
    icon: 'optimization',
    features: [
      'Core Web Vitals Fixes',
      'Image & Asset Optimization',
      'Critical CSS & Code Splitting',
      'Caching Strategy',
      'SEO Technical Audit',
      'Accessibility (WCAG 2.1)',
      'Security Hardening',
      'Lighthouse 90+ Guarantee',
    ],
    price: 'Starting at $800',
  },
  {
    id: 'consulting',
    title: 'Technical Consulting',
    description:
      'Architecture reviews, tech stack selection, and code reviews for teams building scalable web products. Mentoring junior developers.',
    icon: 'consulting',
    features: [
      'Architecture Review',
      'Tech Stack Consulting',
      'Code Review & Refactoring',
      'Performance Audits',
      'Developer Mentoring',
      'CI/CD Setup',
    ],
    price: 'Starting at $120/hr',
  },
];
