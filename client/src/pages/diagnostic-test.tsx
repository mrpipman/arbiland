import { useEffect, useState } from 'react';

interface DiagnosticResult {
  test: string;
  status: 'PASS' | 'FAIL' | 'WARNING';
  message: string;
  details?: any;
}

export default function DiagnosticTest() {
  const [results, setResults] = useState<DiagnosticResult[]>([]);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    runDiagnostics();
  }, []);

  const addResult = (test: string, status: 'PASS' | 'FAIL' | 'WARNING', message: string, details?: any) => {
    setResults(prev => [...prev, { test, status, message, details }]);
  };

  const runDiagnostics = async () => {
    setResults([]);
    
    // Test 1: Basic React Rendering
    try {
      addResult('React Rendering', 'PASS', 'Component mounted successfully');
    } catch (error: any) {
      addResult('React Rendering', 'FAIL', `React mount failed: ${error.message}`);
    }

    // Test 2: DOM Elements
    try {
      const root = document.getElementById('root');
      if (root) {
        addResult('DOM Root', 'PASS', 'Root element found');
      } else {
        addResult('DOM Root', 'FAIL', 'Root element not found');
      }
    } catch (error: any) {
      addResult('DOM Root', 'FAIL', `DOM access failed: ${error.message}`);
    }

    // Test 3: CSS Loading
    try {
      const computed = window.getComputedStyle(document.body);
      const bgColor = computed.backgroundColor;
      addResult('CSS Loading', 'PASS', `Body background: ${bgColor}`);
    } catch (error: any) {
      addResult('CSS Loading', 'FAIL', `CSS access failed: ${error.message}`);
    }

    // Test 4: JavaScript Execution
    try {
      const testObj = { test: 'value' };
      JSON.stringify(testObj);
      addResult('JavaScript', 'PASS', 'JSON stringify works');
    } catch (error: any) {
      addResult('JavaScript', 'FAIL', `JS execution failed: ${error.message}`);
    }

    // Test 5: Network Connectivity
    try {
      const response = await fetch('/api/auth/user');
      if (response.status === 401) {
        addResult('Network', 'PASS', 'Server responding (401 expected)');
      } else {
        addResult('Network', 'WARNING', `Unexpected response: ${response.status}`);
      }
    } catch (error: any) {
      addResult('Network', 'FAIL', `Network request failed: ${error.message}`);
    }

    // Test 6: Local Storage
    try {
      localStorage.setItem('test', 'value');
      const value = localStorage.getItem('test');
      localStorage.removeItem('test');
      addResult('Local Storage', 'PASS', 'Local storage accessible');
    } catch (error: any) {
      addResult('Local Storage', 'FAIL', `Local storage failed: ${error.message}`);
    }

    // Test 7: Console Errors
    const consoleErrors: string[] = [];
    const originalError = console.error;
    console.error = (...args) => {
      consoleErrors.push(args.join(' '));
      originalError.apply(console, args);
    };
    
    setTimeout(() => {
      console.error = originalError;
      if (consoleErrors.length === 0) {
        addResult('Console Errors', 'PASS', 'No console errors detected');
      } else {
        addResult('Console Errors', 'FAIL', `${consoleErrors.length} errors found`, consoleErrors);
      }
    }, 1000);

    // Test 8: React Hooks
    try {
      const [testState, setTestState] = useState('test');
      addResult('React Hooks', 'PASS', 'useState hook working');
    } catch (error: any) {
      addResult('React Hooks', 'FAIL', `Hook failed: ${error.message}`);
    }

    // Test 9: Routing System
    try {
      const currentPath = window.location.pathname;
      addResult('Routing', 'PASS', `Current path: ${currentPath}`);
    } catch (error: any) {
      addResult('Routing', 'FAIL', `Routing failed: ${error.message}`);
    }

    // Test 10: Component Tree
    try {
      const reactRoot = document.querySelector('[data-reactroot]') || document.getElementById('root')?.firstChild;
      if (reactRoot) {
        addResult('Component Tree', 'PASS', 'React component tree detected');
      } else {
        addResult('Component Tree', 'FAIL', 'No React components found in DOM');
      }
    } catch (error: any) {
      addResult('Component Tree', 'FAIL', `Component tree check failed: ${error.message}`);
    }

    setIsRunning(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PASS': return '#22c55e';
      case 'FAIL': return '#ef4444';
      case 'WARNING': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PASS': return '✅';
      case 'FAIL': return '❌';
      case 'WARNING': return '⚠️';
      default: return '❓';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0B193D',
      padding: '20px',
      color: 'white',
      fontFamily: 'monospace'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h1 style={{
          color: '#00d4aa',
          textAlign: 'center',
          marginBottom: '30px',
          fontSize: '28px'
        }}>
          ArbiBoard System Diagnostic
        </h1>

        {isRunning && (
          <div style={{
            textAlign: 'center',
            marginBottom: '30px',
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '8px'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '3px solid rgba(255,255,255,0.3)',
              borderTop: '3px solid #00d4aa',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 16px'
            }}></div>
            <p>Running comprehensive system diagnostics...</p>
          </div>
        )}

        <div style={{
          display: 'grid',
          gap: '16px',
          marginBottom: '30px'
        }}>
          {results.map((result, index) => (
            <div key={index} style={{
              background: 'rgba(255,255,255,0.05)',
              border: `1px solid ${getStatusColor(result.status)}40`,
              borderRadius: '8px',
              padding: '16px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <span style={{ marginRight: '12px', fontSize: '18px' }}>
                  {getStatusIcon(result.status)}
                </span>
                <strong style={{ color: getStatusColor(result.status) }}>
                  {result.test}
                </strong>
              </div>
              <p style={{
                margin: '0 0 8px 30px',
                color: '#e5e7eb'
              }}>
                {result.message}
              </p>
              {result.details && (
                <pre style={{
                  background: 'rgba(0,0,0,0.3)',
                  padding: '8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  overflow: 'auto',
                  margin: '8px 0 0 30px',
                  color: '#fbbf24'
                }}>
                  {JSON.stringify(result.details, null, 2)}
                </pre>
              )}
            </div>
          ))}
        </div>

        {!isRunning && (
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h3 style={{ marginBottom: '16px' }}>Diagnostic Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px' }}>
              <div>
                <span style={{ color: '#22c55e', fontSize: '24px', fontWeight: 'bold' }}>
                  {results.filter(r => r.status === 'PASS').length}
                </span>
                <br />
                <span style={{ fontSize: '14px' }}>PASSED</span>
              </div>
              <div>
                <span style={{ color: '#f59e0b', fontSize: '24px', fontWeight: 'bold' }}>
                  {results.filter(r => r.status === 'WARNING').length}
                </span>
                <br />
                <span style={{ fontSize: '14px' }}>WARNINGS</span>
              </div>
              <div>
                <span style={{ color: '#ef4444', fontSize: '24px', fontWeight: 'bold' }}>
                  {results.filter(r => r.status === 'FAIL').length}
                </span>
                <br />
                <span style={{ fontSize: '14px' }}>FAILED</span>
              </div>
            </div>
            <button
              onClick={runDiagnostics}
              style={{
                marginTop: '16px',
                padding: '8px 16px',
                background: '#00d4aa',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Run Again
            </button>
          </div>
        )}

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px',
          padding: '16px',
          marginTop: '20px'
        }}>
          <h4 style={{ marginBottom: '8px' }}>System Information</h4>
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>
            <p>User Agent: {navigator.userAgent}</p>
            <p>URL: {window.location.href}</p>
            <p>Timestamp: {new Date().toISOString()}</p>
            <p>Screen: {screen.width}x{screen.height}</p>
            <p>Viewport: {window.innerWidth}x{window.innerHeight}</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}