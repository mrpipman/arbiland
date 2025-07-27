import React from 'react';
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { useAuth } from "./hooks/useAuth";

function SimpleRouter() {
  const { user, isLoading, isAuthenticated } = useAuth();
  
  console.log('Auth State:', { user, isLoading, isAuthenticated });
  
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
        <h1>Loading...</h1>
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
        <h1>ArbiBoard Landing</h1>
        <p>You are not authenticated.</p>
        <button 
          onClick={() => window.location.href = '/api/login'}
          style={{
            padding: '10px 20px',
            backgroundColor: '#00d4aa',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Login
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
      <h1>Dashboard (Authenticated)</h1>
      <p>Welcome, {(user as any)?.username || 'User'}!</p>
      <p>Email: {(user as any)?.email}</p>
      <p>Role: {(user as any)?.role}</p>
    </div>
  );
}

export default function SimpleApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <SimpleRouter />
    </QueryClientProvider>
  );
}