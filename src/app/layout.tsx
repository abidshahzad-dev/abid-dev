import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://abidshahzad.dev'),
  title: {
    default: 'Abid Shahzad — Frontend Developer',
    template: '%s | Abid Shahzad',
  },
  description:
    'Frontend Developer specializing in Next.js, React, WordPress & Drupal. Building fast, beautiful, and scalable web experiences.',
  keywords: [
    'Frontend Developer',
    'Next.js Developer',
    'React Developer',
    'WordPress Developer',
    'Drupal Developer',
    'TypeScript',
    'Tailwind CSS',
    'Freelance Web Developer',
    'Abid Shahzad',
  ],
  authors: [{ name: 'Abid Shahzad', url: 'https://abidshahzad.dev' }],
  creator: 'Abid Shahzad',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://abidshahzad.dev',
    siteName: 'Abid Shahzad — Frontend Developer',
    title: 'Abid Shahzad — Frontend Developer',
    description:
      'Frontend Developer specializing in Next.js, React, WordPress & Drupal.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abid Shahzad — Frontend Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abid Shahzad — Frontend Developer',
    description: 'Frontend Developer specializing in Next.js, React, WordPress & Drupal.',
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
  url: 'https://abidshahzad.dev',
  jobTitle: 'Frontend Developer',
  description:
    'Frontend Developer specializing in Next.js, React, WordPress & Drupal.',
  sameAs: [
    'https://github.com/abidshahzad',
    'https://linkedin.com/in/abidshahzad',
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
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
