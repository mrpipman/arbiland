import { createPredictorServer } from './predictor-service';
import { getPredictorClient } from './predictor-client';

// gRPC server instance
let grpcServer: any = null;

// Start gRPC service
export async function startGrpcService(): Promise<void> {
  try {
    const port = parseInt(process.env.GRPC_PORT || '50051');
    console.log(`[gRPC-SERVICE] Starting Predictor service on port ${port}...`);
    
    grpcServer = await createPredictorServer(port);
    console.log(`[gRPC-SERVICE] Predictor service started successfully on port ${port}`);
    
  } catch (error: any) {
    console.error('[gRPC-SERVICE] Failed to start gRPC service:', error.message);
    // Don't throw - let the application continue with local models
  }
}

// Stop gRPC service
export function stopGrpcService(): void {
  if (grpcServer) {
    grpcServer.forceShutdown();
    grpcServer = null;
    console.log('[gRPC-SERVICE] gRPC service stopped');
  }
}

// Get gRPC client
export function getGrpcClient() {
  return getPredictorClient();
}

// Auto-start gRPC service in production or when explicitly enabled
if (process.env.NODE_ENV === 'production' || process.env.ENABLE_GRPC === 'true') {
  startGrpcService().catch(error => {
    console.warn('[gRPC-SERVICE] Auto-start failed, continuing with local models:', error.message);
  });
}

export { createPredictorServer, getPredictorClient };