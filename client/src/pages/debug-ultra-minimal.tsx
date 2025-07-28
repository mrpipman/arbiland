export default function DebugUltraMinimal() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>🚨 ULTRA MINIMAL TEST</h1>
      <p>If you see this, React is working</p>
      <p>Timestamp: {new Date().toLocaleString()}</p>
    </div>
  );
}