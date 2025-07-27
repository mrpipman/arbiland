import type { Express } from "express";
import { standardRateLimit } from "../middleware/rate-limiter";
import { storage } from "../storage";

export function registerAffiliateRoutes(app: Express) {
  // Track affiliate clicks
  app.post("/api/affiliate/track-click", standardRateLimit, async (req, res) => {
    try {
      const { affiliateId, destination, campaign, referrer, userAgent } = req.body;
      const ipAddress = req.ip || req.connection.remoteAddress;
      
      if (!affiliateId || !destination) {
        return res.status(400).json({ 
          error: "Affiliate ID and destination are required" 
        });
      }

      // Log click for analytics
      const clickData = {
        affiliateId,
        destination,
        campaign: campaign || 'direct',
        referrer: referrer || '',
        userAgent: userAgent || req.get('User-Agent') || '',
        ipAddress,
        timestamp: new Date().toISOString(),
        clickId: `click_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      };

      // In production, save to database
      console.log('[AFFILIATE-TRACKING] Click tracked:', clickData);

      // Generate tracking URL with parameters
      const trackingUrl = new URL(destination);
      trackingUrl.searchParams.set('ref', affiliateId);
      trackingUrl.searchParams.set('cid', clickData.clickId);
      if (campaign) trackingUrl.searchParams.set('campaign', campaign);

      res.json({
        success: true,
        clickId: clickData.clickId,
        redirectUrl: trackingUrl.toString(),
        message: "Click tracked successfully"
      });

    } catch (error) {
      console.error("[AFFILIATE-API] Error tracking click:", error);
      res.status(500).json({ 
        error: "Failed to track affiliate click",
        details: error.message 
      });
    }  
  });

  // Track conversions (signups, purchases)
  app.post("/api/affiliate/track-conversion", standardRateLimit, async (req, res) => {
    try {
      const { clickId, affiliateId, conversionType, value, currency = 'EUR' } = req.body;
      
      if (!clickId || !affiliateId || !conversionType) {
        return res.status(400).json({ 
          error: "Click ID, affiliate ID, and conversion type are required" 
        });
      }

      const conversionData = {
        clickId,
        affiliateId,
        conversionType, // 'signup', 'purchase', 'trial_start'
        value: parseFloat(value) || 0,
        currency,
        timestamp: new Date().toISOString(),
        conversionId: `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      };

      // Calculate commission (example: 5% for purchases, €50 for signups)
      let commission = 0;
      if (conversionType === 'signup') {
        commission = 50; // €50 per signup
      } else if (conversionType === 'purchase') {
        commission = conversionData.value * 0.05; // 5% commission
      } else if (conversionType === 'trial_start') {
        commission = 25; // €25 per trial
      }

      conversionData.commission = commission;

      console.log('[AFFILIATE-TRACKING] Conversion tracked:', conversionData);

      res.json({
        success: true,
        conversionId: conversionData.conversionId,
        commission: commission,
        message: `Conversion tracked: €${commission.toFixed(2)} commission earned`
      });

    } catch (error) {
      console.error("[AFFILIATE-API] Error tracking conversion:", error);
      res.status(500).json({ 
        error: "Failed to track affiliate conversion",
        details: error.message 
      });
    }
  });

  // Get affiliate stats
  app.get("/api/affiliate/stats/:affiliateId", standardRateLimit, async (req, res) => {
    try {
      const { affiliateId } = req.params;
      const { period = '30d' } = req.query;

      // Mock stats for demo - in production, query from database
      const stats = {
        affiliateId,
        period,
        clicks: 1247,
        conversions: 89,
        conversionRate: 7.14,
        totalCommission: 4450.00,
        pendingCommission: 275.00,
        paidCommission: 4175.00,
        topPerformingCampaigns: [
          { name: 'email_newsletter', clicks: 423, conversions: 31, commission: 1550.00 },
          { name: 'social_media', clicks: 298, conversions: 22, commission: 1100.00 },
          { name: 'blog_posts', clicks: 356, conversions: 25, commission: 1250.00 }
        ],
        recentActivity: [
          { date: '2024-07-24', clicks: 45, conversions: 3, commission: 150.00 },
          { date: '2024-07-23', clicks: 52, conversions: 4, commission: 200.00 },
          { date: '2024-07-22', clicks: 38, conversions: 2, commission: 100.00 }
        ]
      };

      res.json({
        success: true,
        stats,
        message: "Affiliate statistics retrieved successfully"
      });

    } catch (error) {
      console.error("[AFFILIATE-API] Error getting stats:", error);
      res.status(500).json({ 
        error: "Failed to retrieve affiliate statistics",
        details: error.message 
      });
    }
  });

  // Get reviews for affiliate showcase
  app.get("/api/reviews", standardRateLimit, async (req, res) => {
    try {
      const { source, rating, limit = 10 } = req.query;

      // Mock review data with Rich Snippets support
      const reviews = [
        {
          id: 1,
          author: "Marco T.",
          rating: 5,
          title: "Excellent Arbitrage Platform",
          content: "ArbiBoard has transformed my betting strategy. The real-time data and accurate calculations have increased my profits by 40%. Highly recommended for serious arbitrage traders.",
          date: "2024-07-20",
          source: "Trustpilot",
          verified: true,
          helpful: 24,
          location: "Milan, Italy",
          reviewUrl: "https://trustpilot.com/reviews/arbiboard-123"
        },
        {
          id: 2,
          author: "Sarah M.",
          rating: 5,
          title: "Best ROI I've Ever Seen",
          content: "Been using ArbiBoard for 6 months now. The Kelly Criterion calculations are spot-on, and I've made consistent profits. Customer support is also excellent.",
          date: "2024-07-18",
          source: "Google Reviews",
          verified: true,
          helpful: 18,
          location: "London, UK",
          reviewUrl: "https://g.page/arbiboard/review?123"
        },
        {
          id: 3,
          author: "David R.",
          rating: 4,
          title: "Great Platform, Minor Issues",
          content: "Overall fantastic platform with accurate data. Had a few minor technical issues but support resolved them quickly. Would definitely recommend to other traders.",
          date: "2024-07-15",
          source: "Trustpilot", 
          verified: true,
          helpful: 12,
          location: "Barcelona, Spain",
          reviewUrl: "https://trustpilot.com/reviews/arbiboard-456"
        }
      ];

      // Filter by source if specified
      let filteredReviews = reviews;
      if (source) {
        filteredReviews = reviews.filter(r => r.source.toLowerCase() === source.toLowerCase());
      }

      // Filter by rating if specified
      if (rating) {
        filteredReviews = filteredReviews.filter(r => r.rating >= parseInt(rating));
      }

      // Limit results
      const limitNum = parseInt(limit);
      filteredReviews = filteredReviews.slice(0, limitNum);

      // Calculate aggregate rating
      const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
      const averageRating = totalRating / reviews.length;
      const totalReviews = reviews.length;

      res.json({
        success: true,
        reviews: filteredReviews,
        aggregateRating: {
          average: averageRating,
          total: totalReviews,
          distribution: {
            5: reviews.filter(r => r.rating === 5).length,
            4: reviews.filter(r => r.rating === 4).length,
            3: reviews.filter(r => r.rating === 3).length,
            2: reviews.filter(r => r.rating === 2).length,
            1: reviews.filter(r => r.rating === 1).length
          }
        },
        richSnippets: {
          "@context": "https://schema.org",
          "@type": "AggregateRating",
          "itemReviewed": {
            "@type": "SoftwareApplication",
            "name": "ArbiBoard"
          },
          "ratingValue": averageRating.toFixed(1),
          "ratingCount": totalReviews,
          "bestRating": 5,
          "worstRating": 1
        }
      });

    } catch (error) {
      console.error("[AFFILIATE-API] Error getting reviews:", error);
      res.status(500).json({ 
        error: "Failed to retrieve reviews",
        details: error.message 
      });
    }
  });

  // Generate affiliate links
  app.post("/api/affiliate/generate-link", standardRateLimit, async (req, res) => {
    try {
      const { affiliateId, destination, campaign, customParams = {} } = req.body;
      
      if (!affiliateId || !destination) {
        return res.status(400).json({ 
          error: "Affiliate ID and destination are required" 
        });
      }

      const baseUrl = destination.startsWith('http') ? destination : `https://arbiboard.com${destination}`;
      const trackingUrl = new URL(baseUrl);
      
      // Add tracking parameters
      trackingUrl.searchParams.set('ref', affiliateId);
      if (campaign) trackingUrl.searchParams.set('campaign', campaign);
      
      // Add custom parameters
      Object.entries(customParams).forEach(([key, value]) => {
        trackingUrl.searchParams.set(key, value);
      });

      const linkData = {
        affiliateId,
        originalUrl: destination,
        trackedUrl: trackingUrl.toString(),
        campaign: campaign || 'direct',
        customParams,
        createdAt: new Date().toISOString(),
        linkId: `link_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      };

      res.json({
        success: true,
        link: linkData,
        shortUrl: `https://arb.li/${linkData.linkId}`, // Mock short URL
        message: "Affiliate link generated successfully"
      });

    } catch (error) {
      console.error("[AFFILIATE-API] Error generating link:", error);
      res.status(500).json({ 
        error: "Failed to generate affiliate link",
        details: error.message 
      });
    }
  });
}
