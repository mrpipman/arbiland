import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { storage } from '../storage';
import type { User } from '@shared/schema';

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

// Environment-aware configuration
const isDevelopment = process.env.NODE_ENV !== 'production';
const isPreview = process.env.REPLIT_DEPLOYMENT_TYPE === 'preview';
const JWT_SECRET = process.env.JWT_SECRET || (isDevelopment ? 'dev-secret-key-for-local-testing' : 'production-secret-required');
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || (isDevelopment ? '30d' : '7d');

// Environment-specific cookie configuration
export const getCookieConfig = () => ({
  httpOnly: true,
  secure: !isDevelopment, // Only secure cookies in production
  sameSite: 'lax' as const,
  maxAge: isDevelopment ? 30 * 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000, // 30 days dev, 7 days prod
  domain: isDevelopment || isPreview ? undefined : process.env.COOKIE_DOMAIN,
  path: '/'
});

// JWT utilities
export const generateToken = (user: User): string => {
  return jwt.sign(
    { 
      id: user.id, 
      email: user.email, 
      role: user.role,
      username: user.username 
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
};

export const verifyToken = (token: string): any => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

// Password utilities
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

// Authentication middleware
export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : req.cookies?.auth_token;

    console.log('[AUTH] Checking authentication:', {
      hasAuthHeader: !!authHeader,
      hasCookieToken: !!req.cookies?.auth_token,
      hasToken: !!token,
      route: req.path
    });

    if (!token) {
      return res.status(401).json({ error: 'No authentication token provided' });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      console.log('[AUTH] Token verification failed');
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    console.log('[AUTH] Token decoded successfully:', { userId: decoded.id, email: decoded.email });

    // Get user from storage
    let user = await storage.getUser(decoded.id);
    
    // If user not found but we have valid token data, recreate the user (development workaround)
    if (!user && decoded.email && decoded.username) {
      console.log('[AUTH] User not found, recreating from token data:', decoded.id);
      try {
        user = await storage.createUser({
          username: decoded.username,
          email: decoded.email,
          password: 'recreated-user', // Placeholder password
          role: decoded.role || 'user',
          planId: null
        });
        console.log('[AUTH] User recreated successfully:', user.id);
      } catch (error) {
        console.error('[AUTH] Failed to recreate user:', error);
        return res.status(401).json({ error: 'User not found' });
      }
    } else if (!user) {
      console.log('[AUTH] User not found in storage:', decoded.id);
      return res.status(401).json({ error: 'User not found' });
    }

    console.log('[AUTH] User found:', { id: user.id, username: user.username });
    req.user = user;
    next();
  } catch (error) {
    console.error('[AUTH] Middleware error:', error);
    res.status(401).json({ error: 'Authentication failed' });
  }
};

// Admin role middleware
export const requireAdmin = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  next();
};

// Partner role middleware
export const requirePartner = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  if (req.user.role !== 'partner' && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Partner access required' });
  }

  next();
};

// Optional auth middleware (doesn't fail if no token)
export const optionalAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : req.cookies?.auth_token;

    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
        const user = await storage.getUser(decoded.id);
        if (user) {
          req.user = user;
        }
      }
    }
  } catch (error) {
    // Silently continue without user
  }

  next();
};

// Plan limits middleware
export const checkPlanLimits = (feature: 'sureBets' | 'bookmakers' | 'liveData' | 'api') => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    try {
      // Get user's current plan
      const userPlan = await storage.getUserPlan(req.user.id);
      
      if (!userPlan) {
        // Default to free plan limits
        const freeLimits = {
          maxSureBets: 10,
          maxBookmakers: 3,
          liveDataAccess: false,
          apiAccess: false
        };

        switch (feature) {
          case 'liveData':
            if (!freeLimits.liveDataAccess) {
              return res.status(403).json({ 
                error: 'Live data access requires a premium plan',
                upgrade: true 
              });
            }
            break;
          case 'api':
            if (!freeLimits.apiAccess) {
              return res.status(403).json({ 
                error: 'API access requires a premium plan',
                upgrade: true 
              });
            }
            break;
        }
      } else {
        // Check specific plan limits
        switch (feature) {
          case 'liveData':
            if (!userPlan.liveDataAccess) {
              return res.status(403).json({ 
                error: 'Live data access not included in your plan',
                upgrade: true 
              });
            }
            break;
          case 'api':
            if (!userPlan.apiAccess) {
              return res.status(403).json({ 
                error: 'API access not included in your plan',
                upgrade: true 
              });
            }
            break;
        }
      }

      next();
    } catch (error) {
      console.error('Plan limits check error:', error);
      res.status(500).json({ error: 'Failed to check plan limits' });
    }
  };
};