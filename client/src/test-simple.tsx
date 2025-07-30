// Test ultra-semplice per verificare se React si monta
export default function TestSimple() {
  return (
    <div style={{ 
      backgroundColor: '#0B193D', 
      color: 'white',
      minHeight: '100vh',
      padding: '50px',
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#00d4aa', fontSize: '48px', marginBottom: '30px' }}>
        🚨 TEST RENDERING ARBIBOARD
      </h1>
      
      <div style={{ marginBottom: '20px' }}>
        ✅ React component mounted successfully
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        ✅ Inline styles working
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        ✅ TypeScript compilation OK
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        ✅ Vite HMR detected: {import.meta.hot ? 'YES' : 'NO'}
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        ✅ Current time: {new Date().toLocaleTimeString()}
      </div>
      
      <div style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.1)', 
        padding: '20px', 
        borderRadius: '8px',
        marginTop: '30px'
      }}>
        <h2 style={{ color: '#00d4aa', marginBottom: '15px' }}>
          STATUS CHECK
        </h2>
        <p>Se vedi questo testo, React sta funzionando correttamente.</p>
        <p>Il problema potrebbe essere nei componenti più complessi o nelle dipendenze esterne.</p>
      </div>
      
      <div style={{ marginTop: '30px' }}>
        <a 
          href="/" 
          style={{ 
            backgroundColor: '#00d4aa', 
            color: '#0B193D', 
            padding: '10px 20px', 
            textDecoration: 'none',
            borderRadius: '5px',
            fontWeight: 'bold'
          }}
        >
          🔄 Torna all'App Principale
        </a>
      </div>
    </div>
  );
}