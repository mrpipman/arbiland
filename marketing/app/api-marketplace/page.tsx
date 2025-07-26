import { Metadata } from 'next';
import { APIMarketplaceHero } from '@/components/sections/APIMarketplaceHero';
import { PartnershipForm } from '@/components/forms/PartnershipForm';
import { APIPlans } from '@/components/sections/APIPlans';
import { PartnerBenefits } from '@/components/sections/PartnerBenefits';

export const metadata: Metadata = {
  title: 'ArbiBoard API Marketplace - Partner with Us | Revenue Share Program',
  description: 'Join ArbiBoard\'s API marketplace as a partner. Access our real-time sports arbitrage data feeds with custom revenue share plans and dedicated API access.',
  keywords: 'API marketplace, sports betting API partner, arbitrage data feed, revenue share, API integration partner',
  openGraph: {
    title: 'ArbiBoard API Marketplace - Build Amazing Applications Together',
    description: 'Partner with ArbiBoard to access premium sports arbitrage data. Custom API plans, revenue sharing, and dedicated support for developers.',
    type: 'website',
    images: ['/og/api-marketplace.jpg'],
  },
  alternates: {
    canonical: 'https://arbiboard.com/api-marketplace'
  }
};

export default function APIMarketplacePage() {
  return (
    <div className="min-h-screen bg-background">
      <APIMarketplaceHero />
      <APIPlans />
      <PartnerBenefits />
      <PartnershipForm />
      
      {/* Business Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "ArbiBoard API Marketplace",
            "description": "Premium sports arbitrage data API for partners",
            "url": "https://arbiboard.com/api-marketplace",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+1-555-API-DATA",
              "contactType": "customer service",
              "availableLanguage": ["English", "Italian", "Spanish"]
            },
            "offers": [
              {
                "@type": "Offer",
                "name": "Starter API Plan",
                "price": "99",
                "priceCurrency": "EUR",
                "description": "10,000 API calls per month"
              },
              {
                "@type": "Offer", 
                "name": "Professional API Plan",
                "price": "299",
                "priceCurrency": "EUR",
                "description": "100,000 API calls per month"
              }
            ]
          })
        }}
      />
    </div>
  );
}
