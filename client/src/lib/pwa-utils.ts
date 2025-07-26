// PWA utilities for service worker registration and install prompt
export interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

// Service worker registration
export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if ('serviceWorker' in navigator) {
    try {
      console.log('[PWA] Registering service worker...');
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });
      
      console.log('[PWA] Service worker registered successfully:', registration.scope);
      
      // Handle service worker updates
      registration.addEventListener('updatefound', () => {
        console.log('[PWA] Service worker update found');
        const newWorker = registration.installing;
        
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              console.log('[PWA] New service worker installed, prompting for reload');
              // Notify user about update
              if (window.confirm('New version available! Reload to update?')) {
                window.location.reload();
              }
            }
          });
        }
      });
      
      return registration;
    } catch (error) {
      console.error('[PWA] Service worker registration failed:', error);
      return null;
    }
  }
  
  console.warn('[PWA] Service workers not supported');
  return null;
}

// Install prompt handling
export class PWAInstallPrompt {
  private deferredPrompt: BeforeInstallPromptEvent | null = null;
  private installable = false;
  private installed = false;
  
  constructor() {
    this.setupEventListeners();
    this.checkInstallStatus();
  }
  
  private setupEventListeners() {
    // Listen for beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
      console.log('[PWA] Before install prompt event fired');
      e.preventDefault();
      this.deferredPrompt = e as BeforeInstallPromptEvent;
      this.installable = true;
      this.dispatchInstallableEvent();
    });
    
    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
      console.log('[PWA] App installed successfully');
      this.installed = true;
      this.installable = false;
      this.deferredPrompt = null;
      this.dispatchInstalledEvent();
    });
  }
  
  private checkInstallStatus() {
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as any).standalone === true) {
      console.log('[PWA] App is running in standalone mode');
      this.installed = true;
    }
  }
  
  private dispatchInstallableEvent() {
    window.dispatchEvent(new CustomEvent('pwa-installable', { 
      detail: { installable: this.installable } 
    }));
  }
  
  private dispatchInstalledEvent() {
    window.dispatchEvent(new CustomEvent('pwa-installed', { 
      detail: { installed: this.installed } 
    }));
  }
  
  public async showInstallPrompt(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
    if (!this.deferredPrompt) {
      console.log('[PWA] Install prompt not available');
      return 'unavailable';
    }
    
    try {
      console.log('[PWA] Showing install prompt');
      await this.deferredPrompt.prompt();
      const choiceResult = await this.deferredPrompt.userChoice;
      
      console.log('[PWA] Install prompt result:', choiceResult.outcome);
      
      if (choiceResult.outcome === 'accepted') {
        this.installable = false;
        this.deferredPrompt = null;
      }
      
      return choiceResult.outcome;
    } catch (error) {
      console.error('[PWA] Error showing install prompt:', error);
      return 'unavailable';
    }
  }
  
  public isInstallable(): boolean {
    return this.installable;
  }
  
  public isInstalled(): boolean {
    return this.installed;
  }
}

// Network status detection
export class NetworkStatus {
  private online = navigator.onLine;
  private callbacks: Array<(online: boolean) => void> = [];
  
  constructor() {
    this.setupEventListeners();
  }
  
  private setupEventListeners() {
    window.addEventListener('online', () => {
      console.log('[PWA] Network connection restored');
      this.online = true;
      this.notifyCallbacks();
    });
    
    window.addEventListener('offline', () => {
      console.log('[PWA] Network connection lost');
      this.online = false;
      this.notifyCallbacks();
    });
  }
  
  private notifyCallbacks() {
    this.callbacks.forEach(callback => callback(this.online));
  }
  
  public isOnline(): boolean {
    return this.online;
  }
  
  public onChange(callback: (online: boolean) => void): () => void {
    this.callbacks.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.callbacks.indexOf(callback);
      if (index > -1) {
        this.callbacks.splice(index, 1);
      }
    };
  }
}

// Cache management utilities
export class CacheManager {
  private static readonly CACHE_NAMES = {
    static: 'taskflow-v1',
    api: 'taskflow-api-v1',
    offline: 'taskflow-offline-v1'
  };
  
  public static async clearAllCaches(): Promise<void> {
    if ('caches' in window) {
      try {
        console.log('[PWA] Clearing all caches...');
        const cacheNames = await caches.keys();
        await Promise.all(
          cacheNames.map(cacheName => caches.delete(cacheName))
        );
        console.log('[PWA] All caches cleared successfully');
      } catch (error) {
        console.error('[PWA] Error clearing caches:', error);
      }
    }
  }
  
  public static async getCacheStatus(): Promise<{
    static: number;
    api: number;
    offline: number;
    total: number;
  }> {
    if (!('caches' in window)) {
      return { static: 0, api: 0, offline: 0, total: 0 };
    }
    
    try {
      const status = { static: 0, api: 0, offline: 0, total: 0 };
      
      for (const [type, cacheName] of Object.entries(this.CACHE_NAMES)) {
        const cache = await caches.open(cacheName);
        const keys = await cache.keys();
        status[type as keyof typeof status] = keys.length;
        status.total += keys.length;
      }
      
      return status;
    } catch (error) {
      console.error('[PWA] Error getting cache status:', error);
      return { static: 0, api: 0, offline: 0, total: 0 };
    }
  }
  
  public static async preloadCriticalResources(): Promise<void> {
    if (!('caches' in window)) return;
    
    try {
      console.log('[PWA] Preloading critical resources...');
      const cache = await caches.open(this.CACHE_NAMES.static);
      
      const criticalResources = [
        '/api/get_surebets',
        '/api/get_notifications',
        '/api/bookmakers',
        '/api/markets'
      ];
      
      await Promise.allSettled(
        criticalResources.map(async (url) => {
          try {
            const response = await fetch(url);
            if (response.ok) {
              await cache.put(url, response);
              console.log('[PWA] Preloaded:', url);
            }
          } catch (error) {
            console.warn('[PWA] Failed to preload:', url, error);
          }
        })
      );
      
      console.log('[PWA] Critical resources preloading completed');
    } catch (error) {
      console.error('[PWA] Error preloading resources:', error);
    }
  }
}

// Background sync for offline actions
export class BackgroundSync {
  private static readonly SYNC_TAGS = {
    notifications: 'background-sync-notifications',
    surebets: 'background-sync-surebets'
  };
  
  public static async requestSync(tag: keyof typeof BackgroundSync.SYNC_TAGS): Promise<boolean> {
    if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
      try {
        const registration = await navigator.serviceWorker.ready;
        await registration.sync.register(this.SYNC_TAGS[tag]);
        console.log('[PWA] Background sync requested:', tag);
        return true;
      } catch (error) {
        console.error('[PWA] Background sync request failed:', error);
        return false;
      }
    }
    
    console.warn('[PWA] Background sync not supported');
    return false;
  }
}

// Initialize PWA features
export function initializePWA(): {
  installPrompt: PWAInstallPrompt;
  networkStatus: NetworkStatus;
} {
  console.log('[PWA] Initializing PWA features...');
  
  // Register service worker
  registerServiceWorker();
  
  // Initialize install prompt
  const installPrompt = new PWAInstallPrompt();
  
  // Initialize network status
  const networkStatus = new NetworkStatus();
  
  // Preload critical resources when online
  if (networkStatus.isOnline()) {
    CacheManager.preloadCriticalResources();
  }
  
  console.log('[PWA] PWA initialization complete');
  
  return {
    installPrompt,
    networkStatus
  };
}