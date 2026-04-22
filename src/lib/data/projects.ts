import { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'saas-dashboard-ui',
    title: 'SaaS Analytics Dashboard',
    description:
      'Replaced a static reporting workflow with a real-time analytics dashboard — cutting reporting time from hours to seconds for a growing B2B SaaS company.',
    longDescription:
      'A B2B SaaS company was exporting data to Excel every morning just to answer basic questions. I built a full analytics platform on Next.js 14 App Router with live WebSocket data feeds, role-based access control, and a drag-and-drop widget system. The result: zero manual exports and a measurable uptick in decision velocity across teams.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Query', 'Chart.js'],
    category: 'Next.js',
    liveUrl: 'https://saas-dashboard-demo.vercel.app',
    githubUrl: 'https://github.com/abidshahzad/saas-dashboard',
    featured: true,
    image: '/projects/saas-dashboard.jpg',
    problem:
      'The team spent 2+ hours every morning exporting CSVs and pasting data into spreadsheets. There was no single source of truth, and leadership was making decisions on day-old data.',
    solution:
      'Built a modular dashboard with reusable chart components, a WebSocket layer for live feeds, and server-side rendering for instant load. Role-based access ensures every stakeholder sees only what they need.',
    result: 'Eliminated daily manual reporting. Dashboard load time: 1.1 s on 3G.',
    impact: [
      'Reporting time cut from 2+ hours → under 10 seconds',
      'Dashboard LCP: 1.1 s (Lighthouse 96)',
      'Adopted by 4 internal teams within 2 weeks of launch',
      'Zero manual CSV exports since go-live',
    ],
    features: [
      'Real-time analytics with WebSocket',
      'Drag-and-drop widget layout',
      'Role-based access control',
      'Dark/light theme toggle',
      'CSV & PDF export',
      'Mobile-responsive design',
    ],
  },
  {
    slug: 'wordpress-ecommerce',
    title: 'WooCommerce E-Commerce Store',
    description:
      'Rebuilt a failing WooCommerce store from the ground up — turning an 8-second page load into a 94 Lighthouse score and recovering lost search rankings.',
    longDescription:
      'A fashion retailer with 10,000+ SKUs was bleeding revenue due to a slow, outdated WooCommerce store. I rebuilt the entire theme from scratch using block-based development, implemented Critical CSS, Redis object caching, and lazy-loaded every image. The relaunch directly correlated with a 38% increase in organic traffic over 90 days.',
    tech: ['WordPress', 'WooCommerce', 'PHP', 'JavaScript', 'SCSS', 'ACF'],
    category: 'WordPress',
    liveUrl: 'https://example-store.com',
    featured: true,
    image: '/projects/woo-store.jpg',
    problem:
      'LCP was above 8 seconds. Google had deranked several category pages. Conversion rate had dropped 22% year-over-year and the client was losing revenue to faster competitors.',
    solution:
      'Re-architected the theme using block-based development, implemented Critical CSS, lazy loading, and a Redis object cache layer. Rebuilt the checkout flow and added Stripe & PayPal integrations with a streamlined UX.',
    result: 'Lighthouse score from 31 → 94. Organic traffic +38% in 90 days.',
    impact: [
      'Page load: 8.3 s → 1.4 s (LCP)',
      'Lighthouse performance: 31 → 94',
      'Organic traffic +38% over 90 days',
      'Conversion rate recovered to pre-decline levels within 6 weeks',
    ],
    features: [
      'Custom Gutenberg blocks',
      'Advanced product filtering (AJAX)',
      'Stripe & PayPal integration',
      'Wishlist & comparison',
      'Multi-currency support',
      'Lighthouse score 94+',
    ],
  },
  {
    slug: 'drupal-enterprise-portal',
    title: 'Drupal Enterprise Intranet',
    description:
      'Unified 12 fragmented internal tools into one governed intranet for 5,000+ employees across 12 countries — delivered on time and under budget.',
    longDescription:
      'A multinational with 5,000+ employees across 12 countries was running on a patchwork of legacy tools. I led the frontend rebuild on Drupal 10: custom module development, a decoupled React layer for interactive sections, and a 6-language translation workflow. The portal went live on schedule with zero critical defects on launch day.',
    tech: ['Drupal 10', 'PHP', 'Twig', 'React', 'REST API', 'MySQL'],
    category: 'Drupal',
    liveUrl: 'https://portal.enterprise-example.com',
    featured: true,
    image: '/projects/drupal-portal.jpg',
    problem:
      'Employees were context-switching between 12 different tools daily. IT had no way to enforce content governance or access control, and the HR team was managing 6 separate content workflows.',
    solution:
      'Developed custom Drupal modules for automated content workflows, built a REST API layer for React-powered interactive sections, and implemented a single RBAC system covering all 12 country portals.',
    result: 'Served 5,000+ employees. Zero critical launch defects. Adopted in 12 countries.',
    impact: [
      '12 tools consolidated into 1 platform',
      'Content publishing time cut by ~60%',
      'WCAG 2.1 AA compliance across all pages',
      'On-time delivery — 0 critical defects at launch',
    ],
    features: [
      '12-language multilingual support',
      'Custom content workflows',
      'Decoupled React sections',
      'REST API integration',
      'Advanced RBAC',
      'WCAG 2.1 AA compliant',
    ],
  },
  {
    slug: 'react-project-management',
    title: 'React Project Management App',
    description:
      'Built a Kanban-based project management tool that a 20-person startup chose over Jira — because it shipped features they actually needed, not ones they had to work around.',
    longDescription:
      'A Series-A startup was paying for Jira but half the team refused to use it. I built a focused alternative with React 18, TypeScript, and Supabase: real-time Kanban, sprint planning, and velocity tracking. Onboarding dropped from 3 days to under 1 hour.',
    tech: ['React', 'TypeScript', 'Zustand', 'Tailwind CSS', 'DnD Kit', 'Supabase'],
    category: 'React',
    liveUrl: 'https://taskflow-demo.vercel.app',
    githubUrl: 'https://github.com/abidshahzad/taskflow',
    featured: true,
    image: '/projects/task-manager.jpg',
    problem:
      'The team was spending more time managing Jira than doing actual work. Onboarding new team members took 3 days. Half the features went unused.',
    solution:
      'Built a focused, opinionated alternative with Supabase real-time subscriptions for live collaboration. DnD Kit handled drag-and-drop without the performance penalty of react-beautiful-dnd.',
    result: 'Onboarding: 3 days → under 1 hour. 100% team adoption within 1 week.',
    impact: [
      'Team onboarding: 3 days → <1 hour',
      '100% adoption within 1 week of launch',
      'Daily active usage 3× higher than previous tool',
      'First Sprint shipped 2 days ahead of schedule',
    ],
    features: [
      'Drag-and-drop Kanban board',
      'Real-time collaboration',
      'Sprint planning & velocity tracking',
      'Time tracking & reports',
      'File attachments',
      'Customizable workflows',
    ],
  },
  {
    slug: 'nextjs-blog-platform',
    title: 'Next.js Blog & CMS Platform',
    description:
      'A headless blog platform using Next.js with MDX, full-text search, RSS feed, and a custom CMS admin panel with Sanity integration.',
    longDescription:
      'A modern blogging platform for content creators. Uses Next.js 14 with MDX for rich content authoring, Sanity as the headless CMS, Algolia for search, and Vercel Edge for CDN delivery. Achieves perfect Lighthouse scores.',
    tech: ['Next.js', 'MDX', 'Sanity', 'TypeScript', 'Tailwind CSS', 'Algolia'],
    category: 'Next.js',
    liveUrl: 'https://blog-platform-demo.vercel.app',
    githubUrl: 'https://github.com/abidshahzad/next-blog',
    featured: false,
    image: '/projects/blog-platform.jpg',
    features: [
      'MDX content with custom components',
      'Sanity CMS integration',
      'Full-text search (Algolia)',
      'RSS & Sitemap generation',
      'Reading time estimation',
      'Lighthouse score 100',
    ],
  },
  {
    slug: 'wordpress-agency-theme',
    title: 'WordPress Digital Agency Theme',
    description:
      'A custom WordPress theme for a digital agency with full Elementor Pro compatibility, custom CPTs, and advanced animations.',
    longDescription:
      'A premium WordPress theme developed for a digital agency client. Features a fully animated homepage, custom post types for team members, services, and case studies, and deep integration with Elementor Pro for client self-management.',
    tech: ['WordPress', 'PHP', 'Elementor', 'JavaScript', 'GSAP', 'SCSS'],
    category: 'WordPress',
    liveUrl: 'https://agency-theme-demo.com',
    featured: false,
    image: '/projects/agency-theme.jpg',
    features: [
      'Custom WordPress theme',
      'Elementor Pro integration',
      'GSAP animations',
      'Custom post types',
      'One-click demo import',
      'WPML compatible',
    ],
  },
];
