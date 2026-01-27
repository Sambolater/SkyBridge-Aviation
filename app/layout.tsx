import type { Metadata, Viewport } from 'next';
import './globals.css';
import { OrganizationJsonLd, ServiceJsonLd, FAQJsonLd } from './components/JsonLd';

export const metadata: Metadata = {
  metadataBase: new URL('https://skybridge-aviation.vercel.app'),
  title: {
    default: 'SkyBridge Aviation | Private Jet Charter for Discerning Travelers',
    template: '%s | SkyBridge Aviation',
  },
  description: 'Access 10,000+ aircraft worldwide. Compare quotes instantly. Empty leg deals up to 75% off. Your private aviation concierge, available 24/7.',
  keywords: [
    'private jet charter',
    'luxury aviation',
    'empty leg flights',
    'private aircraft',
    'jet charter quotes',
    'executive travel',
    'VIP flights',
    'private jet hire',
    'charter flight',
    'business jet rental',
    'on-demand charter',
    'luxury jet travel',
    'private plane rental',
    'jet card alternative',
  ],
  authors: [{ name: 'SkyBridge Aviation' }],
  creator: 'SkyBridge Aviation',
  publisher: 'SkyBridge Aviation',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://skybridge-aviation.vercel.app',
    siteName: 'SkyBridge Aviation',
    title: 'SkyBridge Aviation | Private Jet Charter for Discerning Travelers',
    description: 'Access 10,000+ aircraft worldwide. Compare quotes instantly. Empty leg deals up to 75% off.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SkyBridge Aviation - Private Jet Charter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SkyBridge Aviation | Private Jet Charter',
    description: 'Access 10,000+ aircraft worldwide. Compare quotes instantly.',
    images: ['/og-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'travel',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a1929',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <OrganizationJsonLd />
        <ServiceJsonLd />
        <FAQJsonLd />
      </head>
      <body className="min-h-screen bg-navy-950 text-white font-sans">
        {children}
      </body>
    </html>
  );
}
