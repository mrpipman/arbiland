import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import { ProtoGrpcType } from '../types/grpc-types';
import { SureBetServiceHandlers } from '../types/surebet-grpc-types';
import path from 'path';

// Load proto definition
const PROTO_PATH = path.join(process.cwd(), 'proto', 'surebet.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const proto = grpc.loadPackageDefinition(packageDefinition) as unknown as ProtoGrpcType;

// Mock data for demonstration
const mockSureBets = [
  {
    id: 'sb_001',
    sport: 'Football',
    league: 'Premier League',
    event_name: 'Manchester United vs Liverpool',
    start_time: Date.now() + (24 * 60 * 60 * 1000), // Tomorrow
    profit_margin: 3.25,
    legs: [
      {
        id: 'leg_001',
        bookmaker: 'Bet365',
        bookmaker_id: 'bet365',
        market: '1X2',
        market_id: 'match_result',
        selection: 'Manchester United',
        odds: 2.10,
        implied_probability: 47.62,
        recommended_stake: 500.00,
        is_available: true,
        last_updated: Date.now()
      },
      {
        id: 'leg_002', 
        bookmaker: 'William Hill',
        bookmaker_id: 'williamhill',
        market: '1X2',
        market_id: 'match_result',
        selection: 'Liverpool',
        odds: 2.20,
        implied_probability: 45.45,
        recommended_stake: 476.19,
        is_available: true,
        last_updated: Date.now()
      }
    ],
    is_active: true,
    created_at: Date.now() - (60 * 60 * 1000), // 1 hour ago
    expires_at: Date.now() + (2 * 60 * 60 * 1000), // 2 hours from now
    status: 'ACTIVE',
    metadata: {
      home_team: 'Manchester United',
      away_team: 'Liverpool',
      participants: ['Manchester United', 'Liverpool'],
      venue: 'Old Trafford',
      competition: 'Premier League',
      additional_info: {
        'referee': 'Michael Oliver',
        'tv_coverage': 'Sky Sports'
      }
    }
  },
  {
    id: 'sb_002',
    sport: 'Basketball',
    league: 'NBA',
    event_name: 'Lakers vs Warriors',
    start_time: Date.now() + (18 * 60 * 60 * 1000),
    profit_margin: 2.85,
    legs: [
      {
        id: 'leg_003',
        bookmaker: 'Pinnacle',
        bookmaker_id: 'pinnacle',
        market: 'Moneyline',
        market_id: 'moneyline',
        selection: 'Lakers',
        odds: 1.95,
        implied_probability: 51.28,
        recommended_stake: 520.00,
        is_available: true,
        last_updated: Date.now()
      },
      {
        id: 'leg_004',
        bookmaker: 'Betfair',
        bookmaker_id: 'betfair',
        market: 'Moneyline',
        market_id: 'moneyline',
        selection: 'Warriors',
        odds: 2.05,
        implied_probability: 48.78,
        recommended_stake: 487.80,
        is_available: true,
        last_updated: Date.now()
      }
    ],
    is_active: true,
    created_at: Date.now() - (30 * 60 * 1000),
    expires_at: Date.now() + (90 * 60 * 1000),
    status: 'ACTIVE',
    metadata: {
      home_team: 'Lakers',
      away_team: 'Warriors',
      participants: ['Lakers', 'Warriors'],
      venue: 'Crypto.com Arena',
      competition: 'NBA Regular Season',
      additional_info: {
        'broadcast': 'ESPN',
        'season': '2024-25'
      }
    }
  }
];

// gRPC service implementation
const sureBetServiceImpl: SureBetServiceHandlers = {
  GetSureBets: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC SureBet Service] GetSureBets request:', request);
      
      // Apply filters
      let filteredSureBets = mockSureBets.filter(sb => {
        if (request.sport && sb.sport.toLowerCase() !== request.sport.toLowerCase()) {
          return false;
        }
        if (request.league && sb.league.toLowerCase() !== request.league.toLowerCase()) {
          return false;
        }
        if (request.min_profit && sb.profit_margin < request.min_profit) {
          return false;
        }
        if (request.active_only && !sb.is_active) {
          return false;
        }
        return true;
      });

      // Apply pagination
      const limit = request.limit || 10;
      const offset = request.offset || 0;
      const paginatedResults = filteredSureBets.slice(offset, offset + limit);
      
      const response = {
        surebets: paginatedResults,
        total_count: filteredSureBets.length,
        has_more: offset + limit < filteredSureBets.length,
        next_cursor: offset + limit < filteredSureBets.length ? 
          (offset + limit).toString() : ''
      };
      
      console.log('[gRPC SureBet Service] Returning', paginatedResults.length, 'SureBets');
      callback(null, response);
    } catch (error) {
      console.error('[gRPC SureBet Service] GetSureBets error:', error);
      callback(error, null);
    }
  },

  CalculateStakes: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC SureBet Service] CalculateStakes request:', request);
      
      const surebet = mockSureBets.find(sb => sb.id === request.surebet_id);
      if (!surebet) {
        return callback(new Error('SureBet not found'), null);
      }

      const bankroll = request.bankroll || 1000;
      const method = request.method || 'EQUAL_STAKES';
      
      let stakes: any[] = [];
      let totalStake = 0;
      let expectedProfit = 0;

      if (method === 'EQUAL_STAKES') {
        // Equal stakes calculation
        const stakePerLeg = bankroll / surebet.legs.length;
        stakes = surebet.legs.map(leg => {
          const potentialReturn = stakePerLeg * leg.odds;
          return {
            bookmaker: leg.bookmaker,
            market: leg.market,
            selection: leg.selection,
            odds: leg.odds,
            stake: stakePerLeg,
            potential_return: potentialReturn,
            profit_if_wins: potentialReturn - bankroll
          };
        });
        totalStake = bankroll;
        expectedProfit = Math.min(...stakes.map(s => s.profit_if_wins));
        
      } else if (method === 'DUTCH_BETTING') {
        // Dutch betting calculation for guaranteed profit
        const totalImpliedProb = surebet.legs.reduce((sum, leg) => sum + (1 / leg.odds), 0);
        stakes = surebet.legs.map(leg => {
          const stake = bankroll * (1 / leg.odds) / totalImpliedProb;
          const potentialReturn = stake * leg.odds;
          return {
            bookmaker: leg.bookmaker,
            market: leg.market,
            selection: leg.selection,
            odds: leg.odds,
            stake: stake,
            potential_return: potentialReturn,
            profit_if_wins: potentialReturn - bankroll
          };
        });
        totalStake = stakes.reduce((sum, s) => sum + s.stake, 0);
        expectedProfit = stakes[0].profit_if_wins; // All should be equal in Dutch betting
        
      } else if (method === 'KELLY_CRITERION') {
        // Kelly Criterion calculation
        const kellyFraction = request.kelly_fraction || 0.25;
        stakes = surebet.legs.map(leg => {
          const p = 1 / leg.odds; // Implied probability
          const b = leg.odds - 1; // Net odds
          const q = 1 - p; // Probability of losing
          const kellyPercentage = (b * p - q) / b;
          const adjustedKelly = Math.max(0, Math.min(kellyPercentage * kellyFraction, 0.25));
          const stake = bankroll * adjustedKelly;
          const potentialReturn = stake * leg.odds;
          
          return {
            bookmaker: leg.bookmaker,
            market: leg.market,
            selection: leg.selection,
            odds: leg.odds,
            stake: stake,
            potential_return: potentialReturn,
            profit_if_wins: potentialReturn - stake
          };
        });
        totalStake = stakes.reduce((sum, s) => sum + s.stake, 0);
        expectedProfit = stakes.reduce((sum, s) => sum + s.profit_if_wins, 0) / stakes.length;
      }

      const response = {
        stakes: stakes,
        total_stake: totalStake,
        expected_profit: expectedProfit,
        profit_margin: surebet.profit_margin,
        risk: {
          max_loss: method === 'EQUAL_STAKES' ? bankroll - expectedProfit : totalStake,
          volatility: method === 'KELLY_CRITERION' ? 0.15 : 0.05,
          kelly_percentage: method === 'KELLY_CRITERION' ? request.kelly_fraction || 0.25 : 0,
          risk_level: expectedProfit > bankroll * 0.02 ? 'LOW' : 
                     expectedProfit > bankroll * 0.01 ? 'MEDIUM' : 'HIGH'
        }
      };
      
      console.log('[gRPC SureBet Service] Calculated stakes for method:', method);
      callback(null, response);
    } catch (error) {
      console.error('[gRPC SureBet Service] CalculateStakes error:', error);
      callback(error, null);
    }
  },

  StreamSureBets: (call) => {
    try {
      const request = call.request;
      console.log('[gRPC SureBet Service] StreamSureBets started for:', request);
      
      // Send initial data
      mockSureBets.forEach(surebet => {
        if (!request.sport || surebet.sport.toLowerCase() === request.sport.toLowerCase()) {
          if (!request.min_profit || surebet.profit_margin >= request.min_profit) {
            call.write({
              type: 'CREATED',
              surebet: surebet,
              timestamp: Date.now()
            });
          }
        }
      });

      // Simulate real-time updates every 10 seconds
      const updateInterval = setInterval(() => {
        const randomSurebet = mockSureBets[Math.floor(Math.random() * mockSureBets.length)];
        
        // Simulate odds change
        randomSurebet.legs.forEach(leg => {
          leg.odds += (Math.random() - 0.5) * 0.2;
          leg.odds = Math.max(1.1, Math.round(leg.odds * 100) / 100);
          leg.implied_probability = 100 / leg.odds;
          leg.last_updated = Date.now();
        });
        
        // Recalculate profit margin
        const totalImplied = randomSurebet.legs.reduce((sum, leg) => sum + leg.implied_probability, 0);
        randomSurebet.profit_margin = Math.max(0, (100 - totalImplied));
        
        if (!request.sport || randomSurebet.sport.toLowerCase() === request.sport.toLowerCase()) {
          if (!request.min_profit || randomSurebet.profit_margin >= request.min_profit) {
            call.write({
              type: 'ODDS_CHANGED',
              surebet: randomSurebet,
              timestamp: Date.now()
            });
          }
        }
      }, 10000);

      // Handle client disconnect
      call.on('cancelled', () => {
        console.log('[gRPC SureBet Service] StreamSureBets cancelled');
        clearInterval(updateInterval);
      });

      call.on('error', (error) => {
        console.error('[gRPC SureBet Service] StreamSureBets error:', error);
        clearInterval(updateInterval);
      });
      
    } catch (error) {
      console.error('[gRPC SureBet Service] StreamSureBets setup error:', error);
    }
  },

  GetSureBetById: (call, callback) => {
    try {
      const request = call.request;
      console.log('[gRPC SureBet Service] GetSureBetById request:', request.id);
      
      const surebet = mockSureBets.find(sb => sb.id === request.id);
      
      const response = {
        surebet: surebet || null,
        found: !!surebet
      };
      
      callback(null, response);
    } catch (error) {
      console.error('[gRPC SureBet Service] GetSureBetById error:', error);
      callback(error, null);
    }
  },

  HealthCheck: (call, callback) => {
    try {
      console.log('[gRPC SureBet Service] HealthCheck requested');
      
      const response = {
        status: 'SERVING',
        message: 'SureBet service is healthy',
        timestamp: Date.now(),
        dependencies: [
          {
            name: 'odds_api',
            status: 'SERVING',
            response_time_ms: 150,
            version: '1.0.0'
          },
          {
            name: 'betfair_api',
            status: 'SERVING',
            response_time_ms: 200,
            version: '1.0.0'
          },
          {
            name: 'pinnacle_api',
            status: 'DEGRADED',
            response_time_ms: 800,
            version: '1.0.0'
          }
        ]
      };
      
      callback(null, response);
    } catch (error) {
      console.error('[gRPC SureBet Service] HealthCheck error:', error);
      callback(error, null);
    }
  }
};

// Create and start gRPC server
export function createSureBetGrpcServer(port: number = 50051): grpc.Server {
  const server = new grpc.Server();
  
  server.addService(proto.surebet.SureBetService.service, sureBetServiceImpl);
  
  const serverCredentials = grpc.ServerCredentials.createInsecure();
  
  server.bindAsync(`0.0.0.0:${port}`, serverCredentials, (error, port) => {
    if (error) {
      console.error('[gRPC SureBet Service] Failed to start server:', error);
      return;
    }
    
    console.log(`[gRPC SureBet Service] Server running on port ${port}`);
    server.start();
  });
  
  return server;
}

// Export for testing
export { sureBetServiceImpl };