import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { createAnimatedSureBetToast } from '@/components/notifications/animated-toast-notification';

export interface RealTimeNotification {
  id: string;
  type: 'new_surebet' | 'odds_change' | 'bet_expiry';
  title: string;
  message: string;
  data: any;
  timestamp: string;
  userId?: number;
}

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      // Disconnect if user logs out
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
        setIsConnected(false);
      }
      return;
    }

    // EMERGENCY DISABLE: Socket.io causing 400 errors - prevent for €500 recovery
    console.log('Socket connections disabled for emergency recovery');
    return;
    
    /*
    // Initialize socket connection
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const socketUrl = `${protocol}//${window.location.host}`;
    
    const socket = io(socketUrl, {
      path: '/socket.io',
      transports: ['websocket', 'polling'],
      autoConnect: true
    });
    */

    socketRef.current = socket;

    // Connection event handlers
    socket.on('connect', () => {
      console.log('[socket.io] Connected to server');
      setIsConnected(true);
      
      // Join user-specific room for notifications
      socket.emit('join-user-room', user.id);
    });

    socket.on('disconnect', () => {
      console.log('[socket.io] Disconnected from server');
      setIsConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('[socket.io] Connection error:', error);
      setIsConnected(false);
    });

    // Listen for new SureBet notifications
    socket.on('newSureBet', (notification: RealTimeNotification) => {
      console.log('[socket.io] Received new SureBet notification:', notification);
      
      // Update unread count
      setUnreadCount(prev => prev + 1);
      
      // Show animated toast notification
      createAnimatedSureBetToast(notification);
    });

    // Cleanup on unmount
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [user, toast]);

  // Load initial unread count
  useEffect(() => {
    if (user) {
      fetch('/api/notifications/count')
        .then(res => res.json())
        .then(data => {
          if (data.unreadCount !== undefined) {
            setUnreadCount(data.unreadCount);
          }
        })
        .catch(error => {
          console.error('Error loading notification count:', error);
        });
    }
  }, [user]);

  const markNotificationAsRead = async (notificationId: string) => {
    try {
      const response = await fetch(`/api/notifications/${notificationId}/read`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const clearAllNotifications = () => {
    setUnreadCount(0);
  };

  const simulateNotification = async () => {
    try {
      const response = await fetch('/api/notifications/simulate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to simulate notification');
      }

      const result = await response.json();
      console.log('Notification simulation result:', result);
    } catch (error) {
      console.error('Error simulating notification:', error);
      toast({
        title: "Error",
        description: "Failed to simulate notification",
        variant: "destructive"
      });
    }
  };

  return {
    socket: socketRef.current,
    isConnected,
    unreadCount,
    markNotificationAsRead,
    clearAllNotifications,
    simulateNotification
  };
}