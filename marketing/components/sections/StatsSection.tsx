export function StatsSection() {
  const stats = [
    {
      number: "€50M+",
      label: "Total Profits Generated",
      description: "Guaranteed profits earned by our users across all markets"
    },
    {
      number: "10,000+",
      label: "Active Users",
      description: "Professional bettors trust ArbiBoard for their arbitrage needs"
    },
    {
      number: "50+",
      label: "Bookmakers Monitored",
      description: "Real-time odds coverage across all major betting platforms"
    },
    {
      number: "99.9%",
      label: "Platform Uptime",
      description: "Enterprise-grade reliability with guaranteed SLA"
    },
    {
      number: "12.3%",
      label: "Average Monthly ROI",
      description: "Consistent returns with zero-risk arbitrage opportunities"
    },
    {
      number: "<200ms",
      label: "Alert Response Time",
      description: "Lightning-fast notifications when opportunities arise"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Trusted by <span className="text-primary">Thousands</span> Worldwide
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join the world's largest community of successful arbitrage bettors. 
            Our platform delivers consistent results backed by real performance data.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-8 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors duration-300"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <h3 className="text-xl font-semibold mb-3">
                {stat.label}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Social proof */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-8">Trusted by leading professionals</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold">Bet365</div>
            <div className="text-2xl font-bold">Pinnacle</div>
            <div className="text-2xl font-bold">William Hill</div>
            <div className="text-2xl font-bold">Betfair</div>
            <div className="text-2xl font-bold">Betway</div>
          </div>
        </div>
      </div>
    </section>
  );
}
