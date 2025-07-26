import { WebSocketServer, WebSocket } from 'ws';
import { Server as HTTPServer } from 'http';
import { storage } from './storage';
import type { SureBet, Bookmaker, Market, Odd } from '@shared/schema';

interface OddsProvider {
  name: string;
  connect(): Promise<void>;
  disconnect(): void;
  onOddsUpdate(callback: (odds: Odd[]) => void): void;
}

class OddsAPIProvider implements OddsProvider {
  name = 'OddsAPI';
  private updateCallback?: (odds: Odd[]) => void;
  private interval?: NodeJS.Timeout;

  async connect(): Promise<void> {
    console.log('[SureBet Scanner] Connecting to OddsAPI...');
    // Simulate real-time odds updates every 5 seconds
    this.interval = setInterval(() => {
      if (this.updateCallback) {
        this.simulateOddsUpdate();
      }
    }, 5000);
  }

  disconnect(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  onOddsUpdate(callback: (odds: Odd[]) => void): void {
    this.updateCallback = callback;
  }

  private simulateOddsUpdate(): void {
    // Simulate odds updates from OddsAPI
    const mockOdds: Odd[] = [
      {
        id: Math.floor(Math.random() * 1000000),
        marketId: 1,
        bookmakerId: 1,
        selection: "Manchester United",
        odds: (2.10 + (Math.random() * 0.4 - 0.2)).toFixed(2), // Random variation ±0.2
        isActive: true,
        lastUpdated: new Date(),
        createdAt: new Date(),
      },
      {
        id: Math.floor(Math.random() * 1000000),
        marketId: 1,
        bookmakerId: 2,
        selection: "Manchester United",
        odds: (2.05 + (Math.random() * 0.4 - 0.2)).toFixed(2),
        isActive: true,
        lastUpdated: new Date(),
        createdAt: new Date(),
      },
      {
        id: Math.floor(Math.random() * 1000000),
        marketId: 1,
        bookmakerId: 3,
        selection: "Manchester United",
        odds: (2.15 + (Math.random() * 0.4 - 0.2)).toFixed(2),
        isActive: true,
        lastUpdated: new Date(),
        createdAt: new Date(),
      }
    ];

    this.updateCallback!(mockOdds);
  }
}

class BetfairProvider implements OddsProvider {
  name = 'Betfair';
  private updateCallback?: (odds: Odd[]) => void;
  private interval?: NodeJS.Timeout;

  async connect(): Promise<void> {
    console.log('[SureBet Scanner] Connecting to Betfair Exchange...');
    this.interval = setInterval(() => {
      if (this.updateCallback) {
        this.simulateExchangeOdds();
      }
    }, 3000);
  }

  disconnect(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  onOddsUpdate(callback: (odds: Odd[]) => void): void {
    this.updateCallback = callback;
  }

  private simulateExchangeOdds(): void {
    // Simulate Betfair exchange odds (typically better odds)
    const mockOdds: Odd[] = [
      {
        id: Math.floor(Math.random() * 1000000),
        marketId: 1,
        bookmakerId: 4, // Betfair
        selection: "Liverpool",
        odds: (1.95 + (Math.random() * 0.3 - 0.15)).toFixed(2),
        isActive: true,
        lastUpdated: new Date(),
        createdAt: new Date(),
      },
      {
        id: Math.floor(Math.random() * 1000000),
        marketId: 1,
        bookmakerId: 4,
        selection: "Draw",
        odds: (3.40 + (Math.random() * 0.5 - 0.25)).toFixed(2),
        isActive: true,
        lastUpdated: new Date(),
        createdAt: new Date(),
      }
    ];

    this.updateCallback!(mockOdds);
  }
}

class PinnacleProvider implements OddsProvider {
  name = 'Pinnacle';
  private updateCallback?: (odds: Odd[]) => void;
  private interval?: NodeJS.Timeout;

  async connect(): Promise<void> {
    console.log('[SureBet Scanner] Connecting to Pinnacle...');
    this.interval = setInterval(() => {
      if (this.updateCallback) {
        this.simulateSharpOdds();
      }
    }, 4000);
  }

