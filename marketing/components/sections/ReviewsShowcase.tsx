export function ReviewsShowcase() {
  const reviews = [
    {
      id: 1,
      author: "Marco T.",
      role: "Sports Betting Professional",
      location: "Milan, Italy",
      rating: 5,
      date: "2024-07-15",
      title: "Best Affiliate Program I've Ever Joined",
      content: "ArbiBoard's affiliate program is simply outstanding. €50 per referral with 15% conversion rates - I'm earning more than ever. The tracking is accurate and payouts are instant. Highly recommended!",
      earnings: "€3,250",
      referrals: 65,
      verified: true,
      source: "Trustpilot"
    },
    {
      id: 2,
      author: "Sarah M.",
      role: "Betting Tipster",
      location: "London, UK", 
      rating: 5,
      date: "2024-07-12",
      title: "Professional Support & Great Commissions",
      content: "The dedicated account manager makes all the difference. They help optimize my campaigns and provide valuable insights. Best affiliate program in the industry.",
      earnings: "€4,800",
      referrals: 96,
      verified: true,
      source: "Google Reviews"
    },
    {
      id: 3,
      author: "David R.",
      role: "Affiliate Marketer",
      location: "Barcelona, Spain",
      rating: 5,
      date: "2024-07-10",
      title: "Highest Converting Offers",
      content: "I promote several betting platforms but ArbiBoard converts the best. The 90-day cookie duration and high-quality software means more commissions for me.",
      earnings: "€2,890",
      referrals: 58,
      verified: true,
      source: "Trustpilot"
    },
    {
      id: 4,
      author: "Jennifer L.",
      role: "Content Creator",
      location: "Amsterdam, Netherlands",
      rating: 5,
      date: "2024-07-08",
      title: "Real-time Tracking & Fast Payouts",
      content: "Love the real-time dashboard that shows exactly how my referrals are performing. Payouts arrive within 24 hours as promised. Couldn't be happier!",
      earnings: "€1,650",
      referrals: 33,
      verified: true,
      source: "Google Reviews"
    }
  ];

  const aggregateRating = {
    average: 4.8,
    total: 2847,
    distribution: {
      5: 2456,
      4: 312,
      3: 58,
      2: 15,
      1: 6
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What Our <span className="text-primary">Partners</span> Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real feedback from real partners earning serious money with ArbiBoard. 
            Join thousands of successful affiliates worldwide.
          </p>
          
          {/* Aggregate Rating */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg 
                  key={star} 
                  className="w-6 h-6 text-yellow-400 fill-current" 
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-2xl font-bold">{aggregateRating.average}</span>
            <span className="text-muted-foreground">({aggregateRating.total.toLocaleString()} reviews)</span>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-card border rounded-lg p-8 hover:shadow-md transition-shadow duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-lg font-semibold text-primary">
                      {review.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold flex items-center gap-2">
                      {review.author}
                      {review.verified && (
                        <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </h3>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                    <p className="text-xs text-muted-foreground">{review.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg 
                        key={star} 
                        className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">{review.source}</p>
                </div>
              </div>
              
              {/* Review content */}
              <h4 className="font-semibold mb-2">{review.title}</h4>
              <blockquote className="text-muted-foreground leading-relaxed mb-4">
                "{review.content}"
              </blockquote>
              
              {/* Stats */}
              <div className="flex justify-between pt-4 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                  <p className="font-semibold text-green-600">{review.earnings}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Referrals</p>
                  <p className="font-semibold">{review.referrals}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Review Date</p>
                  <p className="font-semibold">{new Date(review.date).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* View all reviews CTA */}
        <div className="text-center mt-12">
          <a 
            href="/reviews?utm_source=reviews_showcase&utm_medium=view_all_cta&utm_campaign=reviews_page"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            View All Reviews
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
