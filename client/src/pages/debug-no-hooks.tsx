// STANDALONE DEBUG - No React Hooks
export default function DebugNoHooks() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'red',
        border: '3px solid yellow',
        padding: '20px',
        marginBottom: '20px'
      }}>
        <h1>🚨 NO HOOKS DEBUG TEST</h1>
        <p>✅ Pure React component</p>
        <p>✅ No useAuth, useState, useEffect</p>
        <p>✅ Should be visible in browser</p>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '20px',
        borderRadius: '8px'
      }}>
        <h2>Analytics Debug - No Hooks Version</h2>
        <p>Timestamp: {new Date().toLocaleString()}</p>
        <p>Location: {typeof window !== 'undefined' ? window.location.pathname : 'SSR'}</p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          marginTop: '20px'
        }}>
          <div style={{ padding: '16px', background: 'rgba(0,255,0,0.2)', borderRadius: '8px' }}>
            <h3>Basics Plan</h3>
            <p>€8,247.50</p>
            <p>Essential metrics</p>
          </div>
          <div style={{ padding: '16px', background: 'rgba(0,255,255,0.2)', borderRadius: '8px' }}>
            <h3>Standard Plan</h3>
            <p>€15,847.50</p>
            <p>ROI analysis</p>
          </div>
          <div style={{ padding: '16px', background: 'rgba(255,0,255,0.2)', borderRadius: '8px' }}>
            <h3>Premium Plan</h3>
            <p>€47,284.60</p>
            <p>ML predictions</p>
          </div>
        </div>
      </div>
    </div>
  );
}