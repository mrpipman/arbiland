import { precacheAndRoute, cleanupOutdatedCaches } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { StaleWhileRevalidate, CacheFirst, NetworkFirst } from 'workbox-strategies';
import { BackgroundSync } from 'workbox-background-sync';
import { Queue } from 'workbox-background-sync';

// Precache all assets
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

// Background sync queue for critical actions
const actionsQueue = new Queue('actionsQueue', {
  onSync: async ({ queue }) => {
    let entry;
    while ((entry = await queue.shiftRequest())) {
      try {
        await fetch(entry.request);
        console.log('Background sync successful:', entry.request.url);
      } catch (error) {
        console.error('Background sync failed:', entry.request.url, error);
        // Re-add to queue for retry
        await queue.unshiftRequest(entry);
        throw error;
      }
    }
  },
});

// Cache strategies for different resource types
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'images',
    plugins: [{
      cacheKeyWillBeUsed: async ({ request }) => {
        return `${request.url}?v=${Date.now()}`;
      },
    }],
  })
);

registerRoute(
  ({ url }) => url.pathname.startsWith('/api/bookmakers') || 
              url.pathname.startsWith('/api/sports'),
  new StaleWhileRevalidate({
    cacheName: 'master-data',
    plugins: [{
      cacheWillUpdate: async ({ response }) => {
        return response.status === 200;
      },
    }],
  })
);

registerRoute(
  ({ url }) => url.pathname.startsWith('/api/opportunities') ||
              url.pathname.startsWith('/api/stats'),
  new NetworkFirst({
    cacheName: 'live-data',
    networkTimeoutSeconds: 3,
    plugins: [{
      cacheWillUpdate: async ({ response }) => {
        return response.status === 200;
      },
    }],
  })
);

// Background sync for critical API calls
registerRoute(
  ({ url }) => url.pathname === '/api/place_bet' ||
              url.pathname === '/api/mark-read',
  async ({ event, url }) => {
    if (event.request.method === 'POST') {
      try {
        const response = await fetch(event.request.clone());
        return response;
      } catch (error) {
        // Add to background sync queue
        await actionsQueue.pushRequest({ 
          request: event.request.clone() 
        });
        
        // Return a response indicating the request was queued
        return new Response(
          JSON.stringify({ 
            message: 'Request queued for background sync',
            queued: true 
          }),
          {
            status: 202,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      }
    }
  }
);

// Push notification handling
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'New arbitrage opportunity available!',
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png',
    actions: [
      {
        action: 'view',
        title: 'View Opportunity',
        icon: '/icon-view.png'
      },
      {
        action: 'dismiss',
        title: 'Dismiss',
        icon: '/icon-dismiss.png'
      }
    ],
    tag: 'arbitrage-opportunity',
    requireInteraction: true,
  };

  event.waitUntil(
    self.registration.showNotification('ArbiBoard', options)
  );
});

// Notification click handling
self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow('/dashboard')
    );
  }
});

// Periodic background sync for updating opportunities
self.addEventListener('periodicsync', event => {
  if (event.tag === 'update-opportunities') {
    event.waitUntil(updateOpportunities());
  }
});

async function updateOpportunities() {
  try {
    const response = await fetch('/api/opportunities?limit=10');
    const data = await response.json();
    
    // Store in cache for offline access
    const cache = await caches.open('live-data');
    await cache.put('/api/opportunities?limit=10', new Response(JSON.stringify(data)));
    
    // Show notification if new opportunities found
    if (data.opportunities && data.opportunities.length > 0) {
      await self.registration.showNotification('ArbiBoard', {
        body: `${data.opportunities.length} new arbitrage opportunities found!`,
        icon: '/icon-192x192.png',
        tag: 'new-opportunities',
      });
    }
  } catch (error) {
    console.error('Failed to update opportunities:', error);
  }
}

// Message handling from main thread
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: '1.0.0' });
  }
});

// Install event
self.addEventListener('install', event => {
  console.log('Service worker installing...');
  self.skipWaiting();
});

// Activate event
self.addEventListener('activate', event => {
  console.log('Service worker activating...');
  event.waitUntil(clients.claim());
});