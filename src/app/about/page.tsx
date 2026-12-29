import type { Metadata } from 'next';
import { Bio } from '@/components/sections/about/Bio';
import { Timeline } from '@/components/sections/about/Timeline';
import { Skills } from '@/components/sections/about/Skills';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn more about Abid Shahzad — a full stack developer with 4.5+ years of experience in Next.js, React, WordPress, and Drupal.',
};

export default function AboutPage() {
  return (
    <>
      <Bio />
      <Timeline />
      <Skills />
    </>
  );
}
