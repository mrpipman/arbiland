import { useEffect } from 'react';
import { usePWA } from '@/hooks/use-pwa';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

interface MobileAppWrapperProps {
  children: React.ReactNode;
}

export default function MobileAppWrapper({ children }: MobileAppWrapperProps) {
  const { capabilities } = usePWA();

  useEffect(() => {
    if (capabilities.isNative) {
      initializeNativeApp();
    }
  }, [capabilities.isNative]);

  const initializeNativeApp = async () => {
    try {
      // Configure status bar for mobile
      if (Capacitor.isPluginAvailable('StatusBar')) {
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.setBackgroundColor({ color: '#3b82f6' });
        await StatusBar.setOverlaysWebView({ overlay: false });
      }

      // Hide splash screen after app is ready
      if (Capacitor.isPluginAvailable('SplashScreen')) {
        setTimeout(async () => {
          await SplashScreen.hide({
            fadeOutDuration: 500
          });
        }, 2000);
      }

    } catch (error) {
      console.error('Error initializing native app:', error);
    }
  };

  return (
    <div className={`mobile-app-wrapper ${capabilities.platform}`}>
      {children}
    </div>
  );
}