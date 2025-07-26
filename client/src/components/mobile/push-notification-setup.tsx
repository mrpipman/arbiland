import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Bell, Smartphone, CheckCircle, AlertCircle, Settings } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { useToast } from '@/hooks/use-toast';

export default function PushNotificationSetup() {
  const { toast } = useToast();
  const [isSupported, setIsSupported] = useState(false);
  const [permission, setPermission] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [token, setToken] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkPushSupport();
    checkCurrentPermission();
  }, []);

  const checkPushSupport = () => {
    if (Capacitor.isNativePlatform()) {
      setIsSupported(true);
    } else if ('serviceWorker' in navigator && 'PushManager' in window) {
      setIsSupported(true);
    } else {
      setIsSupported(false);
    }
  };

  const checkCurrentPermission = async () => {
    try {
      if (Capacitor.isNativePlatform()) {
        const result = await PushNotifications.checkPermissions();
        setPermission(result.receive === 'granted' ? 'granted' : 'denied');
        
        if (result.receive === 'granted') {
          setEnabled(true);
          // Get registration token
          PushNotifications.getDeliveredNotifications().then(() => {
            // Token should be available from previous registration
          });
        }
      } else {
        const permission = Notification.permission;
        setPermission(permission);
        setEnabled(permission === 'granted');
      }
    } catch (error) {
      console.error('Failed to check push permission:', error);
    }
  };

  const requestPermission = async () => {
    setLoading(true);
    try {
      if (Capacitor.isNativePlatform()) {
        // Native platform (iOS/Android)
        const result = await PushNotifications.requestPermissions();
        
        if (result.receive === 'granted') {
          await registerForPushNotifications();
          setPermission('granted');
          setEnabled(true);
          
          toast({
            title: "Push Notifications Enabled",
            description: "You'll now receive SureBet alerts on your device",
          });
        } else {
          setPermission('denied');
          toast({
            title: "Permission Denied",
            description: "Push notifications require permission to work",
            variant: "destructive",
          });
        }
      } else {
        // Web platform
        const permission = await Notification.requestPermission();
        setPermission(permission);
        
        if (permission === 'granted') {
          await registerServiceWorker();
          setEnabled(true);
          
          toast({
            title: "Push Notifications Enabled",
            description: "You'll receive SureBet alerts in your browser",
          });
        } else {
          toast({
            title: "Permission Denied", 
            description: "Push notifications require permission to work",
            variant: "destructive",
          });
        }
      }
    } catch (error) {
      console.error('Failed to setup push notifications:', error);
      toast({
        title: "Setup Failed",
        description: "Failed to enable push notifications",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const registerForPushNotifications = async () => {
    try {
      // Add listeners for native push notifications
      await PushNotifications.addListener('registration', (token) => {
        console.log('[Push] Registration token:', token.value);
        setToken(token.value);
        sendTokenToServer(token.value);
      });

      await PushNotifications.addListener('registrationError', (error) => {
        console.error('[Push] Registration error:', error);
      });

      await PushNotifications.addListener('pushNotificationReceived', (notification) => {
        console.log('[Push] Notification received:', notification);
        toast({
          title: notification.title || 'New Notification',
          description: notification.body || 'You have a new notification',
        });
      });

      await PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
        console.log('[Push] Notification action performed:', notification);
        const data = notification.notification.data;
        
        if (data?.url) {
          window.location.href = data.url;
        } else if (data?.surebet_id) {
          window.location.href = `/scanner?surebet=${data.surebet_id}`;
        }
      });

      // Register with the native platform
      await PushNotifications.register();
      
    } catch (error) {
      console.error('Failed to register for push notifications:', error);
      throw error;
    }
  };

  const registerServiceWorker = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log('[SW] Service worker registered:', registration);

        if ('PushManager' in window) {
          const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(import.meta.env.VITE_VAPID_PUBLIC_KEY || '')
          });

          console.log('[Push] Web push subscription:', subscription);
          setToken(JSON.stringify(subscription));
          await sendSubscriptionToServer(subscription);
        }
      }
    } catch (error) {
      console.error('Failed to register service worker:', error);
      throw error;
    }
  };

  const sendTokenToServer = async (token: string) => {
    try {
      const response = await fetch('/api/push-tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          platform: Capacitor.getPlatform(),
          deviceId: await getDeviceId(),
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save push token');
      }

      console.log('[Push] Token saved to server');
    } catch (error) {
      console.error('Failed to send token to server:', error);
    }
  };

  const sendSubscriptionToServer = async (subscription: PushSubscription) => {
    try {
      const response = await fetch('/api/push-subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subscription,
          platform: 'web',
          userAgent: navigator.userAgent,
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save push subscription');
      }

      console.log('[Push] Subscription saved to server');
    } catch (error) {
      console.error('Failed to send subscription to server:', error);
    }
  };

  const getDeviceId = async () => {
    try {
      if (Capacitor.isNativePlatform()) {
        // For native platforms, generate a device ID without importing Device
        let deviceId = localStorage.getItem('betflow_device_id');
        if (!deviceId) {
          deviceId = 'native_' + Math.random().toString(36).substr(2, 9);
          localStorage.setItem('betflow_device_id', deviceId);
        }
        return deviceId;
      } else {
        // Generate a web-based device ID
        let deviceId = localStorage.getItem('betflow_device_id');
        if (!deviceId) {
          deviceId = 'web_' + Math.random().toString(36).substr(2, 9);
          localStorage.setItem('betflow_device_id', deviceId);
        }
        return deviceId;
      }
    } catch (error) {
      console.error('Failed to get device ID:', error);
      return 'unknown_device';
    }
  };

  const testNotification = async () => {
    if (!enabled) {
      toast({
        title: "Not Enabled",
        description: "Please enable push notifications first",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch('/api/push-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          platform: Capacitor.getPlatform(),
        })
      });

      if (response.ok) {
        toast({
          title: "Test Sent",
          description: "Check for the test notification",
        });
      } else {
        throw new Error('Test failed');
      }
    } catch (error) {
      toast({
        title: "Test Failed",
        description: "Could not send test notification",
        variant: "destructive",
      });
    }
  };

  const disableNotifications = async () => {
    try {
      if (Capacitor.isNativePlatform()) {
        await PushNotifications.removeAllListeners();
      }
      
      setEnabled(false);
      setToken(null);
      
      toast({
        title: "Notifications Disabled",
        description: "Push notifications have been turned off",
      });
    } catch (error) {
      console.error('Failed to disable notifications:', error);
    }
  };

  const urlBase64ToUint8Array = (base64String: string) => {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  };

  if (!isSupported) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-500" />
            Push Notifications Not Supported
          </CardTitle>
          <CardDescription>
            Your device or browser doesn't support push notifications
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Push Notifications
          <Badge variant={enabled ? "default" : "secondary"}>
            {enabled ? "Enabled" : "Disabled"}
          </Badge>
        </CardTitle>
        <CardDescription>
          Get instant alerts for new SureBet opportunities directly on your device
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {permission === 'granted' ? (
              <CheckCircle className="h-5 w-5 text-green-500" />
            ) : (
              <AlertCircle className="h-5 w-5 text-orange-500" />
            )}
            <div>
              <div className="font-medium">Permission Status</div>
              <div className="text-sm text-muted-foreground capitalize">
                {permission === 'granted' ? 'Granted' : permission === 'denied' ? 'Denied' : 'Not requested'}
              </div>
            </div>
          </div>
          
          {permission !== 'granted' && (
            <Button 
              onClick={requestPermission} 
              disabled={loading || permission === 'denied'}
            >
              {loading ? 'Setting up...' : 'Enable Notifications'}
            </Button>
          )}
        </div>

        {enabled && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="font-medium">Active on {Capacitor.getPlatform()}</div>
                  <div className="text-sm text-muted-foreground">
                    {token ? 'Device registered' : 'Registration pending...'}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={testNotification}>
                  Test
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={disableNotifications}
                >
                  Disable
                </Button>
              </div>
            </div>

            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm">
              <div className="flex items-center gap-2 mb-1">
                <Settings className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-blue-900 dark:text-blue-100">
                  Notification Settings
                </span>
              </div>
              <p className="text-blue-700 dark:text-blue-300">
                Configure what types of alerts you receive in the Notification Settings page.
                You can set profit thresholds, quiet hours, and channel preferences.
              </p>
            </div>
          </div>
        )}

        {permission === 'denied' && (
          <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-sm">
            <p className="text-orange-700 dark:text-orange-300">
              Push notifications are blocked. To enable them, please:
            </p>
            <ul className="mt-1 text-orange-700 dark:text-orange-300 text-xs list-disc list-inside">
              <li>Go to your browser/device settings</li>
              <li>Find BetFlow in the notifications section</li>
              <li>Enable notifications and refresh this page</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}