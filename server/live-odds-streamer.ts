
import { WebSocket, WebSocketServer } from 'ws';
import { EventEmitter } from 'events';
import { CacheManager } from './cache';
import { storage } from './storage';

interface OddsUpdate {
  bookmaker: string;
  event: string;
  market: string;
  odds: number;
  timestamp: number;
  liquidity?: number;
}

class LiveOddsStreamer extends EventEmitter {
  private wss: WebSocketServer;
  private clients: Map<string, WebSocket> = new Map();
  private subscriptions: Map<string, Set<string>> = new Map();
  private updateInterval: NodeJS.Timeout;

  constructor(port: number = 8080) {
    super();
    this.wss = new WebSocketServer({ port });
    this.setupWebSocketServer();
    this.startOddsStreaming();
  }

  private setupWebSocketServer() {
    this.wss.on('connection', (ws, req) => {
      const clientId = this.generateClientId();
      this.clients.set(clientId, ws);

      ws.on('message', (data) => {
        try {
          const message = JSON.parse(data.toString());
          this.handleClientMessage(clientId, message);
        } catch (error) {
          console.error('Invalid message from client:', error);
        }
      });

      ws.on('close', () => {
        this.clients.delete(clientId);
        this.subscriptions.delete(clientId);
      });

      // Send welcome message
      ws.send(JSON.stringify({
        type: 'welcome',
        clientId,
        timestamp: Date.now()
      }));
    });
  }

  private handleClientMessage(clientId: string, message: any) {
    switch (message.type) {
      case 'subscribe':
        this.subscribe(clientId, message.filters);
        break;
      case 'unsubscribe':
        this.unsubscribe(clientId, message.filters);
        break;
    }
  }

  private subscribe(clientId: string, filters: any) {
    if (!this.subscriptions.has(clientId)) {
      this.subscriptions.set(clientId, new Set());
    }
    
    const filterKey = JSON.stringify(filters);
    this.subscriptions.get(clientId)!.add(filterKey);
  }

  private startOddsStreaming() {
    // Simulate real-time odds updates every 2 seconds
    this.updateInterval = setInterval(async () => {
      try {
        const updates = await this.fetchLatestOddsUpdates();
        this.broadcastUpdates(updates);
      } catch (error) {
        console.error('Error fetching odds updates:', error);
      }
    }, 2000);
  }

  private async fetchLatestOddsUpdates(): Promise<OddsUpdate[]> {
    // In production, this would connect to actual bookmaker APIs
    const mockUpdates: OddsUpdate[] = [
      {
        bookmaker: 'bet365',
        event: 'Manchester United vs Liverpool',
        market: 'match_winner',
        odds: 2.45,
        timestamp: Date.now(),
        liquidity: 50000
      },
      {
        bookmaker: 'william_hill',
        event: 'Manchester United vs Liverpool',
        market: 'match_winner',
        odds: 2.50,
        timestamp: Date.now(),
        liquidity: 30000
      }
    ];

    // Store in cache for API access
    await CacheManager.set('latest_odds_updates', mockUpdates, 5);
    
    return mockUpdates;
  }

  private broadcastUpdates(updates: OddsUpdate[]) {
    this.clients.forEach((ws, clientId) => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: 'odds_update',
          updates,
          timestamp: Date.now()
        }));
      }
    });
  }

  private generateClientId(): string {
    return `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export const liveOddsStreamer = new LiveOddsStreamer();
