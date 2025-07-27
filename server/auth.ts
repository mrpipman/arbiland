import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as GitHubStrategy } from "passport-github2";
import { Strategy as FacebookStrategy } from "passport-facebook";
import * as client from "openid-client";
import { Strategy as OpenIDStrategy } from "openid-client/passport";
import memoize from "memoizee";
import { Strategy as LinkedInStrategy } from "passport-linkedin-oauth2";
import { Strategy as TwitterStrategy } from "passport-twitter";
import { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { User as SelectUser } from "@shared/schema";
import connectPg from "connect-pg-simple";

declare global {
  namespace Express {
    interface User extends SelectUser {}
  }
}

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

export async function setupAuth(app: Express) {
  // Session configuration
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true,
    ttl: sessionTtl,
    tableName: "sessions",
  });

  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "your-secret-key-change-in-production",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: sessionTtl,
    },
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  // Local Strategy (Email/Password)
  passport.use(
    new LocalStrategy(
      { usernameField: 'email' },
      async (email, password, done) => {
        try {
          const user = await storage.getUserByEmail(email);
          if (!user || !user.password) {
            return done(null, false, { message: 'Invalid email or password' });
          }
          
          const isValid = await comparePasswords(password, user.password);
          if (!isValid) {
            return done(null, false, { message: 'Invalid email or password' });
          }
          
          return done(null, user);
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  // Google OAuth Strategy
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    const baseURL = process.env.REPLIT_DOMAINS 
      ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}` 
      : 'http://localhost:5000';
    
    passport.use(
      new GoogleStrategy(
        {
          clientID: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          callbackURL: `${baseURL}/auth/google/callback`,
        },
        async (accessToken, refreshToken, profile, done) => {
          try {
            let user = await storage.getUserByEmail(profile.emails?.[0]?.value || '');
            
            if (!user) {
              // Create new user
              user = await storage.createUser({
                email: profile.emails?.[0]?.value || '',
                firstName: profile.name?.givenName || '',
                lastName: profile.name?.familyName || '',
                profileImageUrl: profile.photos?.[0]?.value || '',
                provider: 'google',
                providerId: profile.id,
              });
            }
            
            return done(null, user);
          } catch (error) {
            return done(error);
          }
        }
      )
    );
  }

  // GitHub OAuth Strategy
  if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    const baseURL = process.env.REPLIT_DOMAINS 
      ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}` 
      : 'http://localhost:5000';
    
    passport.use(
      new GitHubStrategy(
        {
          clientID: process.env.GITHUB_CLIENT_ID,
          clientSecret: process.env.GITHUB_CLIENT_SECRET,
          callbackURL: `${baseURL}/auth/github/callback`,
        },
        async (accessToken: string, refreshToken: string, profile: any, done: any) => {
          try {
            let user = await storage.getUserByEmail(profile.emails?.[0]?.value || '');
            
            if (!user) {
              user = await storage.createUser({
                email: profile.emails?.[0]?.value || '',
                firstName: profile.displayName?.split(' ')[0] || '',
                lastName: profile.displayName?.split(' ').slice(1).join(' ') || '',
                profileImageUrl: profile.photos?.[0]?.value || '',
                provider: 'github',
                providerId: profile.id,
              });
            }
            
            return done(null, user);
          } catch (error) {
            return done(error);
          }
        }
      )
    );
  }

  // Facebook OAuth Strategy
  if (process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET) {
    passport.use(
      new FacebookStrategy(
        {
          clientID: process.env.FACEBOOK_CLIENT_ID,
          clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
          callbackURL: "/auth/facebook/callback",
          profileFields: ['id', 'emails', 'name', 'picture.type(large)'],
        },
        async (accessToken: string, refreshToken: string, profile: any, done: any) => {
          try {
            let user = await storage.getUserByEmail(profile.emails?.[0]?.value || '');
            
            if (!user) {
              user = await storage.createUser({
                email: profile.emails?.[0]?.value || '',
                firstName: profile.name?.givenName || '',
                lastName: profile.name?.familyName || '',
                profileImageUrl: profile.photos?.[0]?.value || '',
                provider: 'facebook',
                providerId: profile.id,
              });
            }
            
            return done(null, user);
          } catch (error) {
            return done(error);
          }
        }
      )
    );
  }

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });

  // Replit Auth configuration
  const getOidcConfig = memoize(
    async () => {
      if (!process.env.REPL_ID) {
        throw new Error("REPL_ID not available");
      }
      return await client.discovery(
        new URL("https://replit.com/oidc"),
        process.env.REPL_ID
      );
    },
    { maxAge: 3600 * 1000 }
  );

  // Replit OAuth Strategy
  if (process.env.REPL_ID && process.env.REPLIT_DOMAINS) {
    try {
      console.log('Setting up Replit auth with REPL_ID:', process.env.REPL_ID);
      const config = await getOidcConfig();
      const baseURL = `https://${process.env.REPLIT_DOMAINS.split(',')[0]}`;
      console.log('Replit baseURL:', baseURL);
      
      passport.use('replit', new OpenIDStrategy(
        {
          name: 'replit',
          config,
          scope: "openid email profile offline_access",
          callbackURL: `${baseURL}/auth/replit/callback`,
        },
        async (tokens: any, verified: any) => {
          try {
            const claims = tokens.claims();
            let user = await storage.getUserByEmail(claims.email || '');
            
            if (!user) {
              user = await storage.createUser({
                email: claims.email || '',
                firstName: claims.first_name || '',
                lastName: claims.last_name || '',
                profileImageUrl: claims.profile_image_url || '',
                provider: 'replit',
                providerId: claims.sub,
              });
            } else {
              // Update user info from Replit
              user = await storage.updateUser(user.id, {
                firstName: claims.first_name || user.firstName,
                lastName: claims.last_name || user.lastName,
                profileImageUrl: claims.profile_image_url || user.profileImageUrl,
              });
            }
            
            verified(null, user);
          } catch (error) {
            verified(error);
          }
        }
      ));
      console.log('Replit auth strategy registered successfully');
    } catch (error) {
      console.error('Failed to setup Replit auth:', error);
      console.error('REPL_ID:', process.env.REPL_ID);
      console.error('REPLIT_DOMAINS:', process.env.REPLIT_DOMAINS);
    }
  } else {
    console.log('Replit auth not configured - missing REPL_ID or REPLIT_DOMAINS');
  }

  // Routes
  
  // Email/Password Registration
  app.post("/auth/signup", async (req, res, next) => {
    try {
      const { email, password, firstName, lastName } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already exists" });
      }

      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        firstName: firstName || '',
        lastName: lastName || '',
        provider: 'local',
      });

      req.login(user, (err) => {
        if (err) return next(err);
        res.status(201).json({ user: { ...user, password: undefined } });
      });
    } catch (error) {
      next(error);
    }
  });

  // Email/Password Login
  app.post("/auth/signin", passport.authenticate("local"), (req, res) => {
    res.json({ user: { ...req.user, password: undefined } });
  });

  // Replit Auth Routes
  if (process.env.REPL_ID && process.env.REPLIT_DOMAINS) {
    app.get("/auth/replit", (req, res, next) => {
      console.log('Replit auth route hit');
      passport.authenticate("replit", { 
        prompt: "login consent",
        scope: ["openid", "email", "profile", "offline_access"] 
      })(req, res, next);
    });
    app.get("/auth/replit/callback", passport.authenticate("replit", { failureRedirect: "/auth" }), (req, res) => {
      console.log('Replit callback successful, user:', req.user);
      res.redirect("/");
    });
  } else {
    app.get("/auth/replit", (req, res) => {
      console.log('Replit auth not configured');
      res.status(503).json({ error: "Replit authentication not configured" });
    });
  }

  // Social Auth Routes - Only enable if credentials are provided
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    app.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));
    app.get("/auth/google/callback", passport.authenticate("google", { failureRedirect: "/auth" }), (req, res) => {
      res.redirect("/");
    });
  } else {
    app.get("/auth/google", (req, res) => {
      res.status(503).json({ error: "Google authentication not configured" });
    });
  }

  if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    app.get("/auth/github", passport.authenticate("github", { scope: ["user:email"] }));
    app.get("/auth/github/callback", passport.authenticate("github", { failureRedirect: "/auth" }), (req, res) => {
      res.redirect("/");
    });
  } else {
    app.get("/auth/github", (req, res) => {
      res.status(503).json({ error: "GitHub authentication not configured" });
    });
  }

  if (process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET) {
    app.get("/auth/facebook", passport.authenticate("facebook", { scope: ["email"] }));
    app.get("/auth/facebook/callback", passport.authenticate("facebook", { failureRedirect: "/auth" }), (req, res) => {
      res.redirect("/");
    });
  } else {
    app.get("/auth/facebook", (req, res) => {
      res.status(503).json({ error: "Facebook authentication not configured" });
    });
  }

  // Legacy routes for compatibility
  app.post("/api/login", passport.authenticate("local"), (req, res) => {
    res.json(req.user);
  });

  app.post("/api/register", async (req, res, next) => {
    try {
      const { email, password, firstName, lastName } = req.body;
      
      if (!email || !password) {
        return res.status(400).send("Email and password are required");
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).send("Email already exists");
      }

      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        firstName: firstName || '',
        lastName: lastName || '',
        provider: 'local',
      });

      req.login(user, (err) => {
        if (err) return next(err);
        res.status(201).json(user);
      });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });

  // GET logout route for direct navigation
  app.get("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.redirect("/");
    });
  });

  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    res.json({ ...req.user, password: undefined });
  });
}