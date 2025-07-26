export function AffiliateHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-primary">Top-Rated Affiliate Program</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Earn <span className="text-primary">€50</span> per Referral
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join ArbiBoard's premium affiliate program and start earning with the highest conversion rates in sports betting. 
            Real-time tracking, instant payouts, and dedicated partner support.
          </p>
          
          {/* Key metrics */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">€50</div>
              <div className="text-sm text-muted-foreground">Per Referral</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">15%</div>
              <div className="text-sm text-muted-foreground">Conversion Rate</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">24h</div>
              <div className="text-sm text-muted-foreground">Payout Time</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Partner Satisfaction</div>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/affiliate/signup?utm_source=affiliate_page&utm_medium=hero_cta&utm_campaign=partner_signup"
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-8 py-4 text-lg font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Join Partner Program
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a 
              href="/affiliate/calculator?utm_source=affiliate_page&utm_medium=hero_secondary&utm_campaign=earnings_calc"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-4 text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Calculate Earnings
            </a>
          </div>
          
          {/* Trust indicators */}
          <div className="mt-12 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-4">Trusted by 500+ partners worldwide</p>
            <div className="flex justify-center items-center gap-8 opacity-60">
              <div className="text-sm">🏆 Best Affiliate Program 2024</div>
              <div className="text-sm">💰 €2M+ Paid to Partners</div>
              <div className="text-sm">⚡ Real-time Tracking</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
