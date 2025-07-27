import express from 'express';
import { isAuthenticated } from '../replitAuth.js';
// WebSocket temporarily disabled for debug
// import { getNotificationWebSocket } from '../websocket/notificationServer.js';

const router = express.Router();

// Get user notifications
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const userId = (req as any).user.claims.sub;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = (page - 1) * limit;

    // Mock notifications for now - in production, these would come from the database
    const mockNotifications = [
      {
        id: '1',
        userId,
        type: 'arbitrage',
        title: '🎯 New Arbitrage Opportunity',
        message: '2.5% profit on Real Madrid vs Barcelona',
        data: {
          bookmaker1: 'Bet365',
          bookmaker2: 'Pinnacle',
          sport: 'Football',
          event: 'Real Madrid vs Barcelona',
          profit: 2.5,
          stakes: { bookmaker1: 100, bookmaker2: 150 }
        },
        priority: 'high',
        isRead: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
      },
      {
        id: '2',
        userId,
        type: 'valuebet',
        title: '💰 Value Bet Found',
        message: '8.2% EV on Liverpool vs Arsenal',
        data: {
          bookmaker: 'William Hill',
          sport: 'Football',
          event: 'Liverpool vs Arsenal',
          expectedValue: 8.2,
          odds: 2.45,
          stake: 50
        },
        priority: 'medium',
        isRead: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      },
      {
        id: '3',
        userId,
        type: 'achievement',
        title: '🏆 Achievement Unlocked!',
        message: 'First Arbitrage Completed',
        data: {
          title: 'First Steps',
          description: 'Complete your first arbitrage bet',
          badge: 'first-arbitrage',
          reward: '50 ARB tokens'
        },
        priority: 'medium',
        isRead: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      },
      {
        id: '4',
        userId,
        type: 'system',
        title: '📢 System Update',
        message: 'New bookmakers added to the platform',
        data: {
          message: 'We have added 15 new bookmakers to expand your opportunities',
          action: 'View Bookmakers',
          url: '/bookmakers'
        },
        priority: 'low',
        isRead: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      }
    ];

    // Filter and paginate
    const notifications = mockNotifications.slice(offset, offset + limit);
    
    res.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ message: 'Failed to fetch notifications' });
  }
});

// Mark notification as read
router.put('/:id/read', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.claims.sub;

    // In production, update the database
    console.log(`Marking notification ${id} as read for user ${userId}`);
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({ message: 'Failed to mark notification as read' });
  }
});

// Mark all notifications as read
router.put('/read-all', isAuthenticated, async (req, res) => {
  try {
    const userId = (req as any).user.claims.sub;

    // In production, update all unread notifications in the database
    console.log(`Marking all notifications as read for user ${userId}`);
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
    res.status(500).json({ message: 'Failed to mark all notifications as read' });
  }
});

// Delete notification
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.claims.sub;

    // In production, delete from database
    console.log(`Deleting notification ${id} for user ${userId}`);
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({ message: 'Failed to delete notification' });
  }
});

// Get notification preferences
router.get('/preferences', isAuthenticated, async (req, res) => {
  try {
    const userId = (req as any).user.claims.sub;

    // Mock preferences - in production, fetch from database
    const preferences = {
      userId,
      arbitrageAlerts: true,
      valueBetAlerts: true,
      systemNotifications: true,
      achievementNotifications: true,
      emailDigest: false,
      pushNotifications: true,
      minProfitThreshold: 1.0,
      maxNotificationsPerHour: 10
    };
    
    res.json(preferences);
  } catch (error) {
    console.error('Error fetching notification preferences:', error);
    res.status(500).json({ message: 'Failed to fetch preferences' });
  }
});

// Update notification preferences
router.put('/preferences', isAuthenticated, async (req, res) => {
  try {
    const userId = (req as any).user.claims.sub;
    const updates = req.body;

    // In production, update database
    console.log(`Updating notification preferences for user ${userId}:`, updates);
    
    // Return updated preferences
    const updatedPreferences = {
      userId,
      arbitrageAlerts: updates.arbitrageAlerts ?? true,
      valueBetAlerts: updates.valueBetAlerts ?? true,
      systemNotifications: updates.systemNotifications ?? true,
      achievementNotifications: updates.achievementNotifications ?? true,
      emailDigest: updates.emailDigest ?? false,
      pushNotifications: updates.pushNotifications ?? true,
      minProfitThreshold: updates.minProfitThreshold ?? 1.0,
      maxNotificationsPerHour: updates.maxNotificationsPerHour ?? 10
    };
    
    res.json(updatedPreferences);
  } catch (error) {
    console.error('Error updating notification preferences:', error);
    res.status(500).json({ message: 'Failed to update preferences' });
  }
});

// Test endpoint to send a sample notification
router.post('/test', isAuthenticated, async (req, res) => {
  try {
    const userId = (req as any).user.claims.sub;
    const { type = 'system' } = req.body;

    // WebSocket temporarily disabled
    // const notificationWS = getNotificationWebSocket();
    // WebSocket check disabled
    // if (!notificationWS) {
    //   return res.status(500).json({ message: 'WebSocket server not available' });
    // }

    // Send test notification based on type
    switch (type) {
      case 'arbitrage':
        console.log('Would send arbitrage alert for user:', userId, {
          bookmaker1: 'Bet365',
          bookmaker2: 'Pinnacle',
          sport: 'Football',
          event: 'Test Match',
          profit: 3.2,
          profitPercentage: 3.2,
          stakes: { bookmaker1: 100, bookmaker2: 120 },
          odds: { bookmaker1: 2.10, bookmaker2: 1.95 }
        });
        break;

      case 'valuebet':
        console.log('Would send value bet alert for user:', userId, {
          bookmaker: 'William Hill',
          sport: 'Tennis',
          event: 'Test Tournament',
          expectedValue: 5.8,
          odds: 2.25,
          stake: 75
        });
        break;

      case 'achievement':
        console.log('Would send achievement notification for user:', userId, {
          title: 'Test Achievement',
          description: 'This is a test achievement notification',
          badge: 'test-badge',
          reward: '25 ARB tokens'
        });
        break;

      default:
        console.log('Would send system notification for user:', userId,
          'This is a test system notification!',
          'medium',
          [userId]
        );
        break;
    }

    res.json({ success: true, message: `Test ${type} notification sent` });
  } catch (error) {
    console.error('Error sending test notification:', error);
    res.status(500).json({ message: 'Failed to send test notification' });
  }
});

export default router;