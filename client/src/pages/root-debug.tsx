
export default function RootDebug() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <h1 style={{ 
          color: '#00d4aa', 
          marginBottom: '24px',
          fontSize: '32px'
        }}>
          🔍 ROOT URL DEBUG
        </h1>
        
        <div style={{
          background: 'rgba(59,130,246,0.1)',
          border: '1px solid rgba(59,130,246,0.2)',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#60A5FA' }}>Root URL Analysis</h3>
          <p style={{ margin: 0 }}>
            This page is accessible, which means the app structure is working.
          </p>
          <ul style={{ marginTop: '12px', paddingLeft: '20px' }}>
            <li>✅ React rendering functional</li>
            <li>✅ Routing system operational</li>
            <li>⚠️ Authentication flow may be blocking root access</li>
          </ul>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ margin: '0 0 16px 0' }}>Current Status</h3>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            <li>URL: {window.location.href}</li>
            <li>Path: {window.location.pathname}</li>
            <li>Time: {new Date().toISOString()}</li>
          </ul>
        </div>

        <div style={{
          background: 'rgba(34,197,94,0.1)',
          border: '1px solid rgba(34,197,94,0.2)',
          padding: '20px',
          borderRadius: '8px'
        }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#4ADE80' }}>Solution</h3>
          <p style={{ margin: 0 }}>
            If you can see this page, the React app is working correctly. 
            The root URL issue is likely related to authentication logic blocking access to the landing page.
          </p>
        </div>
      </div>
    </div>
  );
}
