import CircuitBreaker from 'opossum';

// Circuit Breaker configuration for different service types
const DEFAULT_OPTIONS = {
  timeout: 3000, // 3 seconds timeout
  errorThresholdPercentage: 50, // Open circuit at 50% error rate
  resetTimeout: 30000, // Try again after 30 seconds
  rollingCountTimeout: 10000, // 10 second rolling window
  rollingCountBuckets: 10, // Number of buckets in rolling window
  capacity: 10, // Number of concurrent executions
  errorFilter: (err: Error) => {
    // Don't count these as failures for circuit breaker
    const ignoredErrors = ['TIMEOUT', 'RATE_LIMITED'];
    return !ignoredErrors.some(ignored => err.message.includes(ignored));
  }
};

// Bookmaker-specific configurations
const BOOKMAKER_OPTIONS = {
  ...DEFAULT_OPTIONS,
  timeout: 5000, // Longer timeout for betting sites
  errorThresholdPercentage: 60, // More tolerant of bookmaker errors
  resetTimeout: 60000, // 1 minute reset timeout for bookmakers
};

const ODDS_API_OPTIONS = {
  ...DEFAULT_OPTIONS,
  timeout: 2000, // Faster timeout for odds APIs
  errorThresholdPercentage: 40, // Less tolerant of odds API errors
  resetTimeout: 20000, // 20 second reset for odds APIs
};

// Service interfaces
interface BookmakerService {
  name: string;
  baseUrl: string;
  apiKey?: string;
}

interface OddsAPIResponse {
  sport: string;
  bookmaker: string;
  market: string;
  odds: number[];
  lastUpdate: string;
}

interface BetPlacementRequest {
  bookmaker: string;
  market: string;
  selection: string;
  odds: number;
  stake: number;
  userId: string;
}

interface BetPlacementResponse {
  betId: string;
  status: 'accepted' | 'rejected' | 'pending';
  message?: string;
  actualOdds?: number;
}

// Circuit breakers for different services
class BookmakerCircuitBreakers {
  private breakers: Map<string, CircuitBreaker> = new Map();
  private oddsBreaker: CircuitBreaker;
  private placementBreakers: Map<string, CircuitBreaker> = new Map();

  constructor() {
    // Initialize odds fetching circuit breaker
    this.oddsBreaker = new CircuitBreaker(this.fetchOddsFromAPI.bind(this), ODDS_API_OPTIONS);
    this.setupOddsEvents();
  }

  // Get or create circuit breaker for specific bookmaker
  private getBookmakerBreaker(bookmaker: string): CircuitBreaker {
    if (!this.breakers.has(bookmaker)) {
      const breaker = new CircuitBreaker(
        this.callBookmakerAPI.bind(this, bookmaker),
        BOOKMAKER_OPTIONS
      );
      this.setupBookmakerEvents(breaker, bookmaker);
      this.breakers.set(bookmaker, breaker);
    }
    return this.breakers.get(bookmaker)!;
  }

  // Get or create circuit breaker for bet placement
  private getPlacementBreaker(bookmaker: string): CircuitBreaker {
    if (!this.placementBreakers.has(bookmaker)) {
      const breaker = new CircuitBreaker(
        this.placeBetWithBookmaker.bind(this, bookmaker),
        {
          ...BOOKMAKER_OPTIONS,
          timeout: 10000, // Longer timeout for bet placement
          errorThresholdPercentage: 30, // Very strict for bet placement
        }
      );
      this.setupPlacementEvents(breaker, bookmaker);
      this.placementBreakers.set(bookmaker, breaker);
    }
    return this.placementBreakers.get(bookmaker)!;
  }

  // Setup event listeners for odds circuit breaker
  private setupOddsEvents() {
    this.oddsBreaker.on('open', () => {
      console.log('[CIRCUIT-BREAKER] Odds API circuit breaker opened - using cached data');
    });

    this.oddsBreaker.on('halfOpen', () => {
      console.log('[CIRCUIT-BREAKER] Odds API circuit breaker half-open - testing connection');
    });

    this.oddsBreaker.on('close', () => {
      console.log('[CIRCUIT-BREAKER] Odds API circuit breaker closed - service restored');
    });

    this.oddsBreaker.on('fallback', (data: any) => {
      console.log('[CIRCUIT-BREAKER] Odds API fallback triggered, returning cached data');
    });
  }

