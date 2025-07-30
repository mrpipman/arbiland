import { Request, Response } from 'express';
import os from 'os';

// Comprehensive Health Monitoring System
export class HealthMonitoringService {
  private startTime: number;
  private requestCount: number = 0;
  private errorCount: number = 0;

  constructor() {
    this.startTime = Date.now();
    console.log('[Health Monitor] Service initialized');
  }

  // Increment request counter
  incrementRequests() {
    this.requestCount++;
  }

  // Increment error counter
  incrementErrors() {
    this.errorCount++;
  }

  // Get system metrics
  getSystemMetrics() {
    const uptime = process.uptime();
    const memoryUsage = process.memoryUsage();
    const cpuUsage = process.cpuUsage();
    
    return {
      uptime_seconds: Math.floor(uptime),
      uptime_human: this.formatUptime(uptime),
      memory: {
        rss_mb: Math.round(memoryUsage.rss / 1024 / 1024),
        heap_used_mb: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        heap_total_mb: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        external_mb: Math.round(memoryUsage.external / 1024 / 1024)
      },
      cpu: {
        user_microseconds: cpuUsage.user,
        system_microseconds: cpuUsage.system
      },
      system: {
        platform: os.platform(),
        arch: os.arch(),
        node_version: process.version,
        total_memory_mb: Math.round(os.totalmem() / 1024 / 1024),
        free_memory_mb: Math.round(os.freemem() / 1024 / 1024),
        cpu_count: os.cpus().length,
        load_average: os.loadavg()
      }
    };
  }

  // Get application metrics
  getApplicationMetrics() {
    const errorRate = this.requestCount > 0 ? (this.errorCount / this.requestCount * 100) : 0;
    
    return {
      requests_total: this.requestCount,
      errors_total: this.errorCount,
      error_rate_percentage: parseFloat(errorRate.toFixed(2)),
      service_start_time: new Date(this.startTime).toISOString(),
      uptime_ms: Date.now() - this.startTime
    };
  }

  // Check database connectivity
  async checkDatabase(): Promise<{status: string, latency_ms?: number, error?: string}> {
    try {
      const storage = await import('./storage');
      const start = Date.now();
      
      // Simple health check via storage layer
      if (storage.storage && typeof storage.storage.getAllUsers === 'function') {
        await storage.storage.getAllUsers();
      }
      
      const latency = Date.now() - start;
      return {
        status: 'healthy',
        latency_ms: latency
      };
      
    } catch (error) {
      console.error('[Health Monitor] Database check failed:', error);
      return {
        status: 'degraded',
        error: error instanceof Error ? error.message : 'Database connection issue'
      };
    }
  }

  // Check external services
  async checkExternalServices(): Promise<{
    external_apis: any,
    ml_service: any,
    grpc_services: any
  }> {
    try {
      // Check external APIs
      const { getExternalAPIIntegration } = await import('./external-api-integration');
      const externalAPI = getExternalAPIIntegration();
      const externalHealth = await externalAPI.healthCheck();

      // Check ML service (with fallback)
      let mlHealth = { status: 'not_configured' };
      try {
        const { getMLPredictionsService } = await import('./ml-predictions-service');
        const mlService = getMLPredictionsService();
        mlHealth = await mlService.healthCheck();
      } catch (error) {
        mlHealth = { status: 'error', error: 'ML service not available' };
      }

      // Check gRPC services (with fallback)
      let grpcHealth = { status: 'not_configured' };
      try {
        const { getGrpcIntegration } = await import('./grpc-integration');
        const grpcIntegration = getGrpcIntegration();
        grpcHealth = await grpcIntegration.healthCheck();
      } catch (error) {
        grpcHealth = { status: 'error', error: 'gRPC services not available' };
      }

      return {
        external_apis: externalHealth,
        ml_service: mlHealth,
        grpc_services: grpcHealth
      };
      
    } catch (error) {
      console.error('[Health Monitor] External services check failed:', error);
      return {
        external_apis: { status: 'error' },
        ml_service: { status: 'error' },
        grpc_services: { status: 'error' }
      };
    }
  }

  // Comprehensive health check
  async getFullHealthReport(): Promise<{
    status: string,
    timestamp: string,
    system: any,
    application: any,
    database: any,
    external_services: any,
    overall_health: string
  }> {
    try {
      const [systemMetrics, applicationMetrics, databaseHealth, externalServices] = await Promise.all([
        this.getSystemMetrics(),
        this.getApplicationMetrics(),
        this.checkDatabase(),
        this.checkExternalServices()
      ]);

      // Determine overall health
      let overallHealth = 'healthy';
      if (databaseHealth.status !== 'healthy') {
        overallHealth = 'degraded';
      }
      if (applicationMetrics.error_rate_percentage > 10) {
        overallHealth = 'degraded';
      }

      return {
        status: 'ok',
        timestamp: new Date().toISOString(),
        system: systemMetrics,
        application: applicationMetrics,
        database: databaseHealth,
        external_services: externalServices,
        overall_health: overallHealth
      };
      
    } catch (error) {
      console.error('[Health Monitor] Full health report failed:', error);
      return {
        status: 'error',
        timestamp: new Date().toISOString(),
        system: {},
        application: {},
        database: { status: 'error' },
        external_services: {},
        overall_health: 'unhealthy'
      };
    }
  }

  // Format uptime in human readable format
  private formatUptime(seconds: number): string {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    return `${days}d ${hours}h ${minutes}m ${secs}s`;
  }
}

// Singleton instance
let healthMonitor: HealthMonitoringService | null = null;

export function getHealthMonitor(): HealthMonitoringService {
  if (!healthMonitor) {
    healthMonitor = new HealthMonitoringService();
  }
  return healthMonitor;
}

// Route handlers
export async function handleHealthCheck(req: Request, res: Response) {
  try {
    const monitor = getHealthMonitor();
    const healthReport = await monitor.getFullHealthReport();
    
    // Set appropriate HTTP status based on health
    const statusCode = healthReport.overall_health === 'healthy' ? 200 : 
                      healthReport.overall_health === 'degraded' ? 200 : 503;
    
    res.status(statusCode).json(healthReport);
    
  } catch (error) {
    console.error('Health check failed:', error);
    res.status(503).json({
      status: 'error',
      timestamp: new Date().toISOString(),
      error: 'Health check system failure'
    });
  }
}

export async function handleLivenessCheck(req: Request, res: Response) {
  // Simple liveness check - just return 200 if server is responding
  res.status(200).json({
    status: 'alive',
    timestamp: new Date().toISOString(),
    uptime_seconds: Math.floor(process.uptime())
  });
}

export async function handleReadinessCheck(req: Request, res: Response) {
  try {
    const monitor = getHealthMonitor();
    const databaseHealth = await monitor.checkDatabase();
    
    if (databaseHealth.status === 'healthy') {
      res.status(200).json({
        status: 'ready',
        timestamp: new Date().toISOString(),
        database: databaseHealth
      });
    } else {
      res.status(503).json({
        status: 'not_ready',
        timestamp: new Date().toISOString(),
        database: databaseHealth
      });
    }
    
  } catch (error) {
    console.error('Readiness check failed:', error);
    res.status(503).json({
      status: 'not_ready',
      timestamp: new Date().toISOString(),
      error: 'Readiness check failed'
    });
  }
}