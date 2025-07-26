export function FeaturesSection() {
  const features = [
    {
      icon: "⚡",
      title: "Real-time Scanner",
      description: "Monitor odds across 50+ bookmakers with sub-second updates and instant arbitrage detection.",
      href: "/features/scanner"
    },
    {
      icon: "📊",
      title: "Advanced Dashboard",
      description: "Comprehensive analytics, profit tracking, and performance insights in one unified interface.",
      href: "/features/dashboard"
    },
    {
      icon: "📱",
      title: "Mobile App",
      description: "Native iOS and Android apps with offline sync and push notifications for opportunities.",
      href: "/features/mobile"
    },
    {
      icon: "👥",
      title: "Community",
      description: "Connect with successful bettors, share strategies, and learn from experts worldwide.",
      href: "/features/community"
    },
    {
      icon: "🤖",
      title: "ML Predictions",
      description: "Advanced machine learning models for true probability estimation and value betting.",
      href: "/features/ml-predictions"
    },
    {
      icon: "🔒",
      title: "Enterprise Security",
      description: "Bank-grade encryption, secure API access, and comprehensive audit logging.",
      href: "/features/security"
    }
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Everything You Need to <span className="text-primary">Succeed</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional-grade tools and features designed for serious arbitrage bettors. 
            From real-time scanning to advanced analytics, we've got you covered.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <a 
              key={index} 
              href={feature.href}
              className="group bg-background rounded-lg p-8 shadow-sm hover:shadow-md transition-all duration-300 border hover:border-primary/20"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-4 flex items-center text-primary font-medium group-hover:translate-x-1 transition-transform duration-300">
                Learn more
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}