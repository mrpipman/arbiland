export default function EmergencyTest() {
  return (
    <div style={{
      background: '#0B193D',
      color: 'white',
      padding: '20px',
      textAlign: 'center',
      minHeight: '100vh'
    }}>
      <h1>🚨 EMERGENCY TEST PAGE 🚨</h1>
      <p>If you can see this, React routing is working</p>
      <p>Current time: {new Date().toLocaleString()}</p>
      <p>URL: {window.location.href}</p>
      <div style={{
        background: 'rgba(34,197,94,0.2)',
        border: '1px solid rgba(34,197,94,0.3)',
        padding: '20px',
        margin: '20px 0',
        borderRadius: '8px'
      }}>
        <h2>✅ SUCCESS</h2>
        <p>React component rendered successfully</p>
      </div>
    </div>
  );
}