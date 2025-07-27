import React, { createContext, useContext, useState, useEffect } from "react";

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

  const status: 'authenticated' | 'unauthenticated' | 'loading' = 
    isLoading ? 'loading' : user ? 'authenticated' : 'unauthenticated';

  useEffect(() => {
    // Check if user is logged in on app start
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Get token from localStorage if available
      const token = localStorage.getItem('auth_token');
      console.log('[AUTH] Checking auth status:', { hasToken: !!token });
      
      // If no token, set loading to false and allow unauthenticated access
      if (!token) {
        console.log('[AUTH] No token found, allowing unauthenticated access');
        setIsLoading(false);
        return;
      }
      
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      };
      
      const response = await fetch("/api/auth/me", { 
        method: 'GET',
        headers,
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('[AUTH] User authenticated successfully:', data.username);
        setUser(data);
        setSession({ user: data });
      } else if (response.status === 401) {
        console.log('[AUTH] Authentication failed, clearing tokens');
        // Clear invalid token
        localStorage.removeItem('auth_token');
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

  const login = (userData: User, token?: string) => {
    console.log('[AUTH] Login successful:', { user: userData.username, hasToken: !!token });
    setUser(userData);
    setSession({ user: userData });
    // Store token in localStorage if provided
    if (token) {
      localStorage.setItem('auth_token', token);
      console.log('[AUTH] Token stored in localStorage');
    }
    // Login successful - redirect will be handled by Router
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
        login(data.user, data.token);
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
    try {
      const token = localStorage.getItem('auth_token');
      const headers: HeadersInit = {
        'Content-Type': 'application/json'
      };
      
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      
      await fetch("/api/auth/signout", { 
        method: "POST",
        headers,
        credentials: 'include'
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      // Clear token and user data
      localStorage.removeItem('auth_token');
      setUser(null);
      setSession(null);
      // Logout complete - redirect will be handled by Router
    }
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

// Protected route wrapper (NextAuth-style) - simplified without useLocation
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { status } = useSession();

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
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
          <p className="text-gray-600">Please sign in to access this page.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}