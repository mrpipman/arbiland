import { Router } from 'express';
import { pushNotificationService } from '../services/pushNotificationService';
import { isAuthenticated } from '../replitAuth';
import { z } from 'zod';

const router = Router();

// Get VAPID public key for client configuration
router.get('/vapid-public-key', (req, res) => {
  res.json({
    publicKey: pushNotificationService.getVapidPublicKey()
  });
});

// Subscribe to push notifications
router.post('/subscribe', isAuthenticated, async (req: any, res) => {
  try {
    const subscriptionSchema = z.object({
      endpoint: z.string().url(),
      keys: z.object({
        p256dh: z.string(),
        auth: z.string()
      })
    });

    const subscription = subscriptionSchema.parse(req.body);
    const userId = req.user.claims.sub;

    await pushNotificationService.subscribeUser(userId, subscription);
    
    res.json({ 
      success: true, 
      message: 'Successfully subscribed to push notifications' 
    });
  } catch (error) {
    console.error('Push subscription error:', error);
    res.status(400).json({ 
      success: false, 
      message: 'Failed to subscribe to push notifications' 
    });
  }
});

// Unsubscribe from push notifications
router.post('/unsubscribe', isAuthenticated, async (req: any, res) => {
  try {
    const { endpoint } = z.object({
      endpoint: z.string().url()
    }).parse(req.body);

    const userId = req.user.claims.sub;
    await pushNotificationService.unsubscribeUser(userId, endpoint);
    
    res.json({ 
      success: true, 
      message: 'Successfully unsubscribed from push notifications' 
    });
  } catch (error) {
    console.error('Push unsubscription error:', error);
    res.status(400).json({ 
      success: false, 
      message: 'Failed to unsubscribe from push notifications' 
    });
  }
});

// Test push notification (for development)
router.post('/test', isAuthenticated, async (req: any, res) => {
  try {
    const userId = req.user.claims.sub;
    
    await pushNotificationService.sendArbitrageAlert(userId, {
      sport: 'Football',
      event: 'Man City vs Arsenal',
      profit: 8.5,
      bookmakers: ['Bet365', 'Pinnacle'],
      expiresIn: 300
    });
    
    res.json({ 
      success: true, 
      message: 'Test notification sent' 
    });
  } catch (error) {
    console.error('Test notification error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send test notification' 
    });
  }
});

// Send custom notification (admin only)
router.post('/send-custom', isAuthenticated, async (req: any, res) => {
  try {
    const { type, title, message, targetUserId, priority = 'medium' } = req.body;
    const userId = targetUserId || req.user.claims.sub;

    await pushNotificationService.sendSystemNotification(userId, {
      type: type || 'general',
      title,
      message,
      priority
    });

    res.json({ 
      success: true, 
      message: 'Custom notification sent' 
    });
  } catch (error) {
    console.error('Custom notification error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send custom notification' 
    });
  }
});

export default router;