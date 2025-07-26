// Note: Install @sentry/browser and @sentry/tracing packages for production use

// Sentry configuration for error monitoring
export const initSentry = () => {
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  
  if (!dsn) {
    console.warn('Sentry DSN not configured');
    return;
  }

  // Mock Sentry implementation for development
  // In production, install @sentry/browser and replace with actual Sentry.init()
  window.Sentry = {
    init: () => {},
    setUser: () => {},
    captureException: (error: Error) => console.error('Sentry:', error),
    addBreadcrumb: () => {},
    withScope: (callback: Function) => callback({ setContext: () => {} })
  };
};

// User context for error tracking
export const setSentryUser = (user: { id: number; email?: string; name?: string }) => {
  window.Sentry?.setUser({
    id: user.id.toString(),
    email: user.email,
    username: user.name
  });
};

// Custom error tracking
export const trackError = (error: Error, context?: Record<string, any>) => {
  window.Sentry?.withScope((scope: any) => {
    if (context) {
      scope.setContext('additional', context);
    }
    window.Sentry?.captureException(error);
  });
};

// Performance monitoring
export const trackPerformance = (name: string, startTime: number) => {
  const duration = performance.now() - startTime;
  
  // Send to analytics
  if (window.gtag) {
    window.gtag('event', 'timing_complete', {
      name,
      value: Math.round(duration)
    });
  }
  
  // Log slow operations
  if (duration > 1000) {
    console.warn(`Slow operation detected: ${name} took ${duration}ms`);
    window.Sentry?.addBreadcrumb({
      message: `Slow operation: ${name}`,
      level: 'warning',
      data: { duration }
    });
  }
};

// Analytics integration
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  // Google Analytics
  if (window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value
    });
  }
  
  // Mixpanel (if configured)
  if (window.mixpanel) {
    window.mixpanel.track(action, {
      category,
      label,
      value
    });
  }
  
  // Sentry breadcrumb for debugging
  window.Sentry?.addBreadcrumb({
    message: `Event: ${action}`,
    category: 'user-action',
    data: { category, label, value }
  });
};

// Page view tracking
export const trackPageView = (page: string) => {
  const startTime = performance.now();
  
  // Google Analytics
  if (window.gtag) {
    window.gtag('config', import.meta.env.VITE_GA_MEASUREMENT_ID, {
      page_path: page
    });
  }
  
  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.track('Page View', {
      page,
      timestamp: new Date().toISOString()
    });
  }
  
  // Performance tracking
  requestIdleCallback(() => {
    trackPerformance(`page_load_${page}`, startTime);
  });
};

// Business metrics tracking
export const trackBusinessMetric = (metric: string, value: number, metadata?: Record<string, any>) => {
  const data = {
    metric,
    value,
    timestamp: new Date().toISOString(),
    ...metadata
  };
  
  // Send to analytics
  trackEvent('business_metric', metric, undefined, value);
  
  // Log for monitoring
  console.info('Business metric:', data);
  
  // Could send to dedicated metrics endpoint
  if (import.meta.env.MODE === 'production') {
    fetch('/api/metrics/business', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).catch(error => {
      console.warn('Failed to send business metric:', error);
    });
  }
};

// Real-time monitoring hooks
export const useErrorBoundary = () => {
  return {
    captureError: (error: Error, errorInfo?: any) => {
      trackError(error, errorInfo);
    }
  };
};

// Declare global types for analytics
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    mixpanel: any;
    Sentry?: {
      init: () => void;
      setUser: (user: any) => void;
      captureException: (error: Error) => void;
      addBreadcrumb: (breadcrumb: any) => void;
      withScope: (callback: Function) => void;
    };
  }
}