'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackPageView } from '@/lib/analytics';

export function TrackingProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Track initial page view
    trackPageView(window.location.href, document.title);
  }, []);

  useEffect(() => {
    // Track page changes
    trackPageView(window.location.href, document.title);
  }, [pathname]);

  return <>{children}</>;
}
