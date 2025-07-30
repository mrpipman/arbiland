import { useState, useEffect } from 'react';

// Debug component - completely self-contained
export default function DebugComprehensive() {
  const [debugInfo, setDebugInfo] = useState({
    reactMounted: false,
    domReady: false,
    fetchAttempted: false,
    fetchResult: null as any,
    fetchError: null as any,
    timestamp: null as any,
    browserInfo: null as any,
    windowLoaded: false,
    viteInfo: null as any
  });

  useEffect(() => {
    const startTime = Date.now();
    
    // Check React mounting
    setDebugInfo(prev => ({
      ...prev,
      reactMounted: true,
      timestamp: new Date().toISOString(),
      browserInfo: {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        cookieEnabled: navigator.cookieEnabled,
        onLine: navigator.onLine
      },
      windowLoaded: document.readyState === 'complete'
    }));

    // Check DOM ready state
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setDebugInfo(prev => ({ ...prev, domReady: true }));
      });
    } else {
      setDebugInfo(prev => ({ ...prev, domReady: true }));
    }

    // Test fetch API
    const testFetch = async () => {
      try {
        setDebugInfo(prev => ({ ...prev, fetchAttempted: true }));
        
        const response = await fetch('/api/auth/user', {
          credentials: 'include',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
        });
        
        const result = {
          status: response.status,
          statusText: response.statusText,
          headers: Object.fromEntries(response.headers.entries()),
          url: response.url,
          redirected: response.redirected,
          type: response.type
        };

        let data = null;
        try {
          data = await response.json();
        } catch (e) {
          data = await response.text();
        }

        setDebugInfo(prev => ({
          ...prev,
          fetchResult: { ...result, data, responseTime: Date.now() - startTime }
        }));

      } catch (error: any) {
        setDebugInfo(prev => ({
          ...prev,
          fetchError: {
            name: error.name,
            message: error.message,
            stack: error.stack
          }
        }));
      }
    };

    testFetch();

    // Check Vite HMR
    if (import.meta.hot) {
      setDebugInfo(prev => ({
        ...prev,
        viteInfo: {
          hmrEnabled: true,
          mode: import.meta.env.MODE,
          env: Object.keys(import.meta.env)
        }
      }));
    }

  }, []);

  const renderingPoints = [
    {
      name: "React Component Mounting",
      status: debugInfo.reactMounted ? "✅ SUCCESS" : "❌ FAILED",
      details: debugInfo.reactMounted ? "React useEffect executed successfully" : "React component not mounting"
    },
    {
      name: "DOM Ready State",
      status: debugInfo.domReady ? "✅ SUCCESS" : "❌ FAILED", 
      details: debugInfo.domReady ? "DOM fully loaded and parsed" : "DOM not ready"
    },
    {
      name: "Window Load State",
      status: debugInfo.windowLoaded ? "✅ SUCCESS" : "❌ FAILED",
      details: debugInfo.windowLoaded ? "All resources loaded" : "Still loading resources"
    },
    {
      name: "Fetch API Availability",
      status: debugInfo.fetchAttempted ? "✅ SUCCESS" : "❌ FAILED",
      details: debugInfo.fetchAttempted ? "Fetch API is working" : "Fetch API not available"
    },
    {
      name: "Server Communication",
      status: debugInfo.fetchResult ? "✅ SUCCESS" : debugInfo.fetchError ? "❌ FAILED" : "⏳ PENDING",
      details: debugInfo.fetchResult 
        ? `Server responded with ${debugInfo.fetchResult.status} in ${debugInfo.fetchResult.responseTime}ms`
        : debugInfo.fetchError 
        ? `Error: ${debugInfo.fetchError.message}`
        : "Testing server connection..."
    },
    {
      name: "Vite Development Mode",
      status: debugInfo.viteInfo ? "✅ SUCCESS" : "❌ FAILED",
      details: debugInfo.viteInfo 
        ? `Mode: ${debugInfo.viteInfo.mode}, HMR: ${debugInfo.viteInfo.hmrEnabled}`
        : "Vite HMR not detected"
    }
  ];

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#0B193D',
      color: 'white',
      fontFamily: 'monospace',
      padding: '20px'
    },
    header: {
      color: '#00d4aa',
      fontSize: '32px',
      fontWeight: 'bold',
      marginBottom: '20px',
      textAlign: 'center' as const
    },
    section: {
      backgroundColor: 'rgba(31, 41, 55, 1)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '20px'
    },
    sectionTitle: {
      color: '#00d4aa',
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    renderingPoint: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px',
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
      borderRadius: '4px',
      marginBottom: '10px'
    },
    status: {
      fontWeight: 'bold',
      fontSize: '14px'
    },
    details: {
      fontSize: '12px',
      color: '#94a3b8',
      marginTop: '5px'
    },
    jsonBlock: {
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '4px',
      padding: '15px',
      fontSize: '12px',
      overflow: 'auto',
      maxHeight: '300px',
      whiteSpace: 'pre-wrap' as const
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>
        DEBUG COMPLETO ARBIBOARD - ANALISI RENDERING
      </h1>
      
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>⚡ PUNTI DI RENDERING CRITICI</h2>
        {renderingPoints.map((point, index) => (
          <div key={index} style={styles.renderingPoint}>
            <div>
              <div style={{ fontWeight: 'bold' }}>{point.name}</div>
              <div style={styles.details}>{point.details}</div>
            </div>
            <div style={styles.status}>{point.status}</div>
          </div>
        ))}
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>🔍 INFORMAZIONI BROWSER</h2>
        <div style={styles.jsonBlock}>
          {JSON.stringify(debugInfo.browserInfo, null, 2)}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>🌐 RISPOSTA SERVER</h2>
        <div style={styles.jsonBlock}>
          {debugInfo.fetchResult 
            ? JSON.stringify(debugInfo.fetchResult, null, 2)
            : debugInfo.fetchError
            ? JSON.stringify(debugInfo.fetchError, null, 2) 
            : "In attesa della risposta del server..."}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>⚙️ STATO SVILUPPO VITE</h2>
        <div style={styles.jsonBlock}>
          {JSON.stringify(debugInfo.viteInfo, null, 2)}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>📊 METRICHE TEMPO REALE</h2>
        <div style={styles.jsonBlock}>
          {`Timestamp: ${debugInfo.timestamp}
React Mounted: ${debugInfo.reactMounted}
DOM Ready: ${debugInfo.domReady}  
Window Loaded: ${debugInfo.windowLoaded}
Fetch Attempted: ${debugInfo.fetchAttempted}
Server Response: ${!!debugInfo.fetchResult}
Error Count: ${debugInfo.fetchError ? 1 : 0}`}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>🚨 DIAGNOSTICA COMPONENTI</h2>
        <div style={styles.jsonBlock}>
          {`ANALISI COMPONENTI RENDERING:

1. App.tsx principale: ${debugInfo.reactMounted ? 'CARICATO' : 'NON CARICATO'}
2. useAuth hook: ${debugInfo.fetchAttempted ? 'ATTIVO' : 'INATTIVO'}  
3. Fetch API: ${debugInfo.fetchResult || debugInfo.fetchError ? 'TESTATO' : 'NON TESTATO'}
4. Component Tree: SEMPLIFICATO (single file)
5. External Dependencies: NESSUNA (inline styles)
6. Router: NON UTILIZZATO (conditional rendering)
7. Query Client: NON UTILIZZATO (fetch nativo)
8. Error Boundaries: NON NECESSARI (no external deps)

POSSIBILI CAUSE DI FALLIMENTO:
- Network connectivity issues
- Server not responding
- CORS problems
- Session/cookie issues
- React hydration mismatch
- CSS loading conflicts
- JavaScript execution blocked`}
        </div>
      </div>
    </div>
  );
}