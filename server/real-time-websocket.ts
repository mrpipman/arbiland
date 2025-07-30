import { Server as SocketIOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';
import { getExternalAPIIntegration } from './external-api-integration';

// Real-time WebSocket service for live updates
export class RealTimeWebSocketService {
  private io: SocketIOServer;
  private updateInterval: NodeJS.Timeout | null = null;
  private connectedClients: Set<string> = new Set();

  constructor(httpServer: HTTPServer) {
    this.io = new SocketIOServer(httpServer, {
      cors: {
        origin: "*",
        methods: ["GET", "POST"]
      }
    });

    this.setupEventHandlers();
    console.log('[WebSocket] Real-time service initialized');
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket) => {
      console.log(`[WebSocket] Client connected: ${socket.id}`);
      this.connectedClients.add(socket.id);

      // Subscribe to live opportunities
      socket.on('subscribe_opportunities', (data) => {
        const sport = data?.sport || 'soccer';
        socket.join(`opportunities_${sport}`);
        console.log(`[WebSocket] Client ${socket.id} subscribed to ${sport} opportunities`);
        
        // Send current opportunities immediately
        this.sendCurrentOpportunities(socket, sport);
      });

      // Subscribe to price updates
      socket.on('subscribe_prices', (data) => {
        const bookmaker = data?.bookmaker || 'all';
        socket.join(`prices_${bookmaker}`);
        console.log(`[WebSocket] Client ${socket.id} subscribed to ${bookmaker} prices`);
      });

      // Unsubscribe from updates
      socket.on('unsubscribe', (data) => {
        const { type, identifier } = data;
        socket.leave(`${type}_${identifier}`);
        console.log(`[WebSocket] Client ${socket.id} unsubscribed from ${type}_${identifier}`);
      });

      // Handle disconnection
      socket.on('disconnect', () => {
        console.log(`[WebSocket] Client disconnected: ${socket.id}`);
        this.connectedClients.delete(socket.id);
      });
    });
  }

  // Send current opportunities to a specific socket
  private async sendCurrentOpportunities(socket: any, sport: string) {
    try {
      const apiIntegration = getExternalAPIIntegration();
      const result = await apiIntegration.getCombinedOdds(sport);
      
      socket.emit('opportunities_update', {
        sport,
        opportunities: result.opportunities,
        count: result.opportunities.length,
        timestamp: new Date().toISOString(),
        data_source: result.data_source
      });
      
    } catch (error) {
      console.error('[WebSocket] Error sending opportunities:', error);
      socket.emit('error', { message: 'Failed to fetch opportunities' });
    }
  }

  // Start broadcasting live updates
  startLiveUpdates() {
    if (this.updateInterval) {
      return; // Already running
    }

    console.log('[WebSocket] Starting live updates broadcast');
    
    this.updateInterval = setInterval(async () => {
      if (this.connectedClients.size === 0) {
        return; // No clients connected
      }

      try {
        // Broadcast opportunities updates for different sports
        const sports = ['soccer', 'basketball', 'tennis'];
        
        for (const sport of sports) {
          const roomName = `opportunities_${sport}`;
          const clientsInRoom = this.io.sockets.adapter.rooms.get(roomName);
          
          if (clientsInRoom && clientsInRoom.size > 0) {
            const apiIntegration = getExternalAPIIntegration();
            const result = await apiIntegration.getCombinedOdds(sport);
            
            this.io.to(roomName).emit('opportunities_update', {
              sport,
              opportunities: result.opportunities,
              count: result.opportunities.length,
              timestamp: new Date().toISOString(),
              data_source: result.data_source,
              update_type: 'live_scan'
            });
          }
        }

        // Broadcast system metrics
        this.broadcastSystemMetrics();
        
      } catch (error) {
        console.error('[WebSocket] Error in live updates:', error);
      }
    }, 5000); // Update every 5 seconds
  }

  // Stop broadcasting live updates
  stopLiveUpdates() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
      console.log('[WebSocket] Live updates stopped');
    }
  }

  // Broadcast system metrics to admin clients
  private async broadcastSystemMetrics() {
    try {
      const { getHealthMonitor } = await import('./health-monitoring');
      const monitor = getHealthMonitor();
      const metrics = await monitor.getFullHealthReport();
      
      // Send to admin room only
      this.io.to('admin_dashboard').emit('system_metrics', {
        ...metrics,
        connected_clients: this.connectedClients.size,
        active_subscriptions: this.getActiveSubscriptions()
      });
      
    } catch (error) {
      console.error('[WebSocket] Error broadcasting system metrics:', error);
    }
  }

  // Get active subscription statistics
  private getActiveSubscriptions() {
    const subscriptions: {[key: string]: number} = {};
    
    this.io.sockets.adapter.rooms.forEach((clients, roomName) => {
      if (roomName.includes('_')) {
        const [type] = roomName.split('_');
        subscriptions[type] = (subscriptions[type] || 0) + clients.size;
      }
    });
    
    return subscriptions;
  }

  // Broadcast urgent arbitrage alert
  broadcastArbitrageAlert(opportunity: any) {
    if (opportunity.profit_margin > 5) { // High profit opportunities
      this.io.emit('arbitrage_alert', {
        type: 'high_profit',
        opportunity,
        timestamp: new Date().toISOString(),
        urgency: 'immediate'
      });
      
      console.log(`[WebSocket] Broadcast high-profit arbitrage alert: ${opportunity.profit_margin}%`);
    }
  }

  // Send notification to specific user
  sendUserNotification(userId: string, notification: any) {
    this.io.emit('user_notification', {
      userId,
      ...notification,
      timestamp: new Date().toISOString()
    });
  }

  // Get connection statistics
  getStats() {
    return {
      connected_clients: this.connectedClients.size,
      active_rooms: Array.from(this.io.sockets.adapter.rooms.keys()),
      updates_running: !!this.updateInterval,
      namespace: this.io.name
    };
  }

  // Cleanup on shutdown
  shutdown() {
    this.stopLiveUpdates();
    this.io.close();
    console.log('[WebSocket] Service shutdown complete');
  }
}

// Singleton instance
let webSocketService: RealTimeWebSocketService | null = null;

export function initializeWebSocketService(httpServer: HTTPServer): RealTimeWebSocketService {
  if (!webSocketService) {
    webSocketService = new RealTimeWebSocketService(httpServer);
    webSocketService.startLiveUpdates();
  }
  return webSocketService;
}

export function getWebSocketService(): RealTimeWebSocketService | null {
  return webSocketService;
}

export function shutdownWebSocketService() {
  if (webSocketService) {
    webSocketService.shutdown();
    webSocketService = null;
  }
}