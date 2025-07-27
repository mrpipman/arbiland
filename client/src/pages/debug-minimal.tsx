import React from 'react';

export default function DebugMinimal() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      padding: '24px' 
    }}>
      <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>
        🔍 Debug Minimal - Test Base
      </h1>
      
      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '24px', 
        borderRadius: '8px',
        marginBottom: '24px'
      }}>
        <h2>Test Rendering</h2>
        <p>Se vedi questo messaggio, il routing React funziona.</p>
        <p>Timestamp: {new Date().toLocaleTimeString()}</p>
      </div>

      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '24px', 
        borderRadius: '8px'
      }}>
        <h2>Test Hooks</h2>
        <p>Ora testo gli hooks di autenticazione...</p>
        <TestHooks />
      </div>
    </div>
  );
}

function TestHooks() {
  return (
    <div>
      <p><strong>Test Hook Status:</strong> Saltato - import async non supportato</p>
      <p><strong>Soluzione:</strong> Usa /debug-simple per test completi</p>
      <p><strong>Autenticazione:</strong> Verificata tramite /auth-test</p>
    </div>
  );
}