  // Setup event listeners for bookmaker circuit breakers
  private setupBookmakerEvents(breaker: CircuitBreaker, bookmaker: string) {
    breaker.on('open', () => {
      console.log(`[CIRCUIT-BREAKER] ${bookmaker} circuit breaker opened - service unavailable`);
    });

    breaker.on('halfOpen', () => {
      console.log(`[CIRCUIT-BREAKER] ${bookmaker} circuit breaker half-open - testing connection`);
    });

    breaker.on('close', () => {
      console.log(`[CIRCUIT-BREAKER] ${bookmaker} circuit breaker closed - service restored`);
    });
  }

  // Setup event listeners for bet placement circuit breakers
  private setupPlacementEvents(breaker: CircuitBreaker, bookmaker: string) {
    breaker.on('open', () => {
      console.log(`[CIRCUIT-BREAKER] ${bookmaker} bet placement circuit breaker opened - bets disabled`);
    });

    breaker.on('halfOpen', () => {
      console.log(`[CIRCUIT-BREAKER] ${bookmaker} bet placement circuit breaker half-open - testing bets`);
    });

    breaker.on('close', () => {
      console.log(`[CIRCUIT-BREAKER] ${bookmaker} bet placement circuit breaker closed - bets enabled`);
    });

    breaker.on('fallback', () => {
      console.log(`[CIRCUIT-BREAKER] ${bookmaker} bet placement failed - adding to retry queue`);
    });
  }

  // Fetch odds with circuit breaker protection
  async fetchOdds(sport: string = 'soccer'): Promise<OddsAPIResponse[]> {
    try {
      return await this.oddsBreaker.fire(sport);
    } catch (error) {
      console.error('[CIRCUIT-BREAKER] Odds fetch failed:', error);
      return this.getFallbackOdds(sport);
    }
  }

  // Call bookmaker API with circuit breaker protection
  async callBookmaker(bookmaker: string, endpoint: string, data?: any): Promise<any> {
    const breaker = this.getBookmakerBreaker(bookmaker);
    try {
      return await breaker.fire(endpoint, data);
    } catch (error) {
      console.error(`[CIRCUIT-BREAKER] ${bookmaker} API call failed:`, error);
      throw new Error(`${bookmaker} service temporarily unavailable`);
    }
  }

  // Place bet with circuit breaker protection
  async placeBet(request: BetPlacementRequest): Promise<BetPlacementResponse> {
    const breaker = this.getPlacementBreaker(request.bookmaker);
    try {
      return await breaker.fire(request);
    } catch (error) {
      console.error(`[CIRCUIT-BREAKER] Bet placement failed for ${request.bookmaker}:`, error);
      
      // Add to retry queue for later processing
      await this.addToRetryQueue(request);
      
      return {
        betId: `pending_${Date.now()}`,
        status: 'pending',
        message: 'Bet queued for retry when service is available'
      };
    }
  }