  disconnect(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  onOddsUpdate(callback: (odds: Odd[]) => void): void {
    this.updateCallback = callback;
  }

  private simulateSharpOdds(): void {
    // Simulate Pinnacle sharp odds (low margin, efficient pricing)
    const mockOdds: Odd[] = [
      {
        id: Math.floor(Math.random() * 1000000),
        marketId: 1,
        bookmakerId: 3, // Pinnacle
        selection: "Liverpool",
        odds: (1.92 + (Math.random() * 0.2 - 0.1)).toFixed(2),
        isActive: true,
        lastUpdated: new Date(),
        createdAt: new Date(),
      },
      {
        id: Math.floor(Math.random() * 1000000),
        marketId: 1,
        bookmakerId: 3,
        selection: "Draw",
        odds: (3.50 + (Math.random() * 0.4 - 0.2)).toFixed(2),
        isActive: true,
        lastUpdated: new Date(),
        createdAt: new Date(),
      }
    ];

    this.updateCallback!(mockOdds);
  }
}

export class SureBetScanner {
  private providers: OddsProvider[] = [];
  private wss?: WebSocketServer;
  private connectedClients: Set<WebSocket> = new Set();
  private latestOdds: Map<string, Odd[]> = new Map();
  private scanInterval?: NodeJS.Timeout;

  constructor() {
    this.providers = [
      new OddsAPIProvider(),
      new BetfairProvider(),
      new PinnacleProvider()
    ];
  }

  async initialize(server: HTTPServer): Promise<void> {
    console.log('[SureBet Scanner] Initializing scanner with WebSocket server...');
    
    // Setup WebSocket server on /ws/scanner path
    this.wss = new WebSocketServer({ 
      server, 
      path: '/ws/scanner'
    });

    this.wss.on('connection', (ws: WebSocket) => {
      console.log('[SureBet Scanner] Client connected to scanner');
      this.connectedClients.add(ws);

      ws.on('close', () => {
        console.log('[SureBet Scanner] Client disconnected from scanner');
        this.connectedClients.delete(ws);
      });

      ws.on('error', (error) => {
        console.error('[SureBet Scanner] WebSocket error:', error);
        this.connectedClients.delete(ws);
      });

      // Send initial data to new client
      this.sendInitialData(ws);
    });

    // Connect to all odds providers
    await this.connectProviders();

    // Start scanning for arbitrage opportunities
    this.startScanning();
  }

  private async connectProviders(): Promise<void> {
    for (const provider of this.providers) {
      try {
        await provider.connect();
        provider.onOddsUpdate((odds) => this.handleOddsUpdate(provider.name, odds));
      } catch (error) {
        console.error(`[SureBet Scanner] Failed to connect to ${provider.name}:`, error);
      }
    }
  }

  private handleOddsUpdate(providerName: string, odds: Odd[]): void {
    this.latestOdds.set(providerName, odds);
    
    // Broadcast odds update to all connected clients
    this.broadcast('odds_update', {
      provider: providerName,
      odds: odds,
      timestamp: new Date().toISOString()
    });
  }

  private startScanning(): void {
    console.log('[SureBet Scanner] Starting arbitrage scanning...');
    
    // Scan for arbitrage opportunities every 2 seconds
    this.scanInterval = setInterval(() => {
      this.scanForArbitrage();
    }, 2000);
  }

  private async scanForArbitrage(): Promise<void> {
    try {
      // Get all current odds across providers
      const allOdds: Odd[] = [];
      this.latestOdds.forEach(odds => allOdds.push(...odds));

      if (allOdds.length === 0) return;

      // Group odds by market and selection
      const oddsGroups = this.groupOddsByMarket(allOdds);

      for (const [marketId, marketOdds] of Array.from(oddsGroups.entries())) {
        const arbitrageOpportunities = this.findArbitrageOpportunities(marketId, marketOdds);
        
        for (const opportunity of arbitrageOpportunities) {
          // Store in database
          const sureBet = await storage.createSureBet(opportunity);
          
          // Broadcast to connected clients
          this.broadcast('surebet_found', {
            sureBet,
            profitMargin: opportunity.profitMargin,
            timestamp: new Date().toISOString()
          });
          
          console.log(`[SureBet Scanner] Found arbitrage: ${opportunity.profitMargin.toFixed(2)}% profit`);
        }
      }
    } catch (error) {
      console.error('[SureBet Scanner] Error during arbitrage scan:', error);
    }
  }

