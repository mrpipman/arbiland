import express from "express";
import { Request, Response } from "express";

// Server-side monitoring and metrics collection
export class MonitoringService {
  private metrics: Map<string, any> = new Map();
  private startTime = Date.now();

  constructor() {
    this.initializeMetrics();
  }

  private initializeMetrics() {
    // Initialize core metrics
    this.metrics.set('requests_total', 0);
    this.metrics.set('requests_errors', 0);
    this.metrics.set('response_times', []);
    this.metrics.set('active_connections', 0);
    this.metrics.set('database_queries', 0);
    this.metrics.set('cache_hits', 0);
    this.metrics.set('cache_misses', 0);
  }

  // Middleware to track request metrics
  requestMetrics() {
    return (req: Request, res: Response, next: express.NextFunction) => {
      const startTime = Date.now();
      
      // Increment total requests
      this.incrementMetric('requests_total');
      this.incrementMetric('active_connections');

      // Track response
      res.on('finish', () => {
        const duration = Date.now() - startTime;
        const responseTimes = this.metrics.get('response_times') || [];
        responseTimes.push(duration);
        
        // Keep only last 1000 response times
        if (responseTimes.length > 1000) {
          responseTimes.shift();
        }
        this.metrics.set('response_times', responseTimes);

        // Track errors
        if (res.statusCode >= 400) {
          this.incrementMetric('requests_errors');
        }

        this.decrementMetric('active_connections');
      });

      next();
    };
  }

  // Business metrics tracking
  trackBusinessMetric(metric: string, value: number, tags?: Record<string, string>) {
    const key = `business_${metric}`;
    const existing = this.metrics.get(key) || [];
    existing.push({
      value,
      timestamp: Date.now(),
      tags
    });
    
    // Keep last 1000 entries
    if (existing.length > 1000) {
      existing.shift();
    }
    
    this.metrics.set(key, existing);
    
    // Log for external monitoring systems
    console.log(`[BUSINESS-METRIC] ${metric}: ${value}`, tags);
  }

  // System health check
  getHealthStatus() {
    const memUsage = process.memoryUsage();
    const uptime = Date.now() - this.startTime;
    const responseTimes = this.metrics.get('response_times') || [];
    
    const avgResponseTime = responseTimes.length > 0 
      ? responseTimes.reduce((a: number, b: number) => a + b, 0) / responseTimes.length 
      : 0;

    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(uptime / 1000),
      memory: {
        used: Math.round(memUsage.heapUsed / 1024 / 1024),
        total: Math.round(memUsage.heapTotal / 1024 / 1024),
        rss: Math.round(memUsage.rss / 1024 / 1024)
      },
      metrics: {
        requests_total: this.metrics.get('requests_total'),
        requests_errors: this.metrics.get('requests_errors'),
        active_connections: this.metrics.get('active_connections'),
        avg_response_time: Math.round(avgResponseTime),
        error_rate: this.getErrorRate()
      },
      environment: {
        node_version: process.version,
        platform: process.platform,
        env: process.env.NODE_ENV
      }
    };
  }

  // Prometheus-style metrics endpoint
  getPrometheusMetrics() {
    const responseTimes = this.metrics.get('response_times') || [];
    const avgResponseTime = responseTimes.length > 0 
      ? responseTimes.reduce((a: number, b: number) => a + b, 0) / responseTimes.length 
      : 0;

    return `
# HELP http_requests_total Total number of HTTP requests
# TYPE http_requests_total counter
http_requests_total ${this.metrics.get('requests_total')}

# HELP http_requests_errors_total Total number of HTTP errors
# TYPE http_requests_errors_total counter
http_requests_errors_total ${this.metrics.get('requests_errors')}

# HELP http_request_duration_ms Average HTTP request duration
# TYPE http_request_duration_ms gauge
http_request_duration_ms ${avgResponseTime}

# HELP active_connections Current active connections
# TYPE active_connections gauge
active_connections ${this.metrics.get('active_connections')}

# HELP nodejs_memory_heap_used_bytes Node.js heap memory used
# TYPE nodejs_memory_heap_used_bytes gauge
nodejs_memory_heap_used_bytes ${process.memoryUsage().heapUsed}

# HELP nodejs_uptime_seconds Node.js uptime
# TYPE nodejs_uptime_seconds gauge
nodejs_uptime_seconds ${Math.floor((Date.now() - this.startTime) / 1000)}
    `.trim();
  }

  private incrementMetric(key: string) {
    this.metrics.set(key, (this.metrics.get(key) || 0) + 1);
  }

  private decrementMetric(key: string) {
    this.metrics.set(key, Math.max(0, (this.metrics.get(key) || 0) - 1));
  }

  private getErrorRate(): number {
    const total = this.metrics.get('requests_total') || 0;
    const errors = this.metrics.get('requests_errors') || 0;
    return total > 0 ? Math.round((errors / total) * 100) : 0;
  }
}

// Uptime monitoring integration
export const setupUptimeMonitoring = () => {
  if (process.env.UPTIMEROBOT_API_KEY && process.env.PRODUCTION_URL) {
    // Register with UptimeRobot
    const payload = {
      api_key: process.env.UPTIMEROBOT_API_KEY,
      format: 'json',
      type: 1, // HTTP(s)
      url: process.env.PRODUCTION_URL,
      friendly_name: 'TaskFlow PWA',
      interval: 300, // 5 minutes
      keyword_type: 1,
      keyword_value: 'healthy'
    };

    fetch('https://api.uptimerobot.com/v2/newMonitor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(payload as any)
    }).catch(console.error);
  }
};

// Error reporting to external services
export const reportError = (error: Error, context?: Record<string, any>) => {
  const errorReport = {
    message: error.message,
    stack: error.stack,
    timestamp: new Date().toISOString(),
    context,
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version
  };

  // Log locally
  console.error('[ERROR-REPORT]', errorReport);

  // Send to external monitoring (Sentry would be handled client-side)
  if (process.env.ERROR_REPORTING_WEBHOOK) {
    fetch(process.env.ERROR_REPORTING_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(errorReport)
    }).catch(console.error);
  }
};

// Performance monitoring
export const trackPerformance = (operation: string, duration: number, metadata?: any) => {
  const perfData = {
    operation,
    duration,
    timestamp: Date.now(),
    metadata
  };

  // Log slow operations
  if (duration > 1000) {
    console.warn(`[SLOW-OPERATION] ${operation} took ${duration}ms`, metadata);
  }

  // Track in metrics
  const key = `performance_${operation}`;
  const existing = monitoring.metrics.get(key) || [];
  existing.push(perfData);
  
  if (existing.length > 100) {
    existing.shift();
  }
  
  monitoring.metrics.set(key, existing);
};

// Create singleton instance
export const monitoring = new MonitoringService();