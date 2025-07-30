import type { Express, RequestHandler } from "express";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  return session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-key',
    store: sessionStore,
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      secure: false, // Allow HTTP in development
      maxAge: sessionTtl,
      sameSite: 'lax',
    },
  });
}

export function setupSimpleAuth(app: Express) {
  app.use(getSession());
  
  // Simple login route
  app.get('/api/login', async (req: any, res) => {
    try {
      const plan = req.query.plan || 'basics';
      
      // Create or update user with selected plan
      const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const userData = {
        id: userId,
        email: plan === 'admin' ? 'admin@arbiboard.com' : 'user@arbiboard.com',
        firstName: plan === 'admin' ? 'Admin' : 'User',
        lastName: 'ArbiBoard',
        profileImageUrl: null,
        plan: plan === 'admin' ? 'premium' : plan,
        role: plan === 'admin' ? 'admin' : 'user'
      };
      
      // Store user in database (use upsert to handle existing users)
      await storage.upsertUser(userData);
      
      // Set session
      req.session.userId = userId;
      req.session.user = userData;
      
      console.log('Simple login successful:', { plan, userId, role: userData.role });
      
      // Redirect to dashboard
      res.redirect('/');
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });
  
  // Logout route
  app.get('/api/logout', (req: any, res) => {
    req.session.destroy((err: any) => {
      if (err) {
        console.error('Logout error:', err);
        return res.status(500).json({ message: 'Logout failed' });
      }
      res.redirect('/');
    });
  });
}

export function isAuthenticated(req: any, res: any, next: any) {
  if (req.session && req.session.userId) {
    // Attach user to request
    req.user = {
      claims: {
        sub: req.session.userId,
        email: req.session.user?.email
      }
    };
    return next();
  }
  
  res.status(401).json({ message: "Unauthorized" });
}