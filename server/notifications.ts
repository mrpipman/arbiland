import type { Express } from 'express';
import { storage } from './storage';
import type { SureBetWithDetails, NotificationInsert } from '@shared/schema';
import { blockchainRewardService } from './blockchain-rewards';

// Interface for real-time notification
export interface RealTimeNotification {
  id: string;
  type: 'new_surebet' | 'odds_change' | 'bet_expiry';
  title: string;
  message: string;
  data: any;
  timestamp: string;
  userId?: number;
}

// Configuration for SureBet notifications
interface SureBetNotificationConfig {
  minProfitThreshold: number; // Minimum profit percentage to trigger notification
  enabled: boolean;
}

// Default notification settings
const DEFAULT_CONFIG: SureBetNotificationConfig = {
  minProfitThreshold: 2.0, // 2% minimum profit
  enabled: true
};

// Store user notification preferences (in production, this would be in database)
const userNotificationPreferences = new Map<number, SureBetNotificationConfig>();

/**
 * Get notification preferences for a user
 */
export function getUserNotificationPreferences(userId: number): SureBetNotificationConfig {
  return userNotificationPreferences.get(userId) || DEFAULT_CONFIG;
}

/**
 * Update notification preferences for a user
 */
export function setUserNotificationPreferences(userId: number, config: Partial<SureBetNotificationConfig>) {
  const current = getUserNotificationPreferences(userId);
  const updated = { ...current, ...config };
  userNotificationPreferences.set(userId, updated);
}

/**
 * Check if SureBet meets notification criteria
 */
function shouldNotifyForSureBet(sureBet: SureBetWithDetails, userConfig: SureBetNotificationConfig): boolean {
  if (!userConfig.enabled) return false;
  
  const profitMargin = parseFloat(sureBet.profitMargin);
  return profitMargin >= userConfig.minProfitThreshold;
}

/**
 * Create notification data from SureBet
 */
function createSureBetNotification(sureBet: SureBetWithDetails): RealTimeNotification {
  return {
    id: `surebet-${sureBet.id}-${Date.now()}`,
    type: 'new_surebet',
    title: 'New SureBet Opportunity!',
    message: `${sureBet.market.eventName} - ${sureBet.profitMargin}% profit`,
    data: {
      sureBetId: sureBet.id,
      eventName: sureBet.market.eventName,
      sport: sureBet.market.sport,
      league: sureBet.market.league,
      profitMargin: sureBet.profitMargin,
      expiresAt: sureBet.expiresAt,
      legs: sureBet.legs.map(leg => ({
        bookmaker: leg.odd.bookmaker.name,
        selection: leg.odd.selection,
        odds: leg.odd.odds
      }))
    },
    timestamp: new Date().toISOString()
  };
}

/**
 * Emit SureBet notification to relevant users
 */
export async function emitSureBetNotification(app: Express, sureBet: SureBetWithDetails) {
  const io = app.get('io');
  if (!io) {
    console.warn('[notifications] Socket.io not available, skipping notification');
    return;
  }

  try {
    // Get all users (in production, this would be a database query)
    const users = storage.getAllUsers ? await storage.getAllUsers() : [];
    
    for (const user of users) {
      const userConfig = getUserNotificationPreferences(user.id);
      
      if (shouldNotifyForSureBet(sureBet, userConfig)) {
        const notification = createSureBetNotification(sureBet);
        notification.userId = user.id;
        
        // Emit to user-specific room
        io.to(`user-${user.id}`).emit('newSureBet', notification);
        
        // Store notification in database for persistence
        try {
          const notificationData: NotificationInsert = {
            userId: user.id,
            type: 'new_surebet',
            title: notification.title,
            message: notification.message,
            data: JSON.stringify(notification.data),
            isRead: false
          };
          
          if (storage.createNotification) {
            await storage.createNotification(notificationData);
          }
        } catch (dbError) {
          console.error('[notifications] Failed to store notification in database:', dbError);
        }
        
        const mode = process.env.NODE_ENV === 'development' 
          ? (process.argv.includes('--burst') ? 'BURST-TEST' : 'DEV-SIM')
          : 'PRODUCTION';
        
        console.log(`[notifications] [${mode}] Sent SureBet notification to user ${user.id}: ${sureBet.market.eventName}`);
      }
    }
  } catch (error) {
    console.error('[notifications] Error emitting SureBet notification:', error);
  }
}

