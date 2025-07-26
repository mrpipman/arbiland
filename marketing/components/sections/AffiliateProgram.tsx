export function AffiliateProgram() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Start Earning in <span className="text-primary">3 Simple Steps</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Join our affiliate program and start earning commissions within minutes.
            </p>
          </div>
          
          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Sign Up</h3>
              <p className="text-muted-foreground">
                Create your affiliate account and get approved instantly. No waiting period required.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Your Links</h3>
              <p className="text-muted-foreground">
                Access your unique tracking links and marketing materials from our partner dashboard.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Start Earning</h3>
              <p className="text-muted-foreground">
                Share your links and earn €50 for every successful referral. Track performance in real-time.
              </p>
            </div>
          </div>
          
          {/* Benefits */}
          <div className="bg-card border rounded-lg p-8">
            <h3 className="text-2xl font-bold text-center mb-8">Affiliate Program Benefits</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-semibold mb-1">High Conversion Rates</h4>
                  <p className="text-sm text-muted-foreground">Industry-leading 15.2% conversion rate means more earnings for you</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-semibold mb-1">Real-Time Tracking</h4>
                  <p className="text-sm text-muted-foreground">Monitor clicks, conversions, and earnings with our advanced dashboard</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-semibold mb-1">Marketing Materials</h4>
                  <p className="text-sm text-muted-foreground">Access banners, emails, landing pages, and promotional content</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <h4 className="font-semibold mb-1">Dedicated Support</h4>
                  <p className="text-sm text-muted-foreground">Personal account manager and 24/7 affiliate support team</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Final CTA */}
          <div className="text-center mt-12">
            <a 
              href="/affiliate/signup?utm_source=affiliate_program&utm_medium=final_cta&utm_campaign=partner_signup"
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-12 py-6 text-xl font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              Join Affiliate Program Now
              <svg className="ml-3 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <p className="text-sm text-muted-foreground mt-4">
              Start earning today • No setup fees • Instant approval
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
