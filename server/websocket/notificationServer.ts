import { WebSocketServer, WebSocket } from 'ws';
import { Server } from 'http';
import jwt from 'jsonwebtoken';

interface NotificationClient {
  ws: WebSocket;
  userId: string;
  subscriptions: Set<string>;
}

export class NotificationWebSocketServer {
  private wss: WebSocketServer;
  private clients: Map<string, NotificationClient[]> = new Map();

  constructor(server: Server) {
    this.wss = new WebSocketServer({ 
      server, 
      path: '/ws/notifications',
      verifyClient: this.verifyClient.bind(this)
    });

    this.wss.on('connection', this.handleConnection.bind(this));
  }

  private verifyClient(info: any): boolean {
    try {
      const token = new URL(info.req.url, 'http://localhost').searchParams.get('token');
      if (!token) return false;
      
      jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
      return true;
    } catch {
      return false;
    }
  }

  private handleConnection(ws: WebSocket, req: any) {
    const url = new URL(req.url, 'http://localhost');
    const token = url.searchParams.get('token');
    
    try {
      const decoded = jwt.verify(token!, process.env.JWT_SECRET || 'your-secret-key') as any;
      const userId = decoded.userId || decoded.id;
      
      const client: NotificationClient = {
        ws,
        userId,
        subscriptions: new Set(['all']) // Default subscription
      };

      // Add client to user's connection list
      if (!this.clients.has(userId)) {
        this.clients.set(userId, []);
      }
      this.clients.get(userId)!.push(client);

      console.log(`User ${userId} connected to notifications WebSocket`);

      // Handle incoming messages
      ws.on('message', (data: Buffer) => {
        try {
          const message = JSON.parse(data.toString());
          this.handleClientMessage(client, message);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      });

      // Handle disconnection
      ws.on('close', () => {
        this.removeClient(userId, client);
        console.log(`User ${userId} disconnected from notifications WebSocket`);
      });

      // Send welcome message
      this.sendToClient(client, {
        type: 'system',
        title: 'Connected',
        message: 'Real-time notifications enabled',
        priority: 'low'
      });

    } catch (error) {
      console.error('Error handling WebSocket connection:', error);
      ws.close();
    }
  }

  private handleClientMessage(client: NotificationClient, message: any) {
    switch (message.action) {
      case 'subscribe':
        if (Array.isArray(message.types)) {
          message.types.forEach((type: string) => {
            client.subscriptions.add(type);
          });
        }
        break;
      
      case 'unsubscribe':
        if (Array.isArray(message.types)) {
          message.types.forEach((type: string) => {
            client.subscriptions.delete(type);
          });
        }
        break;
      
      case 'ping':
        this.sendToClient(client, { type: 'pong' });
        break;
    }
  }

  private removeClient(userId: string, clientToRemove: NotificationClient) {
    const userClients = this.clients.get(userId);
    if (userClients) {
      const index = userClients.indexOf(clientToRemove);
      if (index > -1) {
        userClients.splice(index, 1);
      }
      if (userClients.length === 0) {
        this.clients.delete(userId);
      }
    }
  }

  private sendToClient(client: NotificationClient, notification: any) {
    if (client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(JSON.stringify({
        id: this.generateId(),
        createdAt: new Date().toISOString(),
        isRead: false,
        ...notification
      }));
    }
  }

  // Public methods for sending notifications
  public sendToUser(userId: string, notification: any) {
    const userClients = this.clients.get(userId);
    if (userClients) {
      userClients.forEach(client => {
        if (client.subscriptions.has('all') || client.subscriptions.has(notification.type)) {
          this.sendToClient(client, notification);
        }
      });
    }
  }

  public broadcast(notification: any, userIds?: string[]) {
    const targetUsers = userIds || Array.from(this.clients.keys());
    
    targetUsers.forEach(userId => {
      this.sendToUser(userId, notification);
    });
  }

  public sendArbitrageAlert(userId: string, arbitrage: any) {
    this.sendToUser(userId, {
      type: 'arbitrage',
      title: '🎯 New Arbitrage Opportunity',
      message: `${arbitrage.profit.toFixed(2)}% profit on ${arbitrage.event}`,
      data: arbitrage,
      priority: 'high'
    });
  }

  public sendValueBetAlert(userId: string, valuebet: any) {
    this.sendToUser(userId, {
      type: 'valuebet',
      title: '💰 Value Bet Found',
      message: `${valuebet.expectedValue.toFixed(2)}% EV on ${valuebet.event}`,
      data: valuebet,
      priority: 'medium'
    });
  }

  public sendSystemNotification(message: string, priority: string = 'low', userIds?: string[]) {
    this.broadcast({
      type: 'system',
      title: 'System Notification',
      message,
      priority
    }, userIds);
  }

  public sendAchievementNotification(userId: string, achievement: any) {
    this.sendToUser(userId, {
      type: 'achievement',
      title: '🏆 Achievement Unlocked!',
      message: achievement.title,
      data: achievement,
      priority: 'medium'
    });
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }

  public getConnectedUsers(): string[] {
    return Array.from(this.clients.keys());
  }

  public getUserConnectionCount(userId: string): number {
    return this.clients.get(userId)?.length || 0;
  }
}

// Singleton instance
let notificationWS: NotificationWebSocketServer | null = null;

export function initializeNotificationWebSocket(server: Server): NotificationWebSocketServer {
  if (!notificationWS) {
    notificationWS = new NotificationWebSocketServer(server);
  }
  return notificationWS;
}

export function getNotificationWebSocket(): NotificationWebSocketServer | null {
  return notificationWS;
}