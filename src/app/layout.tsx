import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://nashikkumbhmela.gov.in'),
  title: {
    default: 'Nashik Kumbh Mela 2027 | Live Coverage, Snan Dates & Pilgrim Guide',
    template: '%s | Nashik Kumbh Mela 2027',
  },
  description:
    'Premium editorial coverage, live crowd updates, snan dates, pilgrim planning guides, and cultural stories for Nashik Kumbh Mela 2027.',
  keywords: [
    'Nashik Kumbh Mela 2027',
    'Kumbh Mela snan dates',
    'Ramkund live updates',
    'Nashik pilgrimage guide',
    'Trimbakeshwar Kumbh',
  ],
  openGraph: {
    title: 'Nashik Kumbh Mela 2027',
    description:
      'Live coverage, travel planning, sacred bathing dates, and editorial stories from Nashik Kumbh Mela 2027.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Nashik Kumbh Mela 2027',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542884998-3c0d483c1ba0?auto=format&fit=crop&w=1200&q=82',
        width: 1200,
        height: 630,
        alt: 'Pilgrims gathered for a sacred river ritual',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nashik Kumbh Mela 2027',
    description: 'Live updates, snan dates, pilgrim guides, and cultural coverage from Nashik.',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body className="bg-white text-secondary-800 antialiased">
        {children}
      </body>
    </html>
  );
}
