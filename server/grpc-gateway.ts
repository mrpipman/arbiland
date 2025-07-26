import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';

// gRPC Client Gateway for API Gateway pattern
export class GrpcGateway {
  private sureBetClient: any;
  private notificationClient: any;
  private sureBetService: any;
  private notificationService: any;

  constructor() {
    this.initializeClients();
  }

  private initializeClients() {
    // Load SureBet service proto
    const sureBetProtoPath = path.join(process.cwd(), 'proto', 'surebet.proto');
    const sureBetPackageDefinition = protoLoader.loadSync(sureBetProtoPath, {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true,
    });
    const sureBetProto = grpc.loadPackageDefinition(sureBetPackageDefinition) as any;

    // Load Notification service proto
    const notificationProtoPath = path.join(process.cwd(), 'proto', 'notification.proto');
    const notificationPackageDefinition = protoLoader.loadSync(notificationProtoPath, {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true,
    });
    const notificationProto = grpc.loadPackageDefinition(notificationPackageDefinition) as any;

    // Create gRPC clients
    const clientCredentials = grpc.credentials.createInsecure();
    
    this.sureBetClient = new sureBetProto.surebet.SureBetService(
      'localhost:50051',
      clientCredentials
    );

    this.notificationClient = new notificationProto.notification.NotificationService(
      'localhost:50052',
      clientCredentials
    );

    console.log('[gRPC Gateway] Initialized clients for SureBet and Notification services');
  }

  // SureBet service methods
  async getSureBets(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.sureBetClient.GetSureBets(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] GetSureBets error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async calculateStakes(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.sureBetClient.CalculateStakes(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] CalculateStakes error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async getSureBetById(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.sureBetClient.GetSureBetById(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] GetSureBetById error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  // Create streaming connection for SureBets
  streamSureBets(request: any, onData: (data: any) => void, onError: (error: any) => void): any {
    try {
      const stream = this.sureBetClient.StreamSureBets(request);
      
      stream.on('data', (data: any) => {
        console.log('[gRPC Gateway] Received SureBet stream data:', data.type);
        onData(data);
      });

      stream.on('error', (error: any) => {
        console.error('[gRPC Gateway] SureBet stream error:', error);
        onError(error);
      });

      stream.on('end', () => {
        console.log('[gRPC Gateway] SureBet stream ended');
      });

      return stream;
    } catch (error) {
      console.error('[gRPC Gateway] StreamSureBets setup error:', error);
      onError(error);
    }
  }

  // Notification service methods
  async sendNotification(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.notificationClient.SendNotification(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] SendNotification error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async sendBulkNotifications(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.notificationClient.SendBulkNotifications(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] SendBulkNotifications error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async getUserPreferences(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.notificationClient.GetUserPreferences(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] GetUserPreferences error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async updatePreferences(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.notificationClient.UpdatePreferences(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] UpdatePreferences error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async getNotificationHistory(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.notificationClient.GetNotificationHistory(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] GetNotificationHistory error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async getNotificationAnalytics(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.notificationClient.GetAnalytics(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] GetAnalytics error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async testNotification(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.notificationClient.TestNotification(request, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] TestNotification error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  // Health check methods
  async checkSureBetHealth(): Promise<any> {
    return new Promise((resolve, reject) => {
      this.sureBetClient.HealthCheck({service: 'surebet'}, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] SureBet health check error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  async checkNotificationHealth(): Promise<any> {
    return new Promise((resolve, reject) => {
      this.notificationClient.HealthCheck({service: 'notification'}, (error: any, response: any) => {
        if (error) {
          console.error('[gRPC Gateway] Notification health check error:', error);
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  // Utility method to check all services health
  async checkAllServicesHealth(): Promise<{[service: string]: any}> {
    const results: {[service: string]: any} = {};

    try {
      results.surebet = await this.checkSureBetHealth();
    } catch (error) {
      results.surebet = { status: 'NOT_SERVING', error: error instanceof Error ? error.message : 'Unknown error' };
    }

    try {
      results.notification = await this.checkNotificationHealth();
    } catch (error) {
      results.notification = { status: 'NOT_SERVING', error: error instanceof Error ? error.message : 'Unknown error' };
    }

    return results;
  }

  // Graceful shutdown
  close() {
    if (this.sureBetClient) {
      this.sureBetClient.close();
    }
    if (this.notificationClient) {
      this.notificationClient.close();
    }
    console.log('[gRPC Gateway] Clients closed');
  }
}

// Singleton instance
let grpcGateway: GrpcGateway | null = null;

export function getGrpcGateway(): GrpcGateway {
  if (!grpcGateway) {
    grpcGateway = new GrpcGateway();
  }
  return grpcGateway;
}

export function closeGrpcGateway() {
  if (grpcGateway) {
    grpcGateway.close();
    grpcGateway = null;
  }
}