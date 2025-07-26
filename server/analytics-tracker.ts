interface AnalyticsEvent {
  eventType: string;
  userId: string;
  properties: Record<string, any>;
  timestamp?: string;
}

/**
 * Track analytics events - in production would send to analytics service
 */
export async function trackAnalyticsEvent(event: AnalyticsEvent): Promise<void> {
  try {
    const eventData = {
      ...event,
      timestamp: event.timestamp || new Date().toISOString(),
      sessionId: generateSessionId(),
      source: 'server'
    };

    // In development, log to console
    console.log('[ANALYTICS]', JSON.stringify(eventData, null, 2));

    // In production, send to analytics service (Mixpanel, Amplitude, etc.)
    // await sendToAnalyticsService(eventData);
    
  } catch (error) {
    console.error('[ANALYTICS] Error tracking event:', error);
  }
}

function generateSessionId(): string {
  return `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Track cooldown-specific events with additional context
 */
export async function trackCooldownEvent(
  userId: string, 
  action: 'triggered' | 'bypassed' | 'updated',
  metadata: Record<string, any> = {}
): Promise<void> {
  await trackAnalyticsEvent({
    eventType: `Cooldown${action.charAt(0).toUpperCase() + action.slice(1)}`,
    userId,
    properties: {
      action,
      ...metadata,
      module: 'cooldown-middleware'
    }
  });
}