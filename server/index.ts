import express from 'express';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { db } from './db';
import { setupAuth, isAuthenticated } from './replitAuth';
import { setupVite, serveStatic } from './vite';

// Import dependencies directly since they exist
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

let routes: any;
let monitoringRoutes: any;

// Import routes
import { registerRoutes } from './routes-minimal.js';
routes = registerRoutes;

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

// Middleware setup
// Security middleware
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
    // Public endpoints that don't require authentication
    app.get('/health', (req, res) => {
      res.json({ 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        websocket: wss.clients.size + ' clients'
      });
    });

    // Setup authentication for API routes only
    try {
      await setupAuth(app);
      console.log('✓ Authentication setup complete');
    } catch (error) {
      console.error('❌ Authentication setup failed:', error);
      console.log('⚠️ Continuing without authentication...');
    }

    // Setup API routes BEFORE Vite setup
    if (typeof routes === 'function') {
      await routes(app);
      console.log('✓ API routes registered');
    } else {
      app.use('/api', routes);
    }

    // Setup Vite for development or serve static files for production AFTER API routes
    if (process.env.NODE_ENV === 'production') {
      console.log('📦 Setting up static file serving for production');
      serveStatic(app);
    } else {
      console.log('⚡ Setting up Vite development server');
      await setupVite(app, server);
    }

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