/**
 * Simulate new SureBet detection and notification
 */
export async function simulateNewSureBet(app: Express) {
  try {
    // Get existing SureBets
    const sureBets = await storage.getSureBets();
    if (sureBets.length === 0) {
      console.log('[notifications] No SureBets available for simulation');
      return;
    }

    // Use the first SureBet for simulation
    const sureBet = sureBets[0];
    
    // Modify profit margin to ensure notification triggers
    const modifiedSureBet = {
      ...sureBet,
      profitMargin: '3.25', // Ensure it's above threshold
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString() // 1 hour from now
    };

    const mode = process.env.NODE_ENV === 'development' 
      ? (process.argv.includes('--burst') ? 'BURST-TEST' : 'DEV-SIM')
      : 'PRODUCTION';
    
    console.log(`[notifications] [${mode}] Simulating new SureBet: ${modifiedSureBet.market.eventName} (${modifiedSureBet.profitMargin}%)`);
    
    await emitSureBetNotification(app, modifiedSureBet);
    
  } catch (error) {
    console.error('[notifications] Error in SureBet simulation:', error);
  }
}

/**
 * Setup notification endpoints
 */
export function setupNotificationRoutes(app: Express) {
  // Get user notification preferences
  app.get('/api/notifications/preferences', async (req, res) => {
    try {
      const user = req.session?.user;
      if (!user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const preferences = getUserNotificationPreferences(user.id);
      res.json(preferences);
    } catch (error) {
      console.error('Error getting notification preferences:', error);
      res.status(500).json({ error: 'Failed to get preferences' });
    }
  });

  // Update user notification preferences
  app.post('/api/notifications/preferences', async (req, res) => {
    try {
      const user = req.session?.user;
      if (!user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const { minProfitThreshold, enabled } = req.body;
      
      const updates: Partial<SureBetNotificationConfig> = {};
      if (typeof minProfitThreshold === 'number') updates.minProfitThreshold = minProfitThreshold;
      if (typeof enabled === 'boolean') updates.enabled = enabled;

      setUserNotificationPreferences(user.id, updates);
      const updatedPreferences = getUserNotificationPreferences(user.id);
      
      res.json({ 
        success: true, 
        preferences: updatedPreferences 
      });
    } catch (error) {
      console.error('Error updating notification preferences:', error);
      res.status(500).json({ error: 'Failed to update preferences' });
    }
  });

  // Simulate new SureBet notification (for testing)
  app.post('/api/notifications/simulate', async (req, res) => {
    try {
      const user = req.session?.user;
      if (!user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      await simulateNewSureBet(app);
      res.json({ success: true, message: 'Notification simulation triggered' });
    } catch (error) {
      console.error('Error simulating notification:', error);
      res.status(500).json({ error: 'Failed to simulate notification' });
    }
  });

  // Get user's unread notification count
  app.get('/api/notifications/count', async (req, res) => {
    try {
      const user = req.session?.user;
      if (!user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      // Get unread notification count (mock implementation)
      const unreadCount = storage.getUnreadNotificationCount 
        ? await storage.getUnreadNotificationCount(user.id)
        : Math.floor(Math.random() * 5); // Random count for demo

      res.json({ unreadCount });
    } catch (error) {
      console.error('Error getting notification count:', error);
      res.status(500).json({ error: 'Failed to get notification count' });
    }
  });

  // Mark notification as read
  app.post('/api/notifications/:id/read', async (req, res) => {
    try {
      const user = req.session?.user;
      if (!user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const notificationId = parseInt(req.params.id);
      
      if (storage.markNotificationAsRead) {
        await storage.markNotificationAsRead(notificationId, user.id);
      }

      res.json({ success: true });
    } catch (error) {
      console.error('Error marking notification as read:', error);
      res.status(500).json({ error: 'Failed to mark notification as read' });
    }
  });
}