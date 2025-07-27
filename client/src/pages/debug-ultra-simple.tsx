export default function DebugUltraSimple() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0B193D', 
      color: 'white', 
      padding: '24px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>
        ✅ Debug Ultra Simple - FUNZIONA
      </h1>
      
      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '24px', 
        borderRadius: '8px',
        marginBottom: '24px'
      }}>
        <h2 style={{ marginBottom: '16px' }}>Test Base Completato</h2>
        <p>✅ Pagina caricata correttamente</p>
        <p>✅ Stili CSS applicati</p>
        <p>✅ React rendering funzionante</p>
        <p>⏰ Timestamp: {new Date().toLocaleString()}</p>
      </div>

      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '24px', 
        borderRadius: '8px'
      }}>
        <h2 style={{ marginBottom: '16px' }}>Istruzioni</h2>
        <p>Se vedi questa pagina, il sistema base funziona.</p>
        <p>Ora possiamo aggiungere gradualmente gli hook di autenticazione.</p>
      </div>
    </div>
  );
}