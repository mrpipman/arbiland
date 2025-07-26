export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Professional Bettor",
      location: "Manchester, UK",
      image: "/testimonials/sarah.jpg",
      content: "ArbiBoard transformed my betting approach completely. I've made over €15,000 in profits in just 3 months with zero risk. The platform is incredibly reliable and the alerts are always accurate.",
      profit: "€15,247",
      timeframe: "3 months"
    },
    {
      name: "Marco Rossi",
      role: "Financial Analyst",
      location: "Milan, Italy",
      image: "/testimonials/marco.jpg",
      content: "As someone with a finance background, I appreciate the mathematical precision of ArbiBoard. The Kelly Criterion integration and ML predictions give me confidence in every bet I place.",
      profit: "€23,891",
      timeframe: "6 months"
    },
    {
      name: "Jennifer Chen",
      role: "Software Engineer",
      location: "Singapore",
      image: "/testimonials/jennifer.jpg",
      content: "The technical sophistication of ArbiBoard impressed me from day one. Real-time scanning, API integration, and mobile apps work flawlessly. It's like having a team of analysts working 24/7.",
      profit: "€18,432",
      timeframe: "4 months"
    }
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What Our <span className="text-primary">Users</span> Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real stories from real users who've transformed their betting success with ArbiBoard. 
            Join thousands of profitable bettors worldwide.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-background rounded-lg p-8 shadow-sm border hover:shadow-md transition-shadow duration-300"
            >
              {/* User info */}
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg font-semibold text-primary">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
              
              {/* Testimonial content */}
              <blockquote className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </blockquote>
              
              {/* Results */}
              <div className="border-t pt-4">
                <div className="flex justify-between text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Profit</p>
                    <p className="font-semibold text-green-600">{testimonial.profit}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground">Timeframe</p>
                    <p className="font-semibold">{testimonial.timeframe}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Rating summary */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-background rounded-lg px-6 py-4 shadow-sm border">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg 
                  key={star} 
                  className="w-5 h-5 text-yellow-400 fill-current" 
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-semibold">4.9/5</span>
            <span className="text-muted-foreground">from 2,847 reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
