export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: ProjectCategory;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  image: string;
  heroImage?: string;
  screenshots?: string[];
  problem?: string;
  solution?: string;
  result?: string;          // measurable outcome
  impact?: string[];        // bullet-point wins
  features?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
  initials: string;
  quote: string;
  result?: string;
}

export type ProjectCategory =
  | 'React'
  | 'Next.js'
  | 'WordPress'
  | 'Drupal'
  | 'Core PHP'
  | 'All';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  price?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
  tech: string[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
