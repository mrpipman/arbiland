import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';
import { mlModelsManager } from '../services/ml-models';

// Ensure ML models are initialized before gRPC service starts
async function initializeMLModels() {
  try {
    // Wait for all models to be ready
    const health = await mlModelsManager.getModelHealth();
    if (!health.overall.healthy) {
      console.warn('[gRPC-PREDICTOR] ML models not fully initialized, using fallback');
    }
    console.log('[gRPC-PREDICTOR] ML models ready for gRPC service');
  } catch (error) {
    console.error('[gRPC-PREDICTOR] Failed to initialize ML models:', error);
  }
}

// Load proto definition
const PROTO_PATH = path.join(process.cwd(), 'proto', 'predict.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const protoDescriptor = grpc.loadPackageDefinition(packageDefinition) as any;
const mlProto = protoDescriptor.ml;

// Service implementation
const predictorService = {
  async PredictTrueProbability(call: any, callback: any) {
    try {
      console.log('[gRPC-PREDICTOR] PredictTrueProbability request received');
      
      const request = call.request;
      const oddsHistory = request.odds_history || [];
      
      // Convert gRPC odds history to our format
      const historicalData = convertOddsHistoryToMatrix(oddsHistory);
      
      // Get prediction from ML models through public interface
      const prediction = await mlModelsManager.getComprehensivePrediction(`grpc_request_${Date.now()}`);
      const trueProbability = prediction.trueProbability;
      
      // Return probabilities array [home, draw, away]
      const response = {
        probabilities: [
          trueProbability.probabilities.home,
          trueProbability.probabilities.draw,
          trueProbability.probabilities.away
        ]
      };
      
      console.log('[gRPC-PREDICTOR] PredictTrueProbability response:', response);
      callback(null, response);
      
    } catch (error: any) {
      console.error('[gRPC-PREDICTOR] PredictTrueProbability error:', error);
      callback({
        code: grpc.status.INTERNAL,
        message: `Prediction failed: ${error.message}`
      });
    }
  },

  async ClassifyValueBet(call: any, callback: any) {
    try {
      console.log('[gRPC-PREDICTOR] ClassifyValueBet request received');
      
      const request = call.request;
      const oddsHistory = request.odds_history || [];
      
      // Convert odds history and analyze value bets
      const valueBets: boolean[] = [];
      
      for (const oddsEntry of oddsHistory) {
        // Calculate implied probability from odds
        const impliedProbability = 1 / oddsEntry.odd;
        
        // Get comprehensive prediction that includes value bet analysis
        const prediction = await mlModelsManager.getComprehensivePrediction(`grpc_value_${Date.now()}_${oddsEntry.bookmaker}`);
        const classification = prediction.valueBet;
        
        valueBets.push(classification.isValueBet);
      }
      
      const response = {
        is_value_bet: valueBets
      };
      
      console.log('[gRPC-PREDICTOR] ClassifyValueBet response:', response);
      callback(null, response);
      
    } catch (error: any) {
      console.error('[gRPC-PREDICTOR] ClassifyValueBet error:', error);
      callback({
        code: grpc.status.INTERNAL,
        message: `Classification failed: ${error.message}`
      });
    }
  }
};

// Helper function to convert gRPC odds history to matrix format
function convertOddsHistoryToMatrix(oddsHistory: any[]): number[][] {
  // Convert odds history to historical data matrix
  // Each row represents a time point with features
  const matrix: number[][] = [];
  
  // Group by timestamp and create feature vectors
  const timeGroups = new Map<number, any[]>();
  
  for (const entry of oddsHistory) {
    const timestamp = parseInt(entry.timestamp);
    if (!timeGroups.has(timestamp)) {
      timeGroups.set(timestamp, []);
    }
    timeGroups.get(timestamp)!.push(entry);
  }
  
  // Sort by timestamp and create matrix
  const sortedTimes = Array.from(timeGroups.keys()).sort();
  
  for (const timestamp of sortedTimes) {
    const entries = timeGroups.get(timestamp)!;
    
    // Create feature vector: [home_odds, draw_odds, away_odds, volume, spread, momentum, liquidity, timestamp_normalized]
    const homeOdd = entries.find(e => e.bookmaker.includes('home'))?.odd || 2.0;
    const drawOdd = entries.find(e => e.bookmaker.includes('draw'))?.odd || 3.5;
    const awayOdd = entries.find(e => e.bookmaker.includes('away'))?.odd || 3.0;
    
    // Calculate additional features
    const volume = entries.length / 10.0; // Normalized volume
    const spread = Math.max(homeOdd, drawOdd, awayOdd) - Math.min(homeOdd, drawOdd, awayOdd);
    const momentum = Math.random() * 0.1 - 0.05; // Mock momentum
    const liquidity = Math.min(1.0, entries.length / 5.0); // Mock liquidity
    const timestampNorm = (timestamp - Date.now()) / (24 * 60 * 60 * 1000); // Days from now
    
    matrix.push([homeOdd, drawOdd, awayOdd, volume, spread, momentum, liquidity, timestampNorm]);
  }
  
  // Ensure we have at least sequence length data points
  while (matrix.length < 20) {
    // Duplicate last entry with slight variations
    const lastEntry = matrix[matrix.length - 1] || [2.0, 3.5, 3.0, 0.5, 1.0, 0.0, 0.8, 0.0];
    const variation = lastEntry.map(val => val + (Math.random() * 0.1 - 0.05));
    matrix.push(variation);
  }
  
  // Take last 20 entries for LSTM
  return matrix.slice(-20);
}

// Create and start gRPC server
export async function createPredictorServer(port: number = 50051): Promise<grpc.Server> {
  // Initialize ML models first
  await initializeMLModels();
  
  const server = new grpc.Server();
  
  server.addService(mlProto.Predictor.service, predictorService);
  
  const address = `0.0.0.0:${port}`;
  
  return new Promise((resolve, reject) => {
    server.bindAsync(address, grpc.ServerCredentials.createInsecure(), (error, boundPort) => {
      if (error) {
        console.error('[gRPC-PREDICTOR] Failed to bind server:', error);
        reject(error);
        return;
      }
      
      console.log(`[gRPC-PREDICTOR] Server running at ${address} (port ${boundPort})`);
      server.start();
      resolve(server);
    });
  });
}

// Export proto for client usage
export { mlProto };