import React, { createContext, useContext, useState, useEffect } from "react";
import { useLocation } from "wouter";

interface User {
  id: number;
  username: string;
  email: string;
  name: string | null;
  role?: string;
  plan?: any;
}

interface Session {
  user: User;
  expires?: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  status: 'authenticated' | 'unauthenticated' | 'loading';
  login: (user: User, token?: string) => void;
  logout: () => void;
  signIn: (credentials: { email: string; password: string }) => Promise<boolean>;
  update: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// NextAuth-style SessionProvider alias
export function SessionProvider({ children, session: initialSession }: { 
  children: React.ReactNode;
  session?: Session | null;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  const status: 'authenticated' | 'unauthenticated' | 'loading' = 
    isLoading ? 'loading' : user ? 'authenticated' : 'unauthenticated';

  useEffect(() => {
    // Check if user is logged in on app start
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      console.log('[AUTH] Checking auth status with session-based authentication');
      
      // Try to get user info using session cookies (no token needed)
      const response = await fetch("/api/auth/user", { 
        method: 'GET',
        credentials: 'include', // Include session cookies
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('[AUTH] User authenticated successfully:', data.email);
        setUser(data);
        setSession({ user: data });
      } else if (response.status === 401) {
        console.log('[AUTH] No active session, allowing unauthenticated access');
        // No active session - this is normal for landing page
        setUser(null);
        setSession(null);
      } else {
        console.log('[AUTH] Auth check failed with status:', response.status);
        setUser(null);
        setSession(null);
      }
    } catch (error) {
      console.error("[AUTH] Auth check failed:", error);
      setUser(null);
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = (userData: User) => {
    console.log('[AUTH] Login successful:', { user: userData.email });
    setUser(userData);
    setSession({ user: userData });
    // Session is handled by server-side cookies, no token storage needed
    // Redirect to dashboard after login
    setLocation('/dashboard');
  };

  const signIn = async (credentials: { email: string; password: string }): Promise<boolean> => {
    try {
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
        credentials: 'include'
      });

      if (response.ok) {
        const data = await response.json();
        login(data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Sign in failed:", error);
      return false;
    }
  };

  const update = async (): Promise<void> => {
    await checkAuthStatus();
  };

  const logout = async () => {
    console.log('[AUTH] Logout initiated');
    try {
      // Call server logout endpoint to clear session
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      console.warn('[AUTH] Server logout failed:', error);
    }
    setUser(null);
    setSession(null);
    console.log('[AUTH] Session cleared');
    // Redirect to landing page after logout
    setLocation('/');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      session, 
      isLoading, 
      status, 
      login, 
      logout, 
      signIn, 
      update 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

// NextAuth-style useSession hook
export function useSession() {
  const { session, status, update } = useAuth();
  return {
    data: session,
    status,
    update
  };
}

// NextAuth-style signIn function
export async function signIn(provider: string, options?: { email: string; password: string; callbackUrl?: string }) {
  if (provider === 'credentials' && options) {
    const { signIn } = useAuth();
    return await signIn({ email: options.email, password: options.password });
  }
  throw new Error('Only credentials provider is supported');
}

// NextAuth-style signOut function
export async function signOut(options?: { callbackUrl?: string }) {
  const { logout } = useAuth();
  await logout();
}

// Protected route wrapper (NextAuth-style)
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (status === 'unauthenticated') {
      setLocation("/auth/signin");
    }
  }, [status, setLocation]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Loading...</h2>
          <p className="text-gray-600">Please wait while we check your authentication.</p>
        </div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return null; // Will redirect to sign in
  }

  return <>{children}</>;
}