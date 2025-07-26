import { Metadata } from 'next';
import { DeveloperHero } from '@/components/sections/DeveloperHero';
import { APIDocumentation } from '@/components/sections/APIDocumentation';
import { SDKShowcase } from '@/components/sections/SDKShowcase';
import { CodePlayground } from '@/components/sections/CodePlayground';

export const metadata: Metadata = {
  title: 'ArbiBoard Developer Portal - APIs, SDKs & Documentation | Build with Arbitrage Data',
  description: 'Complete developer resources for ArbiBoard APIs. Access real-time arbitrage data, comprehensive SDKs for JS/Python/Ruby, interactive playground, and step-by-step integration guides.',
  keywords: 'sports betting API, arbitrage betting SDK, developer documentation, real-time odds API, betting data integration',
  openGraph: {
    title: 'ArbiBoard Developer Portal - Build Amazing Betting Applications',
    description: 'Powerful APIs and SDKs for sports betting developers. Real-time arbitrage data, comprehensive documentation, code samples.',
    type: 'website',
    images: ['/og/developer-portal.jpg'],
  },
  alternates: {
    canonical: 'https://arbiboard.com/developers'
  }
};

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-background">
      <DeveloperHero />
      <APIDocumentation />
      <SDKShowcase />
      <CodePlayground />
      
      {/* Technical SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "ArbiBoard API",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Any",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR",
              "description": "Free tier available"
            },
            "featureList": [
              "Real-time arbitrage data",
              "RESTful API",
              "WebSocket streams",
              "Multiple SDKs",
              "Comprehensive documentation"
            ]
          })
        }}
      />
    </div>
  );
}
