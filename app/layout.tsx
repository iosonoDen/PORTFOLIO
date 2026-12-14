import type { Metadata, Viewport } from 'next';
import { Archivo, Space_Mono } from 'next/font/google';
import type { ReactNode } from 'react';

import { profile } from '@/content/profile';
import { shareImage, siteName } from '@/content/site';

import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-mono',
});

const description = profile.lede;

const images = [
  {
    url: shareImage.src,
    width: shareImage.width,
    height: shareImage.height,
    alt: shareImage.alt,
  },
];

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#131211',
};

export const metadata: Metadata = {
  // Absolute base for share-image and canonical URLs; link previews need the public domain.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://dennisoteri.vercel.app',
  ),
  applicationName: siteName,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description,
  openGraph: {
    title: siteName,
    siteName,
    description,
    type: 'website',
    locale: 'en_US',
    url: '/',
    images,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description,
    images,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  email: profile.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Milan',
    addressCountry: 'IT',
  },
  sameAs: profile.social
    .filter((item) => item.href.startsWith('http'))
    .map((item) => item.href),
  knowsAbout: [
    'React',
    'TypeScript',
    'Next.js',
    'Payment software',
    'Web accessibility',
    'Node.js',
    'MySQL',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${spaceMono.variable}`}>
      <body>
        <script id="person-jsonld" type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, '\\u003c')}
        </script>
        {children}
      </body>
    </html>
  );
}
