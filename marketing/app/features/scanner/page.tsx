import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'SureBets Scanner - Real-time Arbitrage Detection',
  description: 'Advanced sports arbitrage scanner with real-time odds monitoring across 50+ bookmakers. Detect profitable opportunities instantly with our ML-powered algorithm.',
  openGraph: {
    title: 'SureBets Scanner - Real-time Arbitrage Detection | ArbiBoard',
    description: 'Advanced sports arbitrage scanner with real-time odds monitoring across 50+ bookmakers.',
    images: ['/og-scanner.png'],
  },
};

export default function ScannerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Real-time <span className="text-primary">Arbitrage Scanner</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Discover profitable betting opportunities across 50+ bookmakers with our advanced 
          ML-powered scanner. Get instant alerts on arbitrage opportunities with guaranteed profits.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://app.arbiboard.com/scanner" 
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-8 py-3 text-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Try Scanner Free
          </a>
          <a 
            href="#demo" 
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Watch Demo
          </a>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mb-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Real-time odds monitoring with sub-second updates across all major bookmakers.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Filtering</h3>
            <p className="text-muted-foreground">
              Advanced filters for profit margins, sports, leagues, and betting markets.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Profit Calculator</h3>
            <p className="text-muted-foreground">
              Automated stake calculation with Kelly Criterion and Dutch betting methods.
            </p>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="mb-16">
        <div className="bg-muted/50 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-8">See It In Action</h2>
          <div className="aspect-video bg-background rounded-lg border flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-muted-foreground">Interactive scanner demo coming soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specs */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Technical Specifications</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Coverage & Performance</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• 50+ major bookmakers supported</li>
              <li>• 25+ sports and 500+ leagues covered</li>
              <li>• Sub-second odds update frequency</li>
              <li>• 99.9% uptime SLA guarantee</li>
              <li>• Real-time WebSocket connections</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Advanced Features</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• ML-powered opportunity detection</li>
              <li>• Automated stake calculations</li>
              <li>• Kelly Criterion optimization</li>
              <li>• Custom profit margin alerts</li>
              <li>• Historical performance tracking</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-primary/5 rounded-lg p-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Scanning?</h2>
        <p className="text-xl text-muted-foreground mb-8">
          Join thousands of profitable bettors using ArbiBoard Scanner
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://app.arbiboard.com/auth/signup" 
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-8 py-3 text-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Start Free Trial
          </a>
          <a 
            href="/pricing" 
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            View Pricing
          </a>
        </div>
      </section>
    </div>
  );
}