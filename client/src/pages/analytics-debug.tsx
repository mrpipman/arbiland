import { useEffect, useState } from 'react';

export default function AnalyticsDebug() {
  const [debugInfo, setDebugInfo] = useState<any>({});
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    // Capture any runtime errors
    const errorHandler = (event: ErrorEvent) => {
      setErrors(prev => [...prev, `${event.message} at ${event.filename}:${event.lineno}`]);
    };
    
    window.addEventListener('error', errorHandler);
    
    // Test basic functionality
    const testBasics = async () => {
      try {
        // Test 1: Check if we can make fetch requests
        const authResponse = await fetch('/api/auth/user');
        const authData = authResponse.ok ? await authResponse.json() : null;
        
        // Test 2: Check analytics endpoints
        const metricsResponse = await fetch('/api/analytics/metrics');
        const metricsData = metricsResponse.ok ? await metricsResponse.json() : null;
        
        setDebugInfo({
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
          authWorking: !!authData,
          user: authData,
          metricsWorking: !!metricsData,
          metrics: metricsData,
          windowReact: typeof window !== 'undefined',
          location: window.location.href
        });
      } catch (error: any) {
        setErrors(prev => [...prev, `Debug test failed: ${error.message}`]);
      }
    };
    
    testBasics();
    
    return () => {
      window.removeEventListener('error', errorHandler);
    };
  }, []);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white',
      fontFamily: 'monospace'
    }}>
      <h1 style={{ color: '#00d4aa', marginBottom: '24px' }}>Analytics Debug Console</h1>
      
      {/* Success Indicator */}
      <div style={{ 
        background: 'rgba(34,197,94,0.2)', 
        border: '1px solid rgba(34,197,94,0.3)', 
        padding: '16px', 
        borderRadius: '8px',
        marginBottom: '24px',
        textAlign: 'center'
      }}>
        <h2 style={{ margin: 0, color: '#4ADE80' }}>✅ Component Loaded Successfully</h2>
        <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>
          If you can see this, React routing is working correctly
        </p>
      </div>

      {/* Debug Information */}
      <div style={{ 
        background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', 
        padding: '16px', 
        borderRadius: '8px',
        marginBottom: '24px'
      }}>
        <h3 style={{ margin: '0 0 16px 0' }}>System Information</h3>
        <pre style={{ 
          background: 'rgba(0,0,0,0.3)', 
          padding: '12px', 
          borderRadius: '4px',
          fontSize: '12px',
          overflow: 'auto'
        }}>
          {JSON.stringify(debugInfo, null, 2)}
        </pre>
      </div>

      {/* Errors */}
      {errors.length > 0 && (
        <div style={{ 
          background: 'rgba(255,107,107,0.2)', 
          border: '1px solid rgba(255,107,107,0.3)', 
          padding: '16px', 
          borderRadius: '8px',
          marginBottom: '24px'
        }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#ff6b6b' }}>Runtime Errors ({errors.length})</h3>
          {errors.map((error, index) => (
            <div key={index} style={{ 
              background: 'rgba(0,0,0,0.3)', 
              padding: '8px', 
              marginBottom: '8px',
              borderRadius: '4px',
              fontSize: '12px',
              color: '#ff6b6b'
            }}>
              {error}
            </div>
          ))}
        </div>
      )}

      {/* API Test Results */}
      <div style={{ 
        background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', 
        padding: '16px', 
        borderRadius: '8px'
      }}>
        <h3 style={{ margin: '0 0 16px 0' }}>Live API Tests</h3>
        <div style={{ display: 'grid', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Authentication:</span>
            <span style={{ color: debugInfo.authWorking ? '#4ADE80' : '#ff6b6b' }}>
              {debugInfo.authWorking ? '✅ Working' : '❌ Failed'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Analytics Metrics:</span>
            <span style={{ color: debugInfo.metricsWorking ? '#4ADE80' : '#ff6b6b' }}>
              {debugInfo.metricsWorking ? '✅ Working' : '❌ Failed'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>User Plan:</span>
            <span style={{ color: '#00d4aa' }}>
              {debugInfo.user?.plan || 'Unknown'} ({debugInfo.user?.role || 'Unknown'})
            </span>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div style={{ 
        background: 'rgba(255,215,0,0.1)', 
        border: '1px solid rgba(255,215,0,0.3)', 
        padding: '16px', 
        borderRadius: '8px',
        marginTop: '24px'
      }}>
        <h3 style={{ margin: '0 0 12px 0', color: '#ffd43b' }}>Debug Instructions</h3>
        <ol style={{ margin: 0, paddingLeft: '20px', fontSize: '14px' }}>
          <li>Check if this page loads completely (you should see green success indicator)</li>
          <li>Verify API tests show "Working" status</li>
          <li>Check browser console (F12) for additional JavaScript errors</li>
          <li>If this works but /analytics doesn't, the issue is in the main Analytics component</li>
        </ol>
      </div>
    </div>
  );
}