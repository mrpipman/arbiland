import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { toast } from '@/hooks/use-toast';

export interface NotificationHook {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  subscribe: (types: string[]) => void;
  requestPermission: () => Promise<boolean>;
  preferences: NotificationPreferences | null;
  updatePreferences: (prefs: Partial<NotificationPreferences>) => void;
}

interface Notification {
  id: string;
  type: 'arbitrage' | 'valuebet' | 'system' | 'achievement' | 'warning';
  title: string;
  message: string;
  data?: any;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isRead: boolean;
  createdAt: Date;
}

interface NotificationPreferences {
  arbitrageAlerts: boolean;
  valueBetAlerts: boolean;
  systemNotifications: boolean;
  achievementNotifications: boolean;
  emailDigest: boolean;
  pushNotifications: boolean;
  minProfitThreshold: number;
  maxNotificationsPerHour: number;
}

export function useNotifications(): NotificationHook {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [preferences, setPreferences] = useState<NotificationPreferences | null>(null);
  const [ws, setWs] = useState<WebSocket | null>(null);

  // Fetch initial notifications and preferences
  useEffect(() => {
    if (user) {
      fetchNotifications();
      fetchPreferences();
      // EMERGENCY DISABLE WebSocket to prevent 400 errors
      // connectWebSocket();
    }
    
    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/notifications');
      if (response.ok) {
        const data = await response.json();
        setNotifications(data.map((n: any) => ({
          ...n,
          createdAt: new Date(n.createdAt)
        })));
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  const fetchPreferences = async () => {
    try {
      const response = await fetch('/api/notifications/preferences');
      if (response.ok) {
        const data = await response.json();
        setPreferences(data);
      }
    } catch (error) {
      console.error('Failed to fetch notification preferences:', error);
    }
  };

  const connectWebSocket = () => {
    // EMERGENCY DISABLE: WebSocket causing 400 errors - prevent for €500 recovery
    console.log('WebSocket connection disabled for emergency recovery');
    return;
    
    /*
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/notifications`;
    
    const websocket = new WebSocket(wsUrl);*/
    
    websocket.onopen = () => {
      console.log('Notification WebSocket connected');
    };
    
    websocket.onmessage = (event) => {
      const notification: Notification = JSON.parse(event.data);
      handleNewNotification(notification);
    };
    
    websocket.onclose = () => {
      console.log('Notification WebSocket disconnected');
      // Reconnect after 5 seconds
      setTimeout(connectWebSocket, 5000);
    };
    
    websocket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    setWs(websocket);
  };

  const handleNewNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
    
    // Show toast for high priority notifications
    if (notification.priority === 'high' || notification.priority === 'urgent') {
      toast({
        title: notification.title,
        description: notification.message,
        variant: notification.type === 'warning' ? 'destructive' : 'default',
      });
    }
    
    // Show browser notification if enabled
    if (preferences?.pushNotifications && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/favicon.ico',
        tag: notification.id,
      });
    }
    
    // Play sound for urgent notifications
    if (notification.priority === 'urgent') {
      playNotificationSound();
    }
  };

  const playNotificationSound = () => {
    const audio = new Audio('/notification-sound.mp3');
    audio.play().catch(() => {
      // Ignore autoplay restrictions
    });
  };

  const markAsRead = useCallback(async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'PUT' });
      setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, isRead: true } : n)
      );
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    try {
      await fetch('/api/notifications/read-all', { method: 'PUT' });
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
    }
  }, []);

  const deleteNotification = useCallback(async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}`, { method: 'DELETE' });
      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch (error) {
      console.error('Failed to delete notification:', error);
    }
  }, []);

  const subscribe = useCallback((types: string[]) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ action: 'subscribe', types }));
    }
  }, [ws]);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!('Notification' in window)) {
      return false;
    }
    
    if (Notification.permission === 'granted') {
      return true;
    }
    
    if (Notification.permission === 'denied') {
      return false;
    }
    
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }, []);

  const updatePreferences = useCallback(async (prefs: Partial<NotificationPreferences>) => {
    try {
      const response = await fetch('/api/notifications/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prefs),
      });
      
      if (response.ok) {
        const updated = await response.json();
        setPreferences(updated);
      }
    } catch (error) {
      console.error('Failed to update notification preferences:', error);
    }
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    subscribe,
    requestPermission,
    preferences,
    updatePreferences,
  };
}