export function generateStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://arbiboard.com/#organization",
        "name": "ArbiBoard",
        "url": "https://arbiboard.com",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://arbiboard.com/#logo",
          "url": "https://arbiboard.com/logo.png",
          "width": 300,
          "height": 100,
          "caption": "ArbiBoard"
        },
        "image": {
          "@id": "https://arbiboard.com/#logo"
        },
        "sameAs": [
          "https://twitter.com/ArbiBoard",
          "https://linkedin.com/company/arbiboard"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+1-555-0123",
          "contactType": "customer service",
          "availableLanguage": ["English"]
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://arbiboard.com/#website",
        "url": "https://arbiboard.com",
        "name": "ArbiBoard - Professional Sports Arbitrage Platform",
        "description": "Discover profitable sports betting opportunities with our advanced arbitrage scanner. Real-time odds, ML predictions, and automated stake calculations.",
        "publisher": {
          "@id": "https://arbiboard.com/#organization"
        },
        "potentialAction": [
          {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://arbiboard.com/search?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        ]
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://arbiboard.com/#software",
        "name": "ArbiBoard",
        "operatingSystem": "Web Browser",
        "applicationCategory": "BusinessApplication",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "1247"
        },
        "offers": [
          {
            "@type": "Offer",
            "name": "Free Plan",
            "price": "0",
            "priceCurrency": "USD",
            "description": "Basic arbitrage scanner with limited features"
          },
          {
            "@type": "Offer",
            "name": "Pro Plan",
            "price": "29",
            "priceCurrency": "USD",
            "billingDuration": "P1M",
            "description": "Advanced features with ML predictions"
          }
        ]
      }
    ]
  };
}

export function generateBreadcrumbStructuredData(items: Array<{name: string, url: string}>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export function generateArticleStructuredData(article: {
  title: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "image": article.image || "https://arbiboard.com/og-image.png",
    "author": {
      "@type": "Person",
      "name": article.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "ArbiBoard",
      "logo": {
        "@type": "ImageObject",
        "url": "https://arbiboard.com/logo.png"
      }
    },
    "datePublished": article.datePublished,
    "dateModified": article.dateModified || article.datePublished,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": article.url
    }
  };
}

export function generateFAQStructuredData(faqs: Array<{question: string, answer: string}>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}