export default function DebugMinimal() {
  return (
    <div style={{
      background: '#0B193D',
      color: 'white',
      padding: '40px',
      textAlign: 'center',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#00d4aa', fontSize: '48px', marginBottom: '30px' }}>
        ✅ APP WORKING
      </h1>
      <div style={{
        background: 'rgba(0, 212, 170, 0.1)',
        border: '2px solid #00d4aa',
        borderRadius: '12px',
        padding: '30px',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <h2>Sistema Funzionante</h2>
        <p style={{ fontSize: '18px', marginBottom: '20px' }}>
          Se vedi questa pagina, significa che:
        </p>
        <ul style={{ textAlign: 'left', fontSize: '16px', lineHeight: '1.8' }}>
          <li>✅ React routing funziona</li>
          <li>✅ TypeScript compila</li>
          <li>✅ CSS loading funziona</li>
          <li>✅ Componenti renderizzano</li>
          <li>✅ Server Express risponde</li>
        </ul>
        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px'
        }}>
          <p><strong>URL:</strong> {window.location.href}</p>
          <p><strong>Timestamp:</strong> {new Date().toLocaleString()}</p>
          <p><strong>User Agent:</strong> {navigator.userAgent.substring(0, 50)}...</p>
        </div>
      </div>
    </div>
  );
}