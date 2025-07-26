export function PartnerBenefits() {
  const benefits = [
    {
      icon: "💰",
      title: "Revenue Sharing",
      description: "Earn up to 15% revenue share on all API usage by your applications.",
      features: ["5-15% commission tiers", "Monthly payouts", "Transparent reporting"]
    },
    {
      icon: "🚀",
      title: "Premium Data Access",
      description: "Get access to real-time arbitrage data and advanced ML predictions.",
      features: ["Real-time feeds", "Historical data", "ML model predictions"]
    },
    {
      icon: "🛠️",
      title: "Technical Support",
      description: "Dedicated technical support and custom integration assistance.",
      features: ["Priority support", "Custom endpoints", "Technical consultation"]
    },
    {
      icon: "📊",
      title: "Analytics Dashboard",
      description: "Comprehensive analytics to track your API usage and revenue.",
      features: ["Usage metrics", "Revenue tracking", "Performance insights"]
    },
    {
      icon: "🔧",
      title: "Custom Solutions",
      description: "Tailored API solutions for enterprise partners and specific use cases.",
      features: ["White-label options", "Custom integrations", "Dedicated resources"]
    },
    {
      icon: "🤝",
      title: "Partnership Marketing",
      description: "Co-marketing opportunities and joint go-to-market strategies.",
      features: ["Case studies", "Joint webinars", "Marketing materials"]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Partner with <span className="text-purple-600">ArbiBoard</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our thriving ecosystem of partners and unlock new revenue streams while providing 
            your users with the best arbitrage data in the industry.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-card border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground mb-4">{benefit.description}</p>
              
              <ul className="space-y-2">
                {benefit.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Success Stories */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-12">Partner Success Stories</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-blue-600">BT</span>
                </div>
                <div>
                  <h4 className="font-semibold">BetTech Solutions</h4>
                  <p className="text-sm text-muted-foreground">Betting Platform</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                "ArbiBoard's API helped us increase our user engagement by 40% and generate 
                €25k monthly revenue through arbitrage features."
              </p>
              <div className="text-sm font-medium text-green-600">+€25k/month revenue</div>
            </div>
            
            <div className="bg-card border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-green-600">SA</span>
                </div>
                <div>
                  <h4 className="font-semibold">Sports Analytics Pro</h4>
                  <p className="text-sm text-muted-foreground">Analytics Provider</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                "The ML predictions and real-time data transformed our analytics platform. 
                Our clients love the arbitrage insights."
              </p>
              <div className="text-sm font-medium text-blue-600">3x user growth</div>
            </div>
            
            <div className="bg-card border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-purple-600">TA</span>
                </div>
                <div>
                  <h4 className="font-semibold">TradingApp Mobile</h4>
                  <p className="text-sm text-muted-foreground">Mobile App</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                "Integration was seamless, and the revenue sharing model made it a 
                no-brainer. We're earning €8k monthly from API usage."
              </p>
              <div className="text-sm font-medium text-purple-600">€8k/month earnings</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
