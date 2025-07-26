export function APIMarketplaceHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 via-background to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 rounded-full px-4 py-2 mb-6">
            <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
            </svg>
            <span className="text-sm font-medium text-purple-600">Partner Program</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Join Our <span className="text-purple-600">API Marketplace</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Partner with ArbiBoard to access premium sports arbitrage data feeds. Build amazing applications 
            with our real-time APIs and earn revenue through our partnership program.
          </p>
          
          {/* Partnership Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">150+</div>
              <div className="text-sm text-muted-foreground">Active Partners</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">15M+</div>
              <div className="text-sm text-muted-foreground">API Calls/Month</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">€2.5M</div>
              <div className="text-sm text-muted-foreground">Partner Revenue</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">API Uptime</div>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="#partnership-form"
              className="inline-flex items-center justify-center rounded-md bg-purple-600 text-white px-8 py-4 text-lg font-medium hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Become a Partner
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a 
              href="/developers/docs/api"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-4 text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              View API Docs
            </a>
          </div>
          
          {/* API Preview */}
          <div className="bg-slate-900 rounded-lg p-6 text-left max-w-3xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-slate-400 text-sm ml-2">ArbiBoard API Response</span>
            </div>
            <pre className="text-green-400 text-sm overflow-x-auto">
{`{
  "status": "success",
  "data": {
    "arbitrage_opportunities": [
      {
        "match": "Manchester United vs Liverpool",
        "sport": "football",
        "profit_margin": 3.24,
        "bookmakers": {
          "bet365": { "market": "1", "odds": 2.85 },
          "william_hill": { "market": "X", "odds": 4.20 },
          "pinnacle": { "market": "2", "odds": 2.90 }
        },
        "stakes": {
          "total_stake": 1000,
          "bet365": 351.23,
          "william_hill": 238.10,
          "pinnacle": 344.83
        }
      }
    ]
  },
  "meta": {
    "response_time": "23ms",
    "api_version": "v2.1",
    "partner_id": "your-partner-id"
  }
}`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
