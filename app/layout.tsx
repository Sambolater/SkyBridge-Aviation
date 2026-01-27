import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SkyBridge Aviation | Private Jet Charter for Discerning Travelers',
  description: 'Access 10,000+ aircraft worldwide. Compare quotes instantly. Empty leg deals up to 75% off. Your private aviation concierge, available 24/7.',
  keywords: [
    'private jet charter',
    'luxury aviation',
    'empty leg flights',
    'private aircraft',
    'jet charter quotes',
    'executive travel',
    'VIP flights',
  ],
  authors: [{ name: 'SkyBridge Aviation' }],
  creator: 'SkyBridge Aviation',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'SkyBridge Aviation',
    title: 'SkyBridge Aviation | Private Jet Charter for Discerning Travelers',
    description: 'Access 10,000+ aircraft worldwide. Compare quotes instantly. Your private aviation concierge.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SkyBridge Aviation | Private Jet Charter',
    description: 'Access 10,000+ aircraft worldwide. Compare quotes instantly.',
  },
  robots: {
    index: true,
    follow: true,
  },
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
      <body className="min-h-screen bg-navy-950 text-white font-sans">
        {children}
      </body>
    </html>
  );
}
