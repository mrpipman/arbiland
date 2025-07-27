// Service Worker for Push Notifications
const CACHE_NAME = 'arbiboard-v1';
const urlsToCache = [
  '/',
  '/icons/arbitrage-alert.png',
  '/icons/portfolio.png',
  '/icons/market-alert.png',
  '/icons/system.png',
  '/icons/badge.png'
];

// Install event - cache essential resources
self.addEventListener('install', (event) => {
  console.log('Service Worker installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.error('Failed to cache resources:', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      })
  );
});

// Push event - handle incoming push notifications
self.addEventListener('push', (event) => {
  console.log('Push event received');
  
  let notificationData = {
    title: 'ArbiBoard Alert',
    body: 'New notification received',
    icon: '/icons/badge.png',
    badge: '/icons/badge.png',
    tag: 'default',
    data: {}
  };

  if (event.data) {
    try {
      const data = event.data.json();
      notificationData = { ...notificationData, ...data };
    } catch (error) {
      console.error('Failed to parse push data:', error);
      notificationData.body = event.data.text() || notificationData.body;
    }
  }

  const notificationOptions = {
    body: notificationData.body,
    icon: notificationData.icon,
    badge: notificationData.badge,
    tag: notificationData.tag,
    data: notificationData.data,
    actions: notificationData.actions || [],
    requireInteraction: notificationData.tag === 'arbitrage-alert', // High priority alerts require interaction
    vibrate: notificationData.tag === 'arbitrage-alert' ? [200, 100, 200] : [100],
    sound: '/sounds/notification.mp3'
  };

  event.waitUntil(
    self.registration.showNotification(notificationData.title, notificationOptions)
  );
});

// Notification click event - handle user interactions
self.addEventListener('notificationclick', (event) => {
  console.log('Notification clicked:', event.notification);
  
  event.notification.close();
  
  const data = event.notification.data || {};
  const action = event.action;
  
  let url = '/';
  
  // Determine URL based on notification type and action
  if (data.type === 'arbitrage' && action === 'view') {
    url = data.url || '/opportunities';
  } else if (data.type === 'arbitrage' && action === 'execute') {
    url = '/opportunities?auto_execute=' + data.opportunityId;
  } else if (data.type === 'portfolio') {
    url = data.url || '/portfolio';
  } else if (data.type === 'market_alert') {
    url = data.url || '/opportunities';
  } else if (data.type === 'system') {
    url = data.url || '/notifications-center';
  } else if (data.url) {
    url = data.url;
  }

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        // Check if app is already open
        for (let i = 0; i < clientList.length; i++) {
          const client = clientList[i];
          if (client.url.includes(url.split('?')[0]) && 'focus' in client) {
            return client.focus();
          }
        }
        
        // Open new window if app is not open
        if (clients.openWindow) {
          return clients.openWindow(url);
        }
      })
      .catch((error) => {
        console.error('Failed to handle notification click:', error);
      })
  );
});

// Background sync for offline notifications
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Sync any pending notifications or data
      console.log('Background sync triggered')
    );
  }
});

// Notification close event - track engagement
self.addEventListener('notificationclose', (event) => {
  console.log('Notification closed:', event.notification);
  
  // Track notification dismissal for analytics
  const data = event.notification.data || {};
  
  event.waitUntil(
    fetch('/api/analytics/notification-dismissed', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: data.type,
        tag: event.notification.tag,
        timestamp: Date.now()
      })
    }).catch((error) => {
      console.error('Failed to track notification dismissal:', error);
    })
  );
});

// Message event - handle messages from main app
self.addEventListener('message', (event) => {
  console.log('Service Worker received message:', event.data);
  
  const { type, payload } = event.data;
  
  switch (type) {
    case 'SHOW_NOTIFICATION':
      self.registration.showNotification(payload.title, payload.options);
      break;
    case 'UPDATE_BADGE':
      navigator.setAppBadge(payload.count);
      break;
    case 'CLEAR_BADGE':
      navigator.clearAppBadge();
      break;
    default:
      console.log('Unknown message type:', type);
  }
});