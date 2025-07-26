export function PricingComparison() {
  const competitors = [
    {
      name: "ArbiBoard",
      logo: "/logos/arbiboard.svg",
      commission: "€50",
      conversionRate: "15.2%",
      payoutTime: "24h",
      cookieDuration: "90 days",
      support: "Dedicated Manager",
      rating: 4.8,
      featured: true
    },
    {
      name: "BetBurger",
      logo: "/logos/betburger.svg", 
      commission: "€35",
      conversionRate: "8.7%",
      payoutTime: "7 days",
      cookieDuration: "30 days",
      support: "Email Only",
      rating: 3.9,
      featured: false
    },
    {
      name: "RebelBetting",
      logo: "/logos/rebelbetting.svg",
      commission: "€25",
      conversionRate: "6.3%",
      payoutTime: "14 days", 
      cookieDuration: "30 days",
      support: "Forum",
      rating: 3.5,
      featured: false
    },
    {
      name: "OddsMonkey",
      logo: "/logos/oddsmonkey.svg",
      commission: "€40",
      conversionRate: "11.4%",
      payoutTime: "5 days",
      cookieDuration: "60 days", 
      support: "Chat Support",
      rating: 4.1,
      featured: false
    }
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">ArbiBoard</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Compare our affiliate program with competitors and see why 95% of partners choose us. 
            Higher commissions, better conversion rates, faster payouts.
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full bg-background border rounded-lg">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4 font-semibold">Platform</th>
                <th className="text-center p-4 font-semibold">Commission</th>
                <th className="text-center p-4 font-semibold">Conversion Rate</th>
                <th className="text-center p-4 font-semibold">Payout Time</th>
                <th className="text-center p-4 font-semibold">Cookie Duration</th>
                <th className="text-center p-4 font-semibold">Support</th>
                <th className="text-center p-4 font-semibold">Rating</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((competitor, index) => (
                <tr 
                  key={index} 
                  className={`border-b hover:bg-muted/50 transition-colors ${
                    competitor.featured ? 'bg-primary/5 border-primary/20' : ''
                  }`}
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                        <span className="text-xs font-semibold">
                          {competitor.name.slice(0, 2)}
                        </span>
                      </div>
                      <span className="font-medium">{competitor.name}</span>
                      {competitor.featured && (
                        <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                          BEST
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="text-center p-4">
                    <span className={`font-semibold ${
                      competitor.featured ? 'text-primary text-lg' : ''
                    }`}>
                      {competitor.commission}
                    </span>
                  </td>
                  <td className="text-center p-4">
                    <span className={`${
                      competitor.featured ? 'text-primary font-semibold' : ''
                    }`}>
                      {competitor.conversionRate}
                    </span>
                  </td>
                  <td className="text-center p-4">
                    <span className={`${
                      competitor.featured ? 'text-primary font-semibold' : ''
                    }`}>
                      {competitor.payoutTime}
                    </span>
                  </td>
                  <td className="text-center p-4">{competitor.cookieDuration}</td>
                  <td className="text-center p-4">{competitor.support}</td>
                  <td className="text-center p-4">
                    <div className="flex items-center justify-center gap-1">
                      <span className="font-semibold">{competitor.rating}</span>
                      <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* CTA */}
        <div className="text-center mt-12">
          <a 
            href="/affiliate/signup?utm_source=comparison_table&utm_medium=bottom_cta&utm_campaign=partner_signup"
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-8 py-4 text-lg font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
          >
            Start Earning Today
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
