import React from 'react';

export default function RecoverySimple() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>
          🔧 Recovery Test - Sistema Semplice
        </h1>
        
        <div style={{ 
          backgroundColor: '#1f2937', 
          borderRadius: '8px', 
          padding: '1.5rem', 
          marginBottom: '1.5rem' 
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#00d4aa' }}>
            ✅ Sistema Base Funzionante
          </h2>
          <p style={{ marginBottom: '0.5rem' }}>✅ React rendering OK</p>
          <p style={{ marginBottom: '0.5rem' }}>✅ CSS applicato</p>
          <p style={{ marginBottom: '0.5rem' }}>✅ TypeScript compilato</p>
          <p style={{ marginBottom: '0.5rem' }}>⏰ Timestamp: {new Date().toLocaleString()}</p>
        </div>

        <div style={{ 
          backgroundColor: '#1f2937', 
          borderRadius: '8px', 
          padding: '1.5rem',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#3b82f6' }}>
            🔍 Test di Base
          </h2>
          <p style={{ marginBottom: '0.5rem' }}>Il server backend è attivo (vedo le opportunità nei log)</p>
          <p style={{ marginBottom: '0.5rem' }}>Se vedi questa pagina, il frontend funziona</p>
          <p style={{ marginBottom: '0.5rem' }}>Il routing funziona correttamente</p>
        </div>

        <div style={{ 
          backgroundColor: '#1f2937', 
          borderRadius: '8px', 
          padding: '1.5rem' 
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem', color: '#fbbf24' }}>
            🛠️ Prossimi Passi
          </h2>
          <p style={{ marginBottom: '0.5rem' }}>1. Conferma che questa pagina si vede bene</p>
          <p style={{ marginBottom: '0.5rem' }}>2. Testeremo le pagine di debug una alla volta</p>
          <p style={{ marginBottom: '0.5rem' }}>3. Ricostruiremo il sistema di piani gradualmente</p>
          <p style={{ color: '#00d4aa', fontWeight: '600' }}>
            Il progetto NON è rovinato - è solo un problema di configurazione!
          </p>
        </div>
      </div>
    </div>
  );
}