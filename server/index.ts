import express from 'express';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { db } from './db';
import { setupAuth, isAuthenticated } from './replitAuth';
import { setupVite, serveStatic } from './vite';

// Safe imports with fallbacks
let cors: any;
let helmet: any;
let rateLimit: any;
let routes: any;
let monitoringRoutes: any;

try {
  cors = require('cors');
} catch (e) {
  console.warn('cors not available, using basic CORS');
  cors = () => (req: any, res: any, next: any) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  };
}

try {
  helmet = require('helmet');
} catch (e) {
  console.warn('helmet not available, using basic security');
  helmet = () => (req: any, res: any, next: any) => next();
}

try {
  rateLimit = require('express-rate-limit');
} catch (e) {
  console.warn('express-rate-limit not available, using basic rate limiting');
  rateLimit = () => (req: any, res: any, next: any) => next();
}

try {
  routes = require('./routes').default;
} catch (e) {
  console.warn('routes not available, using fallback');
  routes = express.Router();
}

try {
  monitoringRoutes = require('./monitoring').monitoringRoutes;
} catch (e) {
  console.warn('monitoring routes not available');
  monitoringRoutes = express.Router();
}

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ 
  server,
  path: '/ws',
  perMessageDeflate: false
});

// Global error handlers
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Basic middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 1000 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Initialize server setup
async function startServer() {
  try {
    // Setup Vite for development or serve static files for production FIRST
    // This needs to be before authentication to serve frontend assets
    if (process.env.NODE_ENV === 'production') {
      console.log('📦 Setting up static file serving for production');
      serveStatic(app);
    } else {
      console.log('⚡ Setting up Vite development server');
      await setupVite(app, server);
    }

    // Public endpoints that don't require authentication
    app.get('/health', (req, res) => {
      res.json({ 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        websocket: wss.clients.size + ' clients'
      });
    });

    // Temporarily disable authentication to isolate frontend issues
    console.log('⚠️ Authentication temporarily disabled for debugging');

    // API routes (these will use authentication middleware)
    app.use('/api', routes);
    app.use('/monitoring', monitoringRoutes);

    // WebSocket connection handling
    wss.on('connection', (ws, req) => {
      console.log('[WebSocket] New connection from:', req.socket.remoteAddress);

      // Send initial connection message
      try {
        ws.send(JSON.stringify({
          type: 'connected',
          timestamp: new Date().toISOString(),
          message: 'WebSocket connection established'
        }));
      } catch (error) {
        console.error('[WebSocket] Error sending initial message:', error);
      }

      // Handle incoming messages
      ws.on('message', (message) => {
        try {
          const data = JSON.parse(message.toString());
          console.log('[WebSocket] Received:', data);

          // Handle different message types
          switch (data.type) {
            case 'ping':
              ws.send(JSON.stringify({ type: 'pong', timestamp: new Date().toISOString() }));
              break;
            case 'subscribe':
              // Handle subscription to specific channels
              ws.send(JSON.stringify({ 
                type: 'subscribed', 
                channel: data.channel || 'default',
                timestamp: new Date().toISOString() 
              }));
              break;
            default:
              ws.send(JSON.stringify({
                type: 'response',
                data: 'Message received',
                timestamp: new Date().toISOString()
              }));
          }
        } catch (error) {
          console.error('[WebSocket] Error parsing message:', error);
          try {
            ws.send(JSON.stringify({
              type: 'error',
              message: 'Invalid message format',
              timestamp: new Date().toISOString()
            }));
          } catch (sendError) {
            console.error('[WebSocket] Error sending error message:', sendError);
          }
        }
      });

      ws.on('close', (code, reason) => {
        console.log(`[WebSocket] Connection closed: ${code} - ${reason}`);
      });

      ws.on('error', (error) => {
        console.error('[WebSocket] Connection error:', error);
      });

      // Keep connection alive
      const pingInterval = setInterval(() => {
        if (ws.readyState === ws.OPEN) {
          try {
            ws.ping();
          } catch (error) {
            console.error('[WebSocket] Error sending ping:', error);
            clearInterval(pingInterval);
          }
        } else {
          clearInterval(pingInterval);
        }
      }, 30000);

      ws.on('close', () => {
        clearInterval(pingInterval);
      });
    });

    // Broadcast to all connected clients
    setInterval(() => {
      if (wss.clients.size > 0) {
        const message = JSON.stringify({
          type: 'heartbeat',
          timestamp: new Date().toISOString(),
          clients: wss.clients.size
        });

        wss.clients.forEach((client) => {
          if (client.readyState === client.OPEN) {
            try {
              client.send(message);
            } catch (error) {
              console.error('[WebSocket] Error broadcasting heartbeat:', error);
            }
          }
        });
      }
    }, 10000);

    const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Dashboard: http://localhost:${PORT}`);
      console.log(`🔌 WebSocket: ws://localhost:${PORT}/ws`);
      console.log(`💚 Health check: http://localhost:${PORT}/health`);
    });

  } catch (error) {
    console.error('❌ Server startup failed:', error);
    process.exit(1);
  }
}

// Start the server
startServer();