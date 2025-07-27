import { useState, useEffect } from 'react';
import { Bell, X, Check, Settings, AlertTriangle, TrendingUp, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { pushNotificationClient } from '@/services/pushNotificationClient';
import { useToast } from '@/hooks/use-toast';

interface Notification {
  id: string;
  type: 'arbitrage' | 'portfolio' | 'market_alert' | 'system' | 'news';
  title: string;
  body: string;
  data?: any;
  isRead: boolean;
  createdAt: string;
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [pushStatus, setPushStatus] = useState({
    supported: false,
    permission: 'default' as NotificationPermission,
    subscribed: false
  });
  const [preferences, setPreferences] = useState({
    pushEnabled: true,
    arbitrageAlerts: true,
    portfolioUpdates: true,
    marketAlerts: true,
    systemNotifications: true,
    newsUpdates: false,
    minProfitThreshold: 1.0,
    maxAlertsPerHour: 10
  });
  const { toast } = useToast();

  useEffect(() => {
    initializePushNotifications();
    loadNotifications();
    loadPreferences();
  }, []);

  const initializePushNotifications = async () => {
    try {
      const initialized = await pushNotificationClient.initialize();
      if (initialized) {
        const status = await pushNotificationClient.getStatus();
        setPushStatus(status);
      }
    } catch (error) {
      console.error('Failed to initialize push notifications:', error);
    }
  };

  const loadNotifications = () => {
    // Mock notifications - replace with API call
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'arbitrage',
        title: '🚨 High-Profit Arbitrage Alert!',
        body: 'Football: Man City vs Arsenal - 8.5% profit margin',
        data: { profit: 8.5, sport: 'Football' },
        isRead: false,
        createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString()
      },
      {
        id: '2',
        type: 'portfolio',
        title: '📈 Portfolio Update',
        body: 'Your portfolio gained €250.00 today (+2.3%)',
        data: { amount: 250, percentage: 2.3 },
        isRead: false,
        createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString()
      },
      {
        id: '3',
        type: 'market_alert',
        title: '⚠️ Market Alert',
        body: 'Odds movement detected on Premier League matches',
        data: { market: 'Premier League' },
        isRead: true,
        createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString()
      },
      {
        id: '4',
        type: 'system',
        title: 'ℹ️ System Update',
        body: 'New bookmakers added: Betfair, Pinnacle Sports',
        data: { bookmakers: ['Betfair', 'Pinnacle Sports'] },
        isRead: true,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
      }
    ];
    
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.isRead).length);
  };

  const loadPreferences = () => {
    // Mock preferences - replace with API call
    // const prefs = localStorage.getItem('notificationPreferences');
    // if (prefs) setPreferences(JSON.parse(prefs));
  };

  const enablePushNotifications = async () => {
    try {
      const success = await pushNotificationClient.subscribe();
      if (success) {
        const status = await pushNotificationClient.getStatus();
        setPushStatus(status);
        setPreferences(prev => ({ ...prev, pushEnabled: true }));
        toast({
          title: 'Push Notifications Enabled',
          description: 'You will now receive real-time arbitrage alerts'
        });
      } else {
        toast({
          title: 'Push Notifications Failed',
          description: 'Unable to enable push notifications. Please check browser settings.',
          variant: 'destructive'
        });
      }
    } catch (error) {
      console.error('Failed to enable push notifications:', error);
      toast({
        title: 'Error',
        description: 'Failed to enable push notifications',
        variant: 'destructive'
      });
    }
  };

  const disablePushNotifications = async () => {
    try {
      const success = await pushNotificationClient.unsubscribe();
      if (success) {
        const status = await pushNotificationClient.getStatus();
        setPushStatus(status);
        setPreferences(prev => ({ ...prev, pushEnabled: false }));
        toast({
          title: 'Push Notifications Disabled',
          description: 'You will no longer receive push notifications'
        });
      }
    } catch (error) {
      console.error('Failed to disable push notifications:', error);
    }
  };

  const sendTestNotification = async () => {
    try {
      const success = await pushNotificationClient.sendTestNotification();
      if (success) {
        toast({
          title: 'Test Notification Sent',
          description: 'Check your device for the test notification'
        });
      } else {
        toast({
          title: 'Test Failed',
          description: 'Unable to send test notification',
          variant: 'destructive'
        });
      }
    } catch (error) {
      console.error('Failed to send test notification:', error);
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'arbitrage':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'portfolio':
        return <TrendingUp className="w-4 h-4 text-blue-500" />;
      case 'market_alert':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'system':
        return <Info className="w-4 h-4 text-gray-500" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now.getTime() - time.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return time.toLocaleDateString();
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 px-1 min-w-[1rem] h-5 text-xs"
              >
                {unreadCount > 99 ? '99+' : unreadCount}
              </Badge>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notifications
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={markAllAsRead}
                  disabled={unreadCount === 0}
                >
                  <Check className="w-4 h-4 mr-1" />
                  Mark all read
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setSettingsOpen(true)}
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          <div className="max-h-96 overflow-y-auto space-y-2">
            {notifications.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                <Bell className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p>No notifications yet</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <Card 
                  key={notification.id} 
                  className={`cursor-pointer transition-colors ${
                    !notification.isRead ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{notification.title}</p>
                        <p className="text-sm text-gray-600 mt-1">{notification.body}</p>
                        <p className="text-xs text-gray-400 mt-2">
                          {formatTime(notification.createdAt)}
                        </p>
                      </div>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Notification Settings</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Push Notifications */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Push Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="push-enabled">Enable Push Notifications</Label>
                  <Switch
                    id="push-enabled"
                    checked={pushStatus.subscribed && preferences.pushEnabled}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        enablePushNotifications();
                      } else {
                        disablePushNotifications();
                      }
                    }}
                  />
                </div>
                
                {pushStatus.permission === 'granted' && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={sendTestNotification}
                    className="w-full"
                  >
                    Send Test Notification
                  </Button>
                )}
                
                {pushStatus.permission === 'denied' && (
                  <p className="text-sm text-red-600">
                    Push notifications are blocked. Please enable them in your browser settings.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Notification Types */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Notification Types</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: 'arbitrageAlerts', label: 'Arbitrage Alerts', icon: TrendingUp },
                  { key: 'portfolioUpdates', label: 'Portfolio Updates', icon: TrendingUp },
                  { key: 'marketAlerts', label: 'Market Alerts', icon: AlertTriangle },
                  { key: 'systemNotifications', label: 'System Notifications', icon: Info },
                  { key: 'newsUpdates', label: 'News Updates', icon: Bell }
                ].map(({ key, label, icon: Icon }) => (
                  <div key={key} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-gray-500" />
                      <Label htmlFor={key}>{label}</Label>
                    </div>
                    <Switch
                      id={key}
                      checked={preferences[key as keyof typeof preferences] as boolean}
                      onCheckedChange={(checked) => {
                        setPreferences(prev => ({ ...prev, [key]: checked }));
                      }}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Alert Settings */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Alert Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Min Profit Threshold: {preferences.minProfitThreshold}%</Label>
                  <Slider
                    value={[preferences.minProfitThreshold]}
                    onValueChange={(value) => setPreferences(prev => ({ 
                      ...prev, 
                      minProfitThreshold: value[0] 
                    }))}
                    max={10}
                    min={0.1}
                    step={0.1}
                    className="mt-2"
                  />
                </div>
                
                <div>
                  <Label>Max Alerts per Hour: {preferences.maxAlertsPerHour}</Label>
                  <Slider
                    value={[preferences.maxAlertsPerHour]}
                    onValueChange={(value) => setPreferences(prev => ({ 
                      ...prev, 
                      maxAlertsPerHour: value[0] 
                    }))}
                    max={50}
                    min={1}
                    step={1}
                    className="mt-2"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}