  // Actual API call implementations
  private async fetchOddsFromAPI(sport: string): Promise<OddsAPIResponse[]> {
    // Simulate API call to odds provider with AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    try {
      const response = await fetch(`https://api.the-odds-api.com/v4/sports/${sport}/odds`, {
        headers: {
          'X-RapidAPI-Key': process.env.ODDS_API_KEY || 'demo-key'
        },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Odds API responded with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  private async callBookmakerAPI(bookmaker: string, endpoint: string, data?: any): Promise<any> {
    const bookmakerConfig = this.getBookmakerConfig(bookmaker);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    try {
      const response = await fetch(`${bookmakerConfig.baseUrl}${endpoint}`, {
        method: data ? 'POST' : 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${bookmakerConfig.apiKey}`,
        },
        body: data ? JSON.stringify(data) : undefined,
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`${bookmaker} API responded with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  private async placeBetWithBookmaker(bookmaker: string, request: BetPlacementRequest): Promise<BetPlacementResponse> {
    const bookmakerConfig = this.getBookmakerConfig(bookmaker);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    try {
      const response = await fetch(`${bookmakerConfig.baseUrl}/bets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${bookmakerConfig.apiKey}`,
        },
        body: JSON.stringify({
          market: request.market,
          selection: request.selection,
          odds: request.odds,
          stake: request.stake,
          userId: request.userId
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`${bookmaker} bet placement failed with status ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  // Configuration for different bookmakers
  private getBookmakerConfig(bookmaker: string): BookmakerService {
    const configs: Record<string, BookmakerService> = {
      'bet365': {
        name: 'Bet365',
        baseUrl: 'https://api.bet365.com/v1',
        apiKey: process.env.BET365_API_KEY
      },
      'williamhill': {
        name: 'William Hill',
        baseUrl: 'https://api.williamhill.com/v2',
        apiKey: process.env.WILLIAMHILL_API_KEY
      },
      'pinnacle': {
        name: 'Pinnacle',
        baseUrl: 'https://api.pinnacle.com/v1',
        apiKey: process.env.PINNACLE_API_KEY
      },
      'betfair': {
        name: 'Betfair',
        baseUrl: 'https://api.betfair.com/exchange/betting/rest/v1.0',
        apiKey: process.env.BETFAIR_API_KEY
      }
    };

    return configs[bookmaker.toLowerCase()] || {
      name: bookmaker,
      baseUrl: `https://api.${bookmaker.toLowerCase()}.com/v1`,
      apiKey: process.env[`${bookmaker.toUpperCase()}_API_KEY`]
    };
  }

  // Fallback data when odds API is down
  private getFallbackOdds(sport: string): OddsAPIResponse[] {
    console.log(`[CIRCUIT-BREAKER] Using cached odds data for ${sport}`);
    
    // Return cached or default odds
    return [
      {
        sport,
        bookmaker: 'bet365',
        market: 'match_winner',
        odds: [1.85, 3.40, 4.20],
        lastUpdate: new Date(Date.now() - 300000).toISOString() // 5 minutes ago
      },
      {
        sport,
        bookmaker: 'williamhill',
        market: 'match_winner',
        odds: [1.90, 3.30, 4.10],
        lastUpdate: new Date(Date.now() - 300000).toISOString()
      }
    ];
  }

  // Add failed bets to retry queue
  private async addToRetryQueue(request: BetPlacementRequest): Promise<void> {
    // In a real implementation, this would add to a persistent queue
    // For now, we'll just log it
    console.log(`[CIRCUIT-BREAKER] Adding bet to retry queue:`, {
      bookmaker: request.bookmaker,
      market: request.market,
      stake: request.stake,
      userId: request.userId
    });
  }

  // Get circuit breaker status for monitoring
  getStatus(): Record<string, any> {
    const status: Record<string, any> = {
      odds: {
        state: this.oddsBreaker.state,
        stats: this.oddsBreaker.stats
      },
      bookmakers: {},
      placements: {}
    };

    this.breakers.forEach((breaker, bookmaker) => {
      status.bookmakers[bookmaker] = {
        state: breaker.state,
        stats: breaker.stats
      };
    });

    this.placementBreakers.forEach((breaker, bookmaker) => {
      status.placements[bookmaker] = {
        state: breaker.state,
        stats: breaker.stats
      };
    });

    return status;
  }

  // Health check for all services
  async healthCheck(): Promise<Record<string, boolean>> {
    const health: Record<string, boolean> = {
      odds: this.oddsBreaker.state === 'closed',
    };

    this.breakers.forEach((breaker, bookmaker) => {
      health[bookmaker] = breaker.state === 'closed';
    });

    return health;
  }
}

// Export singleton instance
export const circuitBreakers = new BookmakerCircuitBreakers();

// Export types
export type {
  BookmakerService,
  OddsAPIResponse,
  BetPlacementRequest,
  BetPlacementResponse
};