// Google Analytics configuration
export const initGA = () => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  if (!measurementId) {
    console.warn('Google Analytics measurement ID not configured');
    return;
  }

  // Add Google Analytics script
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  // Initialize gtag
  const script2 = document.createElement('script');
  script2.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}', {
      send_page_view: false,
      custom_map: {
        'custom_dimension_1': 'user_type',
        'custom_dimension_2': 'betting_strategy'
      }
    });
  `;
  document.head.appendChild(script2);
};

// Mixpanel configuration
export const initMixpanel = () => {
  const token = import.meta.env.VITE_MIXPANEL_TOKEN;
  
  if (!token) {
    console.warn('Mixpanel token not configured');
    return;
  }

  const script = document.createElement('script');
  script.textContent = `
    (function(c,a){if(!a.__SV){var b=window;try{var d,m,j,k=b.location,f=k.hash;d=function(a,b){return(m=a.match(RegExp(b+"=([^&]*)")))?m[1]:null};f&&d(f,"state")&&(j=JSON.parse(decodeURIComponent(d(f,"state"))),"mpeditor"===j.action&&(b.sessionStorage.setItem("_mpcehash",f),history.replaceState(j.desiredHash||"",c.title,k.pathname+k.search)))}catch(n){}var l,h;window.mixpanel=a;a._i=[];a.init=function(b,d,g){function c(b,i){var a=i.split(".");2==a.length&&(b=b[a[0]],i=a[1]);b[i]=function(){b.push([i].concat(Array.prototype.slice.call(arguments,0)))}}var e=a;"undefined"!==typeof g?e=a[g]=[]:g="mixpanel";e.people=e.people||[];e.toString=function(b){var a="mixpanel";"mixpanel"!==g&&(a+="."+g);b||(a+=" (stub)");return a};e.people.toString=function(){return e.toString(1)+".people (stub)"};l="disable time_event track track_pageview track_links track_forms track_with_groups add_group set_group remove_group register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking start_batch_senders people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user people.remove".split(" ");for(h=0;h<l.length;h++)c(e,l[h]);var f="set_config"===l[h]?"config":l[h];a._i.push([b,d,g,f])}}})(document,window.mixpanel||[]);
    mixpanel.init('${token}', {
      debug: ${import.meta.env.MODE !== 'production'},
      track_pageview: false,
      persistence: 'localStorage'
    });
  `;
  document.head.appendChild(script);
};

// Enhanced page view tracking
export const trackPageView = (url: string) => {
  const pageData = {
    page_path: url,
    page_title: document.title,
    timestamp: new Date().toISOString()
  };

  // Google Analytics
  if (window.gtag) {
    window.gtag('config', import.meta.env.VITE_GA_MEASUREMENT_ID, pageData);
  }

  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.track('Page View', pageData);
  }
};

// Custom event tracking with enhanced data
export const trackEvent = (
  action: string, 
  category?: string, 
  label?: string, 
  value?: number,
  customData?: Record<string, any>
) => {
  const eventData = {
    event_category: category,
    event_label: label,
    value,
    timestamp: new Date().toISOString(),
    user_agent: navigator.userAgent,
    screen_resolution: `${screen.width}x${screen.height}`,
    ...customData
  };

  // Google Analytics
  if (window.gtag) {
    window.gtag('event', action, eventData);
  }

  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.track(action, eventData);
  }
};

// Sports betting specific analytics
export const trackBettingEvent = (eventType: string, data: {
  sport?: string;
  league?: string;
  odds?: number;
  stake?: number;
  profit?: number;
  bookmaker?: string;
  strategy?: string;
}) => {
  trackEvent('betting_action', 'betting', eventType, data.profit, {
    sport: data.sport,
    league: data.league,
    odds: data.odds,
    stake: data.stake,
    bookmaker: data.bookmaker,
    strategy: data.strategy
  });
};

// User journey tracking
export const trackUserJourney = (step: string, metadata?: Record<string, any>) => {
  trackEvent('user_journey', 'onboarding', step, undefined, metadata);
};

// Performance tracking
export const trackPerformanceMetric = (metric: string, value: number, context?: string) => {
  trackEvent('performance', 'timing', metric, value, { context });
};

// Error tracking (complementing Sentry)
export const trackAnalyticsError = (error: string, context?: Record<string, any>) => {
  trackEvent('error', 'application', error, undefined, context);
};

// A/B test tracking
export const trackExperiment = (experimentName: string, variant: string) => {
  // Google Analytics
  if (window.gtag) {
    window.gtag('event', 'experiment_impression', {
      experiment_name: experimentName,
      variant_name: variant
    });
  }

  // Mixpanel
  if (window.mixpanel) {
    window.mixpanel.track('Experiment Viewed', {
      experiment_name: experimentName,
      variant_name: variant
    });
  }
};