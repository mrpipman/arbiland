import React from 'react';

export default function App() {
  console.log("App component rendering...");
  
  return (
    <div style={{ 
      background: '#0B193D', 
      minHeight: '100vh', 
      color: 'white',
      padding: '50px',
      textAlign: 'center' as const
    }}>
      <h1>ArbiBoard - WORKING PREVIEW</h1>
      <p>✅ React è montato e funziona correttamente!</p>
      <button 
        onClick={() => window.location.href = '/api/login?plan=basics'}
        style={{
          background: '#00d4aa',
          color: 'white',
          padding: '15px 30px',
          border: 'none',
          borderRadius: '8px',
          margin: '10px',
          cursor: 'pointer'
        }}
      >
        Get Started
      </button>
      <button 
        onClick={() => window.location.href = '/api/login?plan=admin'}
        style={{
          background: 'transparent',
          color: 'white',
          padding: '15px 30px',
          border: '2px solid white',
          borderRadius: '8px',
          margin: '10px',
          cursor: 'pointer'
        }}
      >
        Admin Login
      </button>
    </div>
  );
}