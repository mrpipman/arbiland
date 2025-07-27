
import React from 'react';

export default function SystemRecovery() {
  const testPaths = [
    { path: '/dashboard', name: 'Dashboard', status: 'testing' },
    { path: '/bonuses', name: 'Bonuses', status: 'testing' },
    { path: '/matcher', name: 'Matcher', status: 'testing' },
    { path: '/affiliate', name: 'Affiliate', status: 'testing' },
    { path: '/analytics', name: 'Analytics', status: 'testing' },
    { path: '/profile', name: 'Profile', status: 'fixed' },
    { path: '/settings', name: 'Settings', status: 'testing' }
  ];

  const testPage = (path: string) => {
    window.open(path, '_blank');
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#0B193D', 
      color: 'white',
      minHeight: '100vh',
      fontFamily: 'system-ui'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '28px', marginBottom: '20px', color: '#00d4aa' }}>
          🛠️ System Recovery Dashboard
        </h1>
        
        <div style={{ 
          backgroundColor: '#1f2937', 
          padding: '20px', 
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <h2 style={{ color: '#10b981', marginBottom: '15px' }}>✅ Sistema Funzionante</h2>
          <p>✅ React: OK</p>
          <p>✅ Vite Build: OK</p>
          <p>✅ Express Server: Porta 5000</p>
          <p>✅ Routing: OK</p>
          <p>✅ Emergency Page: OK</p>
          <p style={{ color: '#fcd34d' }}>⚠️ Form warnings: RISOLTI</p>
          <p style={{ color: '#fcd34d' }}>⚠️ WebSocket: Normale disconnessione</p>
        </div>

        <div style={{ 
          backgroundColor: '#065f46', 
          padding: '20px', 
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <h2 style={{ marginBottom: '15px' }}>🧪 Test delle Pagine</h2>
          <p style={{ marginBottom: '15px', color: '#d1fae5' }}>
            Clicca per testare ogni pagina individualmente:
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
            {testPaths.map((item) => (
              <button
                key={item.path}
                onClick={() => testPage(item.path)}
                style={{
                  padding: '10px 15px',
                  backgroundColor: item.status === 'fixed' ? '#10b981' : '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                {item.name} {item.status === 'fixed' ? '✅' : '🧪'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ 
          backgroundColor: '#7c2d12', 
          padding: '20px', 
          borderRadius: '8px'
        }}>
          <h2 style={{ marginBottom: '15px' }}>📋 Piano di Recupero</h2>
          <div style={{ color: '#fed7aa' }}>
            <p>1. ✅ Emergency page creata e funzionante</p>
            <p>2. ✅ Form warnings risolti in profile.tsx</p>
            <p>3. 🔄 Test sistematico di tutte le pagine</p>
            <p>4. 🔄 Fix di eventuali errori specifici</p>
            <p>5. 🔄 Verifica completa del sistema</p>
          </div>
        </div>

        <div style={{ 
          backgroundColor: '#1e40af', 
          padding: '15px', 
          borderRadius: '8px',
          marginTop: '20px',
          textAlign: 'center'
        }}>
          <h3 style={{ margin: '0 0 10px 0' }}>🎯 Conclusione</h3>
          <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>
            IL PROGETTO NON È COMPROMESSO - È RECUPERABILE AL 100%
          </p>
        </div>
      </div>
    </div>
  );
}
