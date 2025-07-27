import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { useAuth } from "./hooks/useAuth";

function SimpleApp() {
  const { user, isLoading, isAuthenticated } = useAuth();
  
  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#0B193D', 
        color: 'white', 
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <h1>ArbiBoard Loading...</h1>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#0B193D', 
        color: 'white', 
        padding: '20px'
      }}>
        <h1>ArbiBoard - Sports Betting Platform</h1>
        <p>Please log in to access the platform.</p>
        <button 
          onClick={() => window.location.href = '/api/login'}
          style={{
            padding: '15px 30px',
            backgroundColor: '#00d4aa',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            marginTop: '20px'
          }}
        >
          Login to ArbiBoard
        </button>
      </div>
    );
  }
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      padding: '20px'
    }}>
      <h1>Welcome to ArbiBoard Dashboard!</h1>
      <p>You are successfully logged in.</p>
      <p>User: {JSON.stringify(user)}</p>
      <button 
        onClick={() => window.location.href = '/api/logout'}
        style={{
          padding: '10px 20px',
          backgroundColor: '#dc2626',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '20px'
        }}
      >
        Logout
      </button>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SimpleApp />
    </QueryClientProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
