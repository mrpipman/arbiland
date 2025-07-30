import { useQuery } from "@tanstack/react-query";

export function useAuth() {
  const { data: user, isLoading, isError, error } = useQuery({
    queryKey: ["/api/auth/user"],
    queryFn: async () => {
      try {
        const response = await fetch('/api/auth/user', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!response.ok) {
          if (response.status === 401) {
            // Not authenticated, return null instead of throwing
            return null;
          }
          throw new Error(`Auth check failed: ${response.status}`);
        }
        
        const userData = await response.json();
        return userData;
      } catch (err) {
        console.log('Auth check:', err);
        // Return null for network errors or auth failures
        return null;
      }
    },
    retry: 1,
    retryDelay: 1000,
    refetchOnWindowFocus: false,
    staleTime: 30000, // 30 secondi
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user && !isError,
    error,
  };
}
