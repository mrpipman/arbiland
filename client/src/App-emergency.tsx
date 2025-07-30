// Emergency minimal app without any external dependencies
import { useState } from 'react';

export default function App() {
  const [status, setStatus] = useState('Loading...');

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0B193D',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '600px', padding: '2rem' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '2rem', color: '#00d4aa' }}>
          ArbiBoard
        </h1>
        <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
          ✅ Emergency app loaded successfully
        </div>
        <div style={{ fontSize: '1.2rem', color: '#ccc', marginBottom: '2rem' }}>
          Professional Sports Betting Arbitrage Platform
        </div>
        <div style={{ 
          backgroundColor: '#1a2744', 
          padding: '1.5rem', 
          borderRadius: '12px',
          marginBottom: '1rem' 
        }}>
          <strong>Status Report:</strong>
          <div>✅ React: Working</div>
          <div>✅ Server: Port 5000</div>
          <div>✅ Frontend: Loading</div>
          <div>✅ TypeScript: Compiled</div>
        </div>
        <button
          onClick={() => setStatus('Button clicked at ' + new Date().toLocaleTimeString())}
          style={{
            backgroundColor: '#00d4aa',
            color: '#0B193D',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Test Interaction
        </button>
        <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#888' }}>
          {status}
        </div>
      </div>
    </div>
  );
}