import { useState, useEffect } from 'react';
import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { PushNotifications } from '@capacitor/push-notifications';
import { Capacitor } from '@capacitor/core';

interface PWACapabilities {
  isNative: boolean;
  platform: string;
  canInstall: boolean;
  isInstalled: boolean;
  supportsNotifications: boolean;
}

export function usePWA() {
  const [capabilities, setCapabilities] = useState<PWACapabilities>({
    isNative: false,
    platform: 'web',
    canInstall: false,
    isInstalled: false,
    supportsNotifications: false,
  });

  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const isNative = Capacitor.isNativePlatform();
    const platform = Capacitor.getPlatform();
    
    setCapabilities(prev => ({
      ...prev,
      isNative,
      platform,
      supportsNotifications: isNative || 'Notification' in window,
    }));

    if (isNative) {
      initializeNativeFeatures();
    } else {
      initializePWAFeatures();
    }
  }, []);

  const initializeNativeFeatures = async () => {
    try {
      // Configure status bar
      if (Capacitor.isPluginAvailable('StatusBar')) {
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.setBackgroundColor({ color: '#3b82f6' });
      }

      // Hide splash screen after initialization
      if (Capacitor.isPluginAvailable('SplashScreen')) {
        setTimeout(() => {
          SplashScreen.hide();
        }, 2000);
      }

      // Initialize push notifications
      if (Capacitor.isPluginAvailable('PushNotifications')) {
        await initializePushNotifications();
      }

      // Handle app state changes
      App.addListener('appStateChange', ({ isActive }) => {
        console.log('App state changed. Is active?', isActive);
      });

      App.addListener('appUrlOpen', (event) => {
        console.log('App opened with URL:', event.url);
      });

    } catch (error) {
      console.error('Error initializing native features:', error);
    }
  };

  const initializePWAFeatures = () => {
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setCapabilities(prev => ({ ...prev, isInstalled: true }));
    }

    // Listen for beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCapabilities(prev => ({ ...prev, canInstall: true }));
    });

    // Listen for app installation
    window.addEventListener('appinstalled', () => {
      setCapabilities(prev => ({ ...prev, isInstalled: true, canInstall: false }));
      setDeferredPrompt(null);
    });
  };

  const initializePushNotifications = async () => {
    try {
      // Request permissions
      const result = await PushNotifications.requestPermissions();
      
      if (result.receive === 'granted') {
        // Register for push notifications
        await PushNotifications.register();

        // Listen for registration token
        PushNotifications.addListener('registration', (token) => {
          console.log('Push registration success, token: ' + token.value);
          // Send token to your server for push notifications
        });

        // Listen for registration errors
        PushNotifications.addListener('registrationError', (error) => {
          console.error('Error on registration: ' + JSON.stringify(error));
        });

        // Listen for push notifications
        PushNotifications.addListener('pushNotificationReceived', (notification) => {
          console.log('Push notification received: ', notification);
        });

        // Listen for notification actions
        PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
          console.log('Push notification action performed', notification.actionId, notification.inputValue);
        });
      }
    } catch (error) {
      console.error('Error setting up push notifications:', error);
    }
  };

  const installApp = async (): Promise<boolean> => {
    if (!deferredPrompt) return false;

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        setCapabilities(prev => ({ ...prev, isInstalled: true, canInstall: false }));
        setDeferredPrompt(null);
        return true;
      }
    } catch (error) {
      console.error('Error installing app:', error);
    }
    
    return false;
  };

  const requestNotificationPermission = async (): Promise<boolean> => {
    if (capabilities.isNative) {
      try {
        const result = await PushNotifications.requestPermissions();
        return result.receive === 'granted';
      } catch (error) {
        console.error('Error requesting notification permission:', error);
        return false;
      }
    } else {
      if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
      }
    }
    return false;
  };

  const exitApp = () => {
    if (capabilities.isNative) {
      App.exitApp();
    }
  };

  return {
    capabilities,
    installApp,
    requestNotificationPermission,
    exitApp,
  };
}