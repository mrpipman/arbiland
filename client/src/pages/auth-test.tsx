import React from 'react';

export default function AuthTest() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  const handleCheckAuth = async () => {
    try {
      const response = await fetch('/api/auth/user', { 
        credentials: 'include' 
      });
      const data = await response.text();
      alert(`Auth Status: ${response.status}\nData: ${data}`);
    } catch (error) {
      alert(`Error: ${error}`);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      padding: '24px',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>
        🔐 Test Autenticazione
      </h1>
      
      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '24px', 
        borderRadius: '8px',
        marginBottom: '24px',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <h2>Sistema di Test Auth</h2>
        <p style={{ marginBottom: '20px' }}>
          Usa questi pulsanti per testare l'autenticazione step by step.
        </p>
        
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button 
            onClick={handleLogin}
            style={{
              backgroundColor: '#00d4aa',
              color: 'white',
              padding: '12px 24px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            🔐 Login con Replit
          </button>
          
          <button 
            onClick={handleCheckAuth}
            style={{
              backgroundColor: '#6b7280',
              color: 'white',
              padding: '12px 24px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            ✅ Verifica Stato Auth
          </button>
        </div>
      </div>
      
      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '16px', 
        borderRadius: '8px',
        fontSize: '14px',
        color: '#9ca3af'
      }}>
        <p><strong>Passi del test:</strong></p>
        <p>1. Clicca "Login con Replit" per autenticarti</p>
        <p>2. Clicca "Verifica Stato Auth" per controllare se sei loggato</p>
        <p>3. Se funziona, vai su /debug-simple per i test avanzati</p>
      </div>
    </div>
  );
}