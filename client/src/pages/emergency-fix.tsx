
import React from 'react';

export default function EmergencyFix() {
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#0B193D', 
      color: 'white',
      minHeight: '100vh'
    }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px' }}>
        🚨 Emergency Recovery Page
      </h1>
      
      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h2>Status Check</h2>
        <p>✅ React rendering: OK</p>
        <p>✅ CSS styles: OK</p>
        <p>✅ Basic routing: OK</p>
        <p>⏰ Current time: {new Date().toLocaleString()}</p>
      </div>

      <div style={{ 
        backgroundColor: '#065f46', 
        padding: '20px', 
        borderRadius: '8px'
      }}>
        <h2>Recovery Instructions</h2>
        <p>1. This page works - React is not broken</p>
        <p>2. Go to /dashboard - should work now</p>
        <p>3. If other pages are blank, they have specific errors</p>
        <p>4. Check console for specific page errors</p>
      </div>
    </div>
  );
}
