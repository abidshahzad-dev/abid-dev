import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AssistantWidget } from '@/components/assistant/AssistantWidget';
import { OfflineSupport } from '@/components/offline/OfflineSupport';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('http://abid-shahzad.vercel.app/'),
  title: {
    default: 'Abid Shahzad — Full Stack Developer for Hire | Next.js, React & WordPress',
    template: '%s | Abid Shahzad',
  },
  description:
    'Senior full stack developer helping startups and agencies ship faster, rank higher, and convert more. Specialist in Next.js, React, WordPress & Drupal. 50+ projects. Lighthouse 94+ guaranteed.',
  keywords: [
    'Hire Full Stack Developer',
    'Next.js Developer for hire',
    'React Developer freelance',
    'WordPress Developer',
    'Drupal Developer',
    'TypeScript developer',
    'Tailwind CSS',
    'Freelance Web Developer',
    'SaaS dashboard developer',
    'WooCommerce developer',
    'High-performance websites',
    'Abid Shahzad',
  ],
  authors: [{ name: 'Abid Shahzad', url: 'http://abid-shahzad.vercel.app/' }],
  creator: 'Abid Shahzad',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'http://abid-shahzad.vercel.app/',
    siteName: 'Abid Shahzad — Full Stack Developer',
    title: 'Abid Shahzad — Full Stack Developer for Hire | Next.js, React & WordPress',
    description:
      'Senior full stack developer helping startups and agencies ship faster, rank higher, and convert more. 50+ projects, Lighthouse 94+ guaranteed.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abid Shahzad — Full Stack Developer for Hire',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abid Shahzad — Full Stack Developer for Hire',
    description: 'Senior full stack developer. Next.js, React & WordPress specialist. 50+ projects shipped.',
    creator: '@abidshahzad',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Abid Shahzad',
  url: 'http://abid-shahzad.vercel.app/',
  jobTitle: 'Full Stack Developer',
  description:
    'Full Stack Developer specializing in Next.js, React, WordPress & Drupal.',
  sameAs: [
    'https://github.com/AbidShahzadDev',
    'https://www.linkedin.com/in/abid-shahzad-1b8086273/',
    'https://twitter.com/abidshahzad',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <Navbar />
          <main className="overflow-x-clip">{children}</main>
          <Footer />
          <AssistantWidget />
          <OfflineSupport />
        </ThemeProvider>
      </body>
    </html>
  );
}
