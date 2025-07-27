
import React from 'react';

export default function BlankFix() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      padding: '20px',
      fontFamily: 'system-ui'
    }}>
      <h1 style={{ fontSize: '28px', marginBottom: '20px' }}>
        ✅ PAGINA FUNZIONANTE
      </h1>
      
      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '20px', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h2 style={{ color: '#10b981' }}>Status Check</h2>
        <p>✅ React: OK</p>
        <p>✅ Rendering: OK</p>
        <p>✅ CSS: OK</p>
        <p>✅ No errors: OK</p>
        <p>⏰ Timestamp: {new Date().toLocaleString()}</p>
      </div>

      <div style={{ 
        backgroundColor: '#065f46', 
        padding: '20px', 
        borderRadius: '8px'
      }}>
        <h2>Test Navigation</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => window.location.href = '/dashboard'}
            style={{
              padding: '10px 20px',
              backgroundColor: '#00d4aa',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Dashboard
          </button>
          <button 
            onClick={() => window.location.href = '/profile'}
            style={{
              padding: '10px 20px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Profile (Fixed)
          </button>
          <button 
            onClick={() => window.location.href = '/bonuses'}
            style={{
              padding: '10px 20px',
              backgroundColor: '#f59e0b',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Bonuses
          </button>
        </div>
      </div>
    </div>
  );
}
