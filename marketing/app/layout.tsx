import './globals.css';
import { Inter } from 'next/font/google';
import { Metadata } from 'next';
import { generateStructuredData } from '@/lib/seo';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'ArbiBoard - Professional Sports Arbitrage Platform',
    template: '%s | ArbiBoard'
  },
  description: 'Discover profitable sports betting opportunities with our advanced arbitrage scanner. Real-time odds, ML predictions, and automated stake calculations.',
  keywords: ['sports betting', 'arbitrage', 'sure bets', 'odds scanner', 'betting strategy'],
  authors: [{ name: 'ArbiBoard Team' }],
  creator: 'ArbiBoard',
  publisher: 'ArbiBoard',
  metadataBase: new URL('https://arbiboard.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'ArbiBoard - Professional Sports Arbitrage Platform',
    description: 'Discover profitable sports betting opportunities with our advanced arbitrage scanner.',
    siteName: 'ArbiBoard',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ArbiBoard - Sports Arbitrage Platform'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ArbiBoard',
    creator: '@ArbiBoard',
    title: 'ArbiBoard - Professional Sports Arbitrage Platform',
    description: 'Discover profitable sports betting opportunities with our advanced arbitrage scanner.',
    images: ['/twitter-image.png']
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
    yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = generateStructuredData();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="canonical" href="https://arbiboard.com" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      </head>
      <body className={inter.className}>
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-14 items-center">
            <div className="mr-4 flex">
              <a className="mr-6 flex items-center space-x-2" href="/">
                <span className="font-bold sm:inline-block">ArbiBoard</span>
              </a>
              <nav className="flex items-center space-x-6 text-sm font-medium">
                <a href="/features/scanner" className="hover:text-foreground/80">Scanner</a>
                <a href="/features/dashboard" className="hover:text-foreground/80">Dashboard</a>
                <a href="/features/mobile" className="hover:text-foreground/80">Mobile App</a>
                <a href="/features/community" className="hover:text-foreground/80">Community</a>
                <a href="/blog" className="hover:text-foreground/80">Blog</a>
                <a href="/pricing" className="hover:text-foreground/80">Pricing</a>
              </nav>
            </div>
            <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
              <div className="w-full flex-1 md:w-auto md:flex-none">
                <a 
                  href="https://app.arbiboard.com" 
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                >
                  Launch App
                </a>
              </div>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t py-6 md:py-0">
          <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
            <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
              <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                © 2024 ArbiBoard. All rights reserved.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</a>
              <a href="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</a>
              <a href="/contact" className="text-sm text-muted-foreground hover:text-foreground">Contact</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}