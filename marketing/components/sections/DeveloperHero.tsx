export function DeveloperHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-background to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 rounded-full px-4 py-2 mb-6">
            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            <span className="text-sm font-medium text-blue-600">Developer Portal</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Build with <span className="text-blue-600">Real-Time</span> Arbitrage Data
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Access ArbiBoard's powerful APIs and SDKs to integrate real-time sports arbitrage data into your applications. 
            Comprehensive documentation, code samples, and dedicated developer support.
          </p>
          
          {/* API Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">API Uptime</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">&lt;100ms</div>
              <div className="text-sm text-muted-foreground">Response Time</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-sm text-muted-foreground">API Endpoints</div>
            </div>
            <div className="bg-card border rounded-lg p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">5</div>
              <div className="text-sm text-muted-foreground">Programming Languages</div>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="/developers/quickstart?utm_source=dev_portal&utm_medium=hero_cta&utm_campaign=quickstart_guide"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 text-white px-8 py-4 text-lg font-medium hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Get Started
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a 
              href="/developers/playground?utm_source=dev_portal&utm_medium=hero_secondary&utm_campaign=api_playground"
              className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-4 text-lg font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Try API Playground
            </a>
          </div>
          
          {/* Code Preview */}
          <div className="bg-slate-900 rounded-lg p-6 text-left max-w-2xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-slate-400 text-sm ml-2">Quick Start Example</span>
            </div>
            <pre className="text-green-400 text-sm overflow-x-auto">
{`import { ArbiBoard } from '@arbiboard/sdk';

const client = new ArbiBoard({
  apiKey: 'your-api-key'
});

// Get real-time arbitrage opportunities
const surebets = await client.surebets.list({
  sport: 'football',
  minProfit: 2.5
});

console.log(\`Found \${surebets.length} opportunities\`);`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
