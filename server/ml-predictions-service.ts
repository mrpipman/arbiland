import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';

// ML Predictions gRPC Client for Python server
export class MLPredictionsService {
  private client: any;
  private isConnected: boolean = false;

  constructor() {
    this.initializeClient();
  }

  private async initializeClient() {
    try {
      // Load proto definition
      const PROTO_PATH = path.join(process.cwd(), 'proto', 'predict.proto');
      
      const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true,
      });

      const proto = grpc.loadPackageDefinition(packageDefinition) as any;
      
      // Connect to Python gRPC server on port 50052
      this.client = new proto.predictor.Predictor('localhost:50052', grpc.credentials.createInsecure());
      
      // Test connection
      await this.testConnection();
      
      console.log('[ML Predictions] Successfully connected to Python gRPC server on port 50052');
      this.isConnected = true;
      
    } catch (error) {
      console.error('[ML Predictions] Failed to initialize gRPC client:', error);
      this.isConnected = false;
    }
  }

  private async testConnection(): Promise<boolean> {
    return new Promise((resolve, reject) => {
      // Simple health check call
      const deadline = new Date();
      deadline.setSeconds(deadline.getSeconds() + 5);
      
      this.client.waitForReady(deadline, (error: any) => {
        if (error) {
          reject(error);
        } else {
          resolve(true);
        }
      });
    });
  }

  // Get ML predictions for betting opportunities
  async getPredictions(oddsHistory: any[]): Promise<{
    probabilities: number[],
    confidence: number,
    model_accuracy: number,
    predictions_count: number
  }> {
    if (!this.isConnected) {
      throw new Error('ML Predictions service not connected');
    }

    return new Promise((resolve, reject) => {
      const request = { odds_history: oddsHistory };
      
      this.client.PredictTrueProbability(request, (error: any, response: any) => {
        if (error) {
          console.error('[ML Predictions] gRPC call failed:', error);
          reject(error);
        } else {
          resolve({
            probabilities: response.probabilities || [],
            confidence: response.confidence || 0,
            model_accuracy: response.model_accuracy || 0,
            predictions_count: response.predictions_count || 0
          });
        }
      });
    });
  }

  // Get value betting suggestions
  async getValueBets(matches: any[]): Promise<any[]> {
    if (!this.isConnected) {
      return []; // Return empty if not connected
    }

    try {
      const predictions = await Promise.all(
        matches.map(async (match) => {
          try {
            const oddsData = match.bookmakers?.map((bm: any) => ({
              bookmaker: bm.name,
              odd: bm.odds?.[0] || 2.0,
              timestamp: Date.now()
            })) || [];

            const result = await this.getPredictions(oddsData);
            
            return {
              match_id: match.id,
              sport: match.sport,
              teams: match.teams,
              predicted_probability: result.probabilities[0] || 0.5,
              confidence: result.confidence,
              value_score: this.calculateValueScore(result.probabilities[0] || 0.5, match.best_odds || 2.0),
              recommendation: result.confidence > 0.7 ? 'strong_buy' : 'hold'
            };
          } catch (error) {
            console.error(`[ML Predictions] Error processing match ${match.id}:`, error);
            return null;
          }
        })
      );

      return predictions.filter(p => p !== null);
    } catch (error) {
      console.error('[ML Predictions] Error getting value bets:', error);
      return [];
    }
  }

  // Calculate value score based on probability vs odds
  private calculateValueScore(probability: number, odds: number): number {
    const impliedProbability = 1 / odds;
    const edge = probability - impliedProbability;
    return Math.max(0, edge * 100); // Return percentage edge
  }

  // Check service health
  async healthCheck(): Promise<{ status: string, latency?: number }> {
    if (!this.isConnected) {
      return { status: 'NOT_SERVING' };
    }

    try {
      const start = Date.now();
      await this.testConnection();
      const latency = Date.now() - start;
      
      return { status: 'SERVING', latency };
    } catch (error) {
      return { status: 'NOT_SERVING' };
    }
  }

  // Disconnect from gRPC server
  disconnect() {
    if (this.client) {
      this.client.close();
      this.isConnected = false;
      console.log('[ML Predictions] Disconnected from gRPC server');
    }
  }
}

// Singleton instance
let mlService: MLPredictionsService | null = null;

export function getMLPredictionsService(): MLPredictionsService {
  if (!mlService) {
    mlService = new MLPredictionsService();
  }
  return mlService;
}

export function disconnectMLService() {
  if (mlService) {
    mlService.disconnect();
    mlService = null;
  }
}