import { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    role: 'Head of Product',
    company: 'DataFlow Inc.',
    initials: 'SM',
    quote:
      "Abid delivered the dashboard in 3 weeks when our internal estimate was 3 months. The code quality was exceptional — our team extended it without a single refactor. Best engineering hire we've made.",
    result: 'Dashboard shipped 10× faster than internal estimate',
  },
  {
    id: '2',
    name: 'James Holloway',
    role: 'Founder & CEO',
    company: 'Holloway Fashion',
    initials: 'JH',
    quote:
      'Our Lighthouse score went from 31 to 94 overnight. Within 90 days our organic traffic was up 38%. Abid didn\'t just build a website — he fixed a revenue problem.',
    result: '+38% organic traffic in 90 days',
  },
  {
    id: '3',
    name: 'Elena Vasquez',
    role: 'CTO',
    company: 'Sprinta Labs',
    initials: 'EV',
    quote:
      "We'd tried two other developers before Abid. He was the first one who pushed back on our initial spec, explained why it was wrong, and delivered something 10× better than what we'd asked for.",
    result: '100% team adoption within 1 week',
  },
  {
    id: '4',
    name: 'Marcus Okafor',
    role: 'Digital Director',
    company: 'Axiom Group',
    initials: 'MO',
    quote:
      'Enterprise-grade Drupal work, zero hand-holding required. Abid understood our governance requirements better than some of our internal architects. On time, under budget, zero launch defects.',
    result: '5,000+ employees. 0 critical defects at launch.',
  },
];
