import React from 'react';

export default function DebugApp() {
  console.log('Debug App Loading...');
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>DEBUG: App is Loading</h1>
      <p>If you see this, React is working.</p>
      <p>Current time: {new Date().toLocaleString()}</p>
      
      <div style={{ marginTop: '20px' }}>
        <h2>Environment Check:</h2>
        <ul>
          <li>NODE_ENV: {import.meta.env.NODE_ENV}</li>
          <li>Location: {window.location.href}</li>
        </ul>
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <h2>API Test:</h2>
        <button 
          onClick={async () => {
            try {
              const response = await fetch('/api/auth/user');
              console.log('API Response:', response.status, await response.text());
            } catch (error) {
              console.error('API Error:', error);
            }
          }}
          style={{
            padding: '10px 20px',
            backgroundColor: '#00d4aa',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Test API
        </button>
      </div>
    </div>
  );
}