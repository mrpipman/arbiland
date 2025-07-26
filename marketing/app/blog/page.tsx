import { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'ArbiBoard Blog - Sports Betting Strategy & Insights',
  description: 'Expert insights on sports arbitrage, betting strategies, market analysis, and platform updates. Learn from professional bettors and industry experts.',
  openGraph: {
    title: 'ArbiBoard Blog - Sports Betting Strategy & Insights',
    description: 'Expert insights on sports arbitrage, betting strategies, market analysis, and platform updates.',
    images: ['/og-blog.png'],
  },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          ArbiBoard <span className="text-primary">Blog</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Expert insights on sports arbitrage, betting strategies, market analysis, 
          and the latest platform updates from our team of professional bettors.
        </p>
      </section>

      {/* Featured Post */}
      {posts.length > 0 && (
        <section className="mb-16">
          <div className="bg-muted/50 rounded-lg overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                  FEATURED
                </span>
                <span>•</span>
                <time dateTime={posts[0].date}>
                  {formatDate(posts[0].date)}
                </time>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <Link 
                  href={`/blog/${posts[0].slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {posts[0].title}
                </Link>
              </h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                {posts[0].excerpt}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {posts[0].tags.map((tag) => (
                  <span 
                    key={tag}
                    className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link 
                href={`/blog/${posts[0].slug}`}
                className="inline-flex items-center text-primary font-medium hover:underline"
              >
                Read Article
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Posts Grid */}
      <section>
        <h2 className="text-2xl font-bold mb-8">Latest Articles</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.slice(1).map((post) => (
            <article key={post.slug} className="bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <time dateTime={post.date}>
                    {formatDate(post.date)}
                  </time>
                  <span>•</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span 
                      key={tag}
                      className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link 
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-primary font-medium hover:underline text-sm"
                >
                  Read More
                  <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="mt-16 text-center bg-primary/5 rounded-lg p-12">
        <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Get weekly insights on sports arbitrage opportunities, betting strategies, 
          and platform updates delivered to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <button className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-2 text-sm font-medium hover:bg-primary/90 transition-colors whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
}