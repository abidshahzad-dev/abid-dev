import { Hero } from '@/components/sections/home/Hero';
import { TrustBar } from '@/components/sections/home/TrustBar';
import { QuickAbout } from '@/components/sections/home/QuickAbout';
import { TechStack } from '@/components/sections/home/TechStack';
import { FeaturedProjects } from '@/components/sections/home/FeaturedProjects';
import { Testimonials } from '@/components/sections/home/Testimonials';
import { CTASection } from '@/components/sections/home/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <QuickAbout />
      <TechStack />
      <FeaturedProjects />
      <Testimonials />
      <CTASection />
    </>
  );
}
