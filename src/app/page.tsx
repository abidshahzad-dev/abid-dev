import { Hero } from '@/components/sections/home/Hero';
import { TechStack } from '@/components/sections/home/TechStack';
import { FeaturedProjects } from '@/components/sections/home/FeaturedProjects';
import { QuickAbout } from '@/components/sections/home/QuickAbout';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechStack />
      <FeaturedProjects />
      <QuickAbout />
    </>
  );
}
