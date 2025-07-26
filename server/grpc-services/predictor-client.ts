import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';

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

export class PredictorClient {
  private client: any;
  private isConnected: boolean = false;

  constructor(serverAddress: string = 'localhost:50051') {
    this.client = new mlProto.Predictor(
      serverAddress,
      grpc.credentials.createInsecure()
    );
    
    // Test connection
    this.testConnection();
  }

  private async testConnection(): Promise<void> {
    return new Promise((resolve) => {
      this.client.waitForReady(Date.now() + 5000, (error: any) => {
        if (error) {
          console.log('[gRPC-CLIENT] Connection failed:', error.message);
          this.isConnected = false;
        } else {
          console.log('[gRPC-CLIENT] Connected to Predictor service');
          this.isConnected = true;
        }
        resolve();
      });
    });
  }

  async predictTrueProbability(oddsHistory: OddsHistoryEntry[]): Promise<{
    probabilities: number[];
    success: boolean;
    error?: string;
  }> {
    if (!this.isConnected) {
      return {
        probabilities: [],
        success: false,
        error: 'gRPC service not available'
      };
    }

    return new Promise((resolve) => {
      const request = {
        odds_history: oddsHistory.map(entry => ({
          bookmaker: entry.bookmaker,
          odd: entry.odd,
          timestamp: entry.timestamp.toString()
        }))
      };

      this.client.PredictTrueProbability(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC-CLIENT] PredictTrueProbability error:', error);
          resolve({
            probabilities: [],
            success: false,
            error: error.message
          });
        } else {
          resolve({
            probabilities: response.probabilities || [],
            success: true
          });
        }
      });
    });
  }

  async classifyValueBet(oddsHistory: OddsHistoryEntry[]): Promise<{
    isValueBet: boolean[];
    success: boolean;
    error?: string;
  }> {
    if (!this.isConnected) {
      return {
        isValueBet: [],
        success: false,
        error: 'gRPC service not available'
      };
    }

    return new Promise((resolve) => {
      const request = {
        odds_history: oddsHistory.map(entry => ({
          bookmaker: entry.bookmaker,
          odd: entry.odd,
          timestamp: entry.timestamp.toString()
        }))
      };

      this.client.ClassifyValueBet(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC-CLIENT] ClassifyValueBet error:', error);
          resolve({
            isValueBet: [],
            success: false,
            error: error.message
          });
        } else {
          resolve({
            isValueBet: response.is_value_bet || [],
            success: true
          });
        }
      });
    });
  }

  async checkHealth(): Promise<{
    healthy: boolean;
    status: string;
  }> {
    await this.testConnection();
    
    return {
      healthy: this.isConnected,
      status: this.isConnected ? 'Connected to gRPC service' : 'gRPC service unavailable'
    };
  }

  close(): void {
    if (this.client) {
      this.client.close();
      this.isConnected = false;
      console.log('[gRPC-CLIENT] Connection closed');
    }
  }
}

export interface OddsHistoryEntry {
  bookmaker: string;
  odd: number;
  timestamp: number;
}

// Singleton instance
let predictorClient: PredictorClient | null = null;

export function getPredictorClient(): PredictorClient {
  if (!predictorClient) {
    predictorClient = new PredictorClient();
  }
  return predictorClient;
}