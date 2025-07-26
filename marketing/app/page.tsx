import { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CTASection } from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'ArbiBoard - Professional Sports Arbitrage Platform',
  description: 'Discover profitable sports betting opportunities with our advanced arbitrage scanner. Real-time odds comparison, ML-powered predictions, and automated stake calculations.',
  openGraph: {
    title: 'ArbiBoard - Professional Sports Arbitrage Platform',
    description: 'Discover profitable sports betting opportunities with our advanced arbitrage scanner.',
    images: ['/og-home.png'],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}