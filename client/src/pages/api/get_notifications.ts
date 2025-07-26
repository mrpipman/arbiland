import type { Request, Response } from 'express';
import { storage } from '../../../../server/storage';

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const userId = req.query.user_id as string;
    
    if (!userId) {
      return res.status(400).json({ error: 'user_id parameter is required' });
    }

    const userIdNum = parseInt(userId);
    if (isNaN(userIdNum)) {
      return res.status(400).json({ error: 'Invalid user_id format' });
    }

    // Check if user exists
    const user = await storage.getUserById(userIdNum);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Get notifications for the user
    const notifications = await storage.getNotificationsByUserId(userIdNum);
    
    // Sort by creation date (newest first)
    notifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Group notifications by read status
    const unreadNotifications = notifications.filter(n => !n.isRead);
    const readNotifications = notifications.filter(n => n.isRead);

    res.json({
      notifications,
      summary: {
        totalCount: notifications.length,
        unreadCount: unreadNotifications.length,
        readCount: readNotifications.length,
      },
      unreadNotifications,
      readNotifications,
    });
  } catch (error: any) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
}