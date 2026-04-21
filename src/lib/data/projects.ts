import { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'saas-dashboard-ui',
    title: 'SaaS Analytics Dashboard',
    description:
      'A fully responsive analytics dashboard built with Next.js and TypeScript, featuring real-time data visualization, role-based access control, and a beautiful dark UI.',
    longDescription:
      'A comprehensive SaaS analytics platform designed for data-driven businesses. Built with Next.js 14 App Router, the dashboard offers real-time metrics, interactive charts, and a fully customizable widget system. Features include multi-tenant support, JWT authentication, and export capabilities.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Query', 'Chart.js'],
    category: 'Next.js',
    liveUrl: 'https://saas-dashboard-demo.vercel.app',
    githubUrl: 'https://github.com/abidshahzad/saas-dashboard',
    featured: true,
    image: '/projects/saas-dashboard.jpg',
    problem:
      'Clients needed a centralized platform to visualize key business metrics across departments with real-time updates.',
    solution:
      'Built a modular dashboard architecture with reusable chart components, server-side rendering for SEO, and a WebSocket layer for live data feeds.',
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
      'A high-performance WooCommerce store with custom Gutenberg blocks, advanced product filtering, and seamless payment gateway integration.',
    longDescription:
      'A fully custom WooCommerce solution for a fashion retailer with 10,000+ SKUs. Includes a custom WordPress theme built from scratch, advanced faceted search, wishlist functionality, and integration with multiple payment gateways including Stripe and PayPal.',
    tech: ['WordPress', 'WooCommerce', 'PHP', 'JavaScript', 'SCSS', 'ACF'],
    category: 'WordPress',
    liveUrl: 'https://example-store.com',
    featured: true,
    image: '/projects/woo-store.jpg',
    problem:
      'An existing store with poor performance (LCP > 8s) needed a full rebuild to improve conversions and SEO rankings.',
    solution:
      'Re-architected the theme using block-based development, implemented Critical CSS, lazy loading images, and a Redis object cache layer, achieving a Lighthouse score of 94.',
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
    title: 'Drupal Enterprise Portal',
    description:
      'An enterprise-grade content management portal for a multinational company built on Drupal 10 with custom modules, REST APIs, and multilingual support.',
    longDescription:
      'A large-scale intranet portal serving 5,000+ employees across 12 countries. Built on Drupal 10 with custom module development, Views, and a decoupled front-end for specific sections using React. Includes robust user role management and content workflows.',
    tech: ['Drupal 10', 'PHP', 'Twig', 'React', 'REST API', 'MySQL'],
    category: 'Drupal',
    liveUrl: 'https://portal.enterprise-example.com',
    featured: true,
    image: '/projects/drupal-portal.jpg',
    problem:
      'A legacy intranet with fragmented tools needed consolidation into a unified, governable platform with strict RBAC.',
    solution:
      'Developed custom Drupal modules for workflow automation, built a REST API layer for React-powered interactive sections, and implemented a 6-language translation workflow.',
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
      'A Kanban-style project management application with drag-and-drop, real-time collaboration, and time tracking built in React and TypeScript.',
    longDescription:
      'A feature-rich project management tool inspired by Linear and Jira. Built with React 18, TypeScript, and Zustand for state management. Features a beautiful Kanban board, sprint planning, team collaboration, and detailed analytics.',
    tech: ['React', 'TypeScript', 'Zustand', 'Tailwind CSS', 'DnD Kit', 'Supabase'],
    category: 'React',
    liveUrl: 'https://taskflow-demo.vercel.app',
    githubUrl: 'https://github.com/abidshahzad/taskflow',
    featured: true,
    image: '/projects/task-manager.jpg',
    problem:
      'Startups needed a lightweight but powerful alternative to expensive project management tools.',
    solution:
      'Built a fully client-side app with Supabase for the backend, implementing real-time subscriptions for live collaboration without complex infrastructure.',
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
