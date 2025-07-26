import { Metadata } from 'next';
import { AffiliateHero } from '@/components/sections/AffiliateHero';
import { PricingComparison } from '@/components/widgets/PricingComparison';
import { ReviewsShowcase } from '@/components/sections/ReviewsShowcase';
import { AffiliateProgram } from '@/components/sections/AffiliateProgram';

export const metadata: Metadata = {
  title: 'ArbiBoard Affiliate Program - Earn €50 Per Referral | Partner Portal',
  description: 'Join ArbiBoard\'s lucrative affiliate program. Earn €50 for every successful referral. Compare our rates with competitors and see why 95% of partners choose us.',
  keywords: 'affiliate program, sports betting affiliate, arbitrage betting partner, referral program, betting affiliate commission',
  openGraph: {
    title: 'ArbiBoard Affiliate Program - Premium Sports Betting Partnership',
    description: 'Earn €50 per referral with our industry-leading affiliate program. Real-time tracking, instant payouts, dedicated support.',
    type: 'website',
    images: ['/og/affiliate-program.jpg'],
  },
  alternates: {
    canonical: 'https://arbiboard.com/affiliate'
  }
};

export default function AffiliatePage() {
  return (
    <div className="min-h-screen bg-background">
      <AffiliateHero />
      <PricingComparison />
      <ReviewsShowcase />
      <AffiliateProgram />
      
      {/* Rich Snippets Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AggregateRating",
            "itemReviewed": {
              "@type": "SoftwareApplication",
              "name": "ArbiBoard",
              "applicationCategory": "Sports Betting Software",
              "operatingSystem": "Web, iOS, Android"
            },
            "ratingValue": "4.8",
            "ratingCount": "2847",
            "bestRating": "5",
            "worstRating": "1"
          })
        }}
      />
    </div>
  );
}
