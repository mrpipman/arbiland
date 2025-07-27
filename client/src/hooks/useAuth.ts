import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Simula un check di autenticazione
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/user");
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
          setIsAuthenticated(true);
        } else {
          // Per ora, fallback a demo user per test
          const demoUser = {
            id: 1,
            username: "demo",
            email: "demo@arbiboard.com",
            role: "user"
          };
          setUser(demoUser);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.log("Auth check failed, using demo mode");
        // Modalità demo per sviluppo
        const demoUser = {
          id: 1,
          username: "demo",
          email: "demo@arbiboard.com", 
          role: "user"
        };
        setUser(demoUser);
        setIsAuthenticated(true);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated,
  };
}
