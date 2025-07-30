import { Router } from 'express';

const router = Router();

// Debug endpoint per verificare lo stato del server
router.get('/api/debug/status', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    session: req.session ? {
      id: req.session.id,
      user: req.session.user ? {
        email: req.session.user.email,
        plan: req.session.user.plan,
        role: req.session.user.role
      } : null
    } : null,
    headers: req.headers,
    method: req.method,
    url: req.url,
    ip: req.ip,
    environment: process.env.NODE_ENV,
    uptime: process.uptime()
  });
});

// Test endpoint per verificare la connessione
router.get('/api/debug/test', (req, res) => {
  res.json({
    message: 'Server funzionante',
    test: 'OK',
    timestamp: Date.now()
  });
});

export default router;