  private groupOddsByMarket(odds: Odd[]): Map<string, Map<string, Odd[]>> {
    const groups = new Map<string, Map<string, Odd[]>>();

    for (const odd of odds) {
      const marketIdStr = odd.marketId.toString();
      if (!groups.has(marketIdStr)) {
        groups.set(marketIdStr, new Map());
      }
      
      const marketGroup = groups.get(marketIdStr)!;
      if (!marketGroup.has(odd.selection)) {
        marketGroup.set(odd.selection, []);
      }
      
      marketGroup.get(odd.selection)!.push(odd);
    }

    return groups;
  }

  private findArbitrageOpportunities(marketId: string, marketOdds: Map<string, Odd[]>): any[] {
    const opportunities: any[] = [];
    const selections = Array.from(marketOdds.keys());

    if (selections.length < 2) return opportunities;

    // For each combination of selections, find the best odds
    const bestOdds: { selection: string; odds: number; bookmakerId: number; oddId: number }[] = [];

    for (const selection of selections) {
      const selectionOdds = marketOdds.get(selection) || [];
      if (selectionOdds.length === 0) continue;

      // Find the highest odds for this selection
      const best = selectionOdds.reduce((max, current) => 
        parseFloat(current.odds) > parseFloat(max.odds) ? current : max
      );

      bestOdds.push({
        selection,
        odds: parseFloat(best.odds),
        bookmakerId: best.bookmakerId,
        oddId: best.id
      });
    }

    if (bestOdds.length >= 2) {
      // Calculate if this is an arbitrage opportunity
      const impliedProbabilities = bestOdds.map(b => 1 / b.odds);
      const totalImpliedProbability = impliedProbabilities.reduce((sum, p) => sum + p, 0);

      if (totalImpliedProbability < 1) {
        // Arbitrage opportunity found!
        const profitMargin = ((1 - totalImpliedProbability) / totalImpliedProbability) * 100;

        opportunities.push({
          marketId: parseInt(marketId),
          sport: "Football", // Would come from market data
          league: "Premier League",
          eventName: "Manchester United vs Liverpool",
          profitMargin: profitMargin.toFixed(2),
          totalStake: "100", // Default stake
          expectedProfit: (profitMargin * 100 / 100).toFixed(2),
          isLive: false,
          provider: "Scanner",
          detectedAt: new Date(),
          expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
          legs: bestOdds.map(b => ({
            selection: b.selection,
            odds: b.odds,
            bookmakerId: b.bookmakerId,
            oddId: b.oddId,
            stake: "0", // Will be calculated by Dutch Matcher
            expectedReturn: "0"
          })),
        });
      }
    }

    return opportunities;
  }

  private async sendInitialData(ws: WebSocket): Promise<void> {
    try {
      // Send current surebets
      const sureBets = await storage.getAllSureBets();
      
      ws.send(JSON.stringify({
        type: 'initial_data',
        data: {
          sureBets,
          providers: this.providers.map(p => p.name),
          status: 'connected'
        }
      }));
    } catch (error) {
      console.error('[SureBet Scanner] Error sending initial data:', error);
    }
  }

  private broadcast(type: string, data: any): void {
    const message = JSON.stringify({ type, data });
    
    this.connectedClients.forEach(ws => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(message);
      }
    });
  }

  public async shutdown(): Promise<void> {
    console.log('[SureBet Scanner] Shutting down...');
    
    if (this.scanInterval) {
      clearInterval(this.scanInterval);
    }

    this.providers.forEach(provider => provider.disconnect());

    if (this.wss) {
      this.wss.close();
    }
  }
}

export const sureBetScanner = new SureBetScanner();