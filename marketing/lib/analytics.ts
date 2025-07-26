// Enhanced analytics utilities for comprehensive tracking

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
    twq: (...args: any[]) => void;
    lintrk: (...args: any[]) => void;
    clarity: (...args: any[]) => void;
    hj: (...args: any[]) => void;
  }
}

export type ConversionEvent = 
  | 'signup'
  | 'login' 
  | 'checkout'
  | 'purchase'
  | 'affiliate_signup'
  | 'trial_start'
  | 'subscription'
  | 'download';

export type CustomEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  custom_parameters?: Record<string, any>;
};

class AnalyticsManager {
  private isProduction = process.env.NODE_ENV === 'production';
  
  // Page view tracking
  trackPageView(url: string, title?: string) {
    if (!this.isProduction) {
      console.log('[Analytics] Page view:', { url, title });
      return;
    }

    // Google Analytics 4
    if (typeof window.gtag !== 'undefined') {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!, {
        page_title: title || document.title,
        page_location: url,
        send_page_view: true
      });
    }

    // Facebook Pixel
    if (typeof window.fbq !== 'undefined') {
      window.fbq('track', 'PageView');
    }

    // Twitter/X
    if (typeof window.twq !== 'undefined') {
      window.twq('track', 'PageView');
    }

    // LinkedIn
    if (typeof window.lintrk !== 'undefined') {
      window.lintrk('track', { conversion_id: 'page_view' });
    }
  }

  // Conversion event tracking
  trackConversion(event: ConversionEvent, data?: Record<string, any>) {
    if (!this.isProduction) {
      console.log('[Analytics] Conversion:', { event, data });
      return;
    }

    const eventData = {
      event_category: 'conversion',
      event_label: event,
      value: data?.value || 0,
      currency: data?.currency || 'EUR',
      ...data
    };

    // Google Analytics 4
    if (typeof window.gtag !== 'undefined') {
      window.gtag('event', event, eventData);
      
      // Enhanced ecommerce for purchases
      if (event === 'purchase') {
        window.gtag('event', 'purchase', {
          transaction_id: data?.transaction_id,
          value: data?.value,
          currency: data?.currency || 'EUR',
          items: data?.items || []
        });
      }
    }

    // Facebook Pixel conversions
    if (typeof window.fbq !== 'undefined') {
      const fbEvents: Record<ConversionEvent, string> = {
        signup: 'CompleteRegistration',
        login: 'Login',
        checkout: 'InitiateCheckout', 
        purchase: 'Purchase',
        affiliate_signup: 'Lead',
        trial_start: 'StartTrial',
        subscription: 'Subscribe',
        download: 'Download'
      };
      
      const fbEvent = fbEvents[event];
      if (fbEvent) {
        window.fbq('track', fbEvent, {
          value: data?.value,
          currency: data?.currency || 'EUR',
          content_name: data?.product_name,
          content_category: data?.category
        });
      }
    }

    // Twitter/X conversions
    if (typeof window.twq !== 'undefined') {
      window.twq('event', event, {
        value: data?.value?.toString(),
        currency: data?.currency || 'EUR',
        content_name: data?.product_name
      });
    }

    // LinkedIn conversions
    if (typeof window.lintrk !== 'undefined') {
      window.lintrk('track', { 
        conversion_id: event,
        conversion_value: data?.value
      });
    }
  }

  // Custom event tracking
  trackEvent(event: CustomEvent) {
    if (!this.isProduction) {
      console.log('[Analytics] Custom event:', event);
      return;
    }

    // Google Analytics 4
    if (typeof window.gtag !== 'undefined') {
      window.gtag('event', event.action, {
        event_category: event.category || 'engagement',
        event_label: event.label,
        value: event.value,
        ...event.custom_parameters
      });
    }

    // Facebook Pixel custom events
    if (typeof window.fbq !== 'undefined') {
      window.fbq('trackCustom', event.action, {
        category: event.category,
        label: event.label,
        value: event.value,
        ...event.custom_parameters
      });
    }
  }

  // User identification
  identifyUser(userId: string, traits?: Record<string, any>) {
    if (!this.isProduction) {
      console.log('[Analytics] User identified:', { userId, traits });
      return;
    }

    // Google Analytics 4 user ID
    if (typeof window.gtag !== 'undefined') {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!, {
        user_id: userId,
        custom_map: traits
      });
    }

    // Microsoft Clarity user identification
    if (typeof window.clarity !== 'undefined') {
      window.clarity('identify', userId, traits);
    }

    // Hotjar user attributes
    if (typeof window.hj !== 'undefined') {
      window.hj('identify', userId, traits);
    }
  }

  // Enhanced ecommerce tracking
  trackPurchase(transactionData: {
    transaction_id: string;
    value: number;
    currency?: string;
    items: Array<{
      item_id: string;
      item_name: string;
      category: string;
      quantity: number;
      price: number;
    }>;
    coupon?: string;
    shipping?: number;
    tax?: number;
  }) {
    this.trackConversion('purchase', transactionData);
    
    if (!this.isProduction) return;

    // Google Analytics Enhanced Ecommerce
    if (typeof window.gtag !== 'undefined') {
      window.gtag('event', 'purchase', {
        transaction_id: transactionData.transaction_id,
        value: transactionData.value,
        currency: transactionData.currency || 'EUR',
        items: transactionData.items,
        coupon: transactionData.coupon,
        shipping: transactionData.shipping,
        tax: transactionData.tax
      });
    }
  }

  // Affiliate link tracking
  trackAffiliateClick(affiliateId: string, destination: string, campaign?: string) {
    this.trackEvent({
      action: 'affiliate_click',
      category: 'affiliate',
      label: `${affiliateId}_${destination}`,
      custom_parameters: {
        affiliate_id: affiliateId,
        destination_url: destination,
        campaign: campaign
      }
    });
  }

  // A/B test tracking
  trackExperiment(experimentId: string, variant: string) {
    if (!this.isProduction) return;

    if (typeof window.gtag !== 'undefined') {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!, {
        custom_map: {
          experiment_id: experimentId,
          variant: variant
        }
      });
    }
  }
}

// Singleton instance
export const analytics = new AnalyticsManager();

// Convenience functions for common tracking
export const trackPageView = (url: string, title?: string) => 
  analytics.trackPageView(url, title);

export const trackConversion = (event: ConversionEvent, data?: Record<string, any>) => 
  analytics.trackConversion(event, data);

export const trackEvent = (event: CustomEvent) => 
  analytics.trackEvent(event);

export const identifyUser = (userId: string, traits?: Record<string, any>) => 
  analytics.identifyUser(userId, traits);

export const trackPurchase = (data: Parameters<typeof analytics.trackPurchase>[0]) => 
  analytics.trackPurchase(data);

export const trackAffiliateClick = (affiliateId: string, destination: string, campaign?: string) =>
  analytics.trackAffiliateClick(affiliateId, destination, campaign);
