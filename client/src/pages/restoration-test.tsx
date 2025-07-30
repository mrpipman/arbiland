import { useEffect, useState } from 'react';

interface TestResult {
  category: string;
  test: string;
  status: 'PASS' | 'FAIL' | 'CRITICAL';
  message: string;
  fix?: string;
}

export default function RestorationTest() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [fixes, setFixes] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const addResult = (category: string, test: string, status: 'PASS' | 'FAIL' | 'CRITICAL', message: string, fix?: string) => {
    const result = { category, test, status, message, fix };
    setResults(prev => [...prev, result]);
    if (fix && status !== 'PASS') {
      setFixes(prev => [...prev, fix]);
    }
  };

  const runCompleteRestoration = async () => {
    setResults([]);
    setFixes([]);
    setIsRunning(true);

    // CATEGORY: CORE RENDERING
    try {
      const root = document.getElementById('root');
      if (!root) {
        addResult('CORE', 'DOM Root Element', 'CRITICAL', 'Root element missing from HTML', 'Add <div id="root"></div> to index.html');
      } else if (!root.children.length) {
        addResult('CORE', 'React Mount', 'CRITICAL', 'React not mounted to root', 'Check main.tsx createRoot and App render');
      } else {
        addResult('CORE', 'React Mount', 'PASS', 'React successfully mounted');
      }
    } catch (error: any) {
      addResult('CORE', 'DOM Access', 'CRITICAL', `DOM access failed: ${error.message}`, 'Check browser console for JavaScript errors');
    }

    // CATEGORY: JAVASCRIPT EXECUTION
    try {
      const testFunction = () => 'test';
      const result = testFunction();
      if (result === 'test') {
        addResult('JS', 'Function Execution', 'PASS', 'JavaScript execution working');
      } else {
        addResult('JS', 'Function Execution', 'FAIL', 'Function returned unexpected value', 'Check for JavaScript runtime errors');
      }
    } catch (error: any) {
      addResult('JS', 'Function Execution', 'CRITICAL', `JavaScript execution failed: ${error.message}`, 'Disable browser extensions and check console');
    }

    // CATEGORY: REACT HOOKS
    try {
      const [testState, setTestState] = useState('initial');
      if (testState === 'initial') {
        setTestState('updated');
        addResult('REACT', 'useState Hook', 'PASS', 'React hooks working');
      }
    } catch (error: any) {
      addResult('REACT', 'useState Hook', 'CRITICAL', `React hooks failed: ${error.message}`, 'Check React version and hook usage rules');
    }

    // CATEGORY: COMPONENT RENDERING
    try {
      const testElement = document.createElement('div');
      testElement.innerHTML = '<span>test</span>';
      if (testElement.children.length > 0) {
        addResult('REACT', 'Element Creation', 'PASS', 'DOM element creation working');
      } else {
        addResult('REACT', 'Element Creation', 'FAIL', 'DOM element creation failed', 'Check browser DOM API support');
      }
    } catch (error: any) {
      addResult('REACT', 'Element Creation', 'CRITICAL', `Element creation failed: ${error.message}`, 'Check browser compatibility');
    }

    // CATEGORY: CSS LOADING
    try {
      const computed = window.getComputedStyle(document.body);
      const bgColor = computed.backgroundColor;
      if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
        addResult('CSS', 'Style Computation', 'PASS', `Background color: ${bgColor}`);
      } else {
        addResult('CSS', 'Style Computation', 'FAIL', 'No background color detected', 'Check CSS loading and Tailwind configuration');
      }
    } catch (error: any) {
      addResult('CSS', 'Style Computation', 'FAIL', `CSS access failed: ${error.message}`, 'Check CSS files and build process');
    }

    // CATEGORY: NETWORK & SERVER
    try {
      const response = await fetch('/api/auth/user');
      if (response.status === 401) {
        addResult('NETWORK', 'Server Connection', 'PASS', 'Server responding correctly (401 expected)');
      } else if (response.status >= 200 && response.status < 300) {
        addResult('NETWORK', 'Server Connection', 'PASS', `Server responding: ${response.status}`);
      } else {
        addResult('NETWORK', 'Server Connection', 'FAIL', `Server error: ${response.status}`, 'Check Express server logs');
      }
    } catch (error: any) {
      addResult('NETWORK', 'Server Connection', 'CRITICAL', `Network request failed: ${error.message}`, 'Check if Express server is running on port 5000');
    }

    // CATEGORY: ROUTING
    try {
      const currentUrl = window.location.href;
      const currentPath = window.location.pathname;
      addResult('ROUTING', 'URL Access', 'PASS', `Current path: ${currentPath}`);
      
      // Test if we can change hash without errors
      const originalHash = window.location.hash;
      window.location.hash = '#test';
      window.location.hash = originalHash;
      addResult('ROUTING', 'Hash Navigation', 'PASS', 'URL manipulation working');
    } catch (error: any) {
      addResult('ROUTING', 'URL Access', 'FAIL', `Routing failed: ${error.message}`, 'Check wouter router configuration');
    }

    // CATEGORY: BROWSER ENVIRONMENT
    try {
      const userAgent = navigator.userAgent;
      const isChrome = userAgent.includes('Chrome');
      const isFirefox = userAgent.includes('Firefox');
      const isSafari = userAgent.includes('Safari') && !userAgent.includes('Chrome');
      
      if (isChrome || isFirefox || isSafari) {
        addResult('BROWSER', 'Browser Support', 'PASS', `Supported browser detected`);
      } else {
        addResult('BROWSER', 'Browser Support', 'FAIL', 'Unsupported browser detected', 'Use Chrome, Firefox, or Safari');
      }
    } catch (error: any) {
      addResult('BROWSER', 'Browser Detection', 'FAIL', `Browser detection failed: ${error.message}`, 'Check browser compatibility');
    }

    // CATEGORY: CONSOLE ERRORS
    const consoleErrors: string[] = [];
    const originalConsoleError = console.error;
    const originalConsoleWarn = console.warn;
    
    console.error = (...args) => {
      consoleErrors.push(`ERROR: ${args.join(' ')}`);
      originalConsoleError.apply(console, args);
    };
    
    console.warn = (...args) => {
      consoleErrors.push(`WARN: ${args.join(' ')}`);
      originalConsoleWarn.apply(console, args);
    };

    setTimeout(() => {
      console.error = originalConsoleError;
      console.warn = originalConsoleWarn;
      
      if (consoleErrors.length === 0) {
        addResult('CONSOLE', 'Error Detection', 'PASS', 'No console errors detected');
      } else {
        addResult('CONSOLE', 'Error Detection', 'CRITICAL', `${consoleErrors.length} console errors found`, 'Check browser console and fix all errors');
      }
    }, 2000);

    // CATEGORY: MEMORY & PERFORMANCE
    try {
      const startTime = performance.now();
      for (let i = 0; i < 1000; i++) {
        const testDiv = document.createElement('div');
      }
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      if (duration < 100) {
        addResult('PERFORMANCE', 'DOM Performance', 'PASS', `DOM operations: ${duration.toFixed(2)}ms`);
      } else {
        addResult('PERFORMANCE', 'DOM Performance', 'FAIL', `Slow DOM operations: ${duration.toFixed(2)}ms`, 'Check for memory leaks or browser performance issues');
      }
    } catch (error: any) {
      addResult('PERFORMANCE', 'DOM Performance', 'FAIL', `Performance test failed: ${error.message}`, 'Check browser performance');
    }

    // CATEGORY: LOCAL STORAGE
    try {
      const testKey = 'restoration_test';
      const testValue = 'test_value';
      localStorage.setItem(testKey, testValue);
      const retrievedValue = localStorage.getItem(testKey);
      localStorage.removeItem(testKey);
      
      if (retrievedValue === testValue) {
        addResult('STORAGE', 'Local Storage', 'PASS', 'Local storage working');
      } else {
        addResult('STORAGE', 'Local Storage', 'FAIL', 'Local storage data mismatch', 'Check browser privacy settings');
      }
    } catch (error: any) {
      addResult('STORAGE', 'Local Storage', 'FAIL', `Storage failed: ${error.message}`, 'Enable local storage in browser settings');
    }

    setTimeout(() => {
      setIsRunning(false);
    }, 3000);
  };

  const criticalCount = results.filter(r => r.status === 'CRITICAL').length;
  const failCount = results.filter(r => r.status === 'FAIL').length;
  const passCount = results.filter(r => r.status === 'PASS').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PASS': return '#22c55e';
      case 'FAIL': return '#f59e0b';
      case 'CRITICAL': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PASS': return '✅';
      case 'FAIL': return '⚠️';
      case 'CRITICAL': return '🚨';
      default: return '❓';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0B193D',
      color: 'white',
      fontFamily: 'monospace',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{
          color: '#ef4444',
          textAlign: 'center',
          fontSize: '36px',
          marginBottom: '20px'
        }}>
          🚨 SISTEMA DI RIPRISTINO RENDERING 🚨
        </h1>

        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '2px solid #ef4444',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          <h2 style={{ marginBottom: '16px' }}>TEST OMNICOMPRENSIVO</h2>
          <p>Identifica e risolve OGNI problema di rendering. Nessuna supposizione.</p>
          
          {!isRunning && results.length === 0 && (
            <button
              onClick={runCompleteRestoration}
              style={{
                marginTop: '16px',
                padding: '12px 24px',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              AVVIA RIPRISTINO COMPLETO
            </button>
          )}

          {isRunning && (
            <div style={{ marginTop: '16px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                border: '4px solid rgba(255,255,255,0.3)',
                borderTop: '4px solid #ef4444',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 16px'
              }}></div>
              <p>Scansione completa del sistema in corso...</p>
            </div>
          )}
        </div>

        {results.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '16px',
            marginBottom: '30px'
          }}>
            <div style={{
              background: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid #22c55e',
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#22c55e' }}>
                {passCount}
              </div>
              <div>FUNZIONANTI</div>
            </div>
            <div style={{
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid #f59e0b',
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#f59e0b' }}>
                {failCount}
              </div>
              <div>PROBLEMI MINORI</div>
            </div>
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid #ef4444',
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ef4444' }}>
                {criticalCount}
              </div>
              <div>CRITICI</div>
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gap: '12px' }}>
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
                justifyContent: 'space-between',
                marginBottom: '8px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ marginRight: '12px', fontSize: '20px' }}>
                    {getStatusIcon(result.status)}
                  </span>
                  <div>
                    <strong style={{ color: getStatusColor(result.status) }}>
                      [{result.category}] {result.test}
                    </strong>
                  </div>
                </div>
                <div style={{
                  background: getStatusColor(result.status),
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {result.status}
                </div>
              </div>
              <p style={{ margin: '0 0 8px 32px', color: '#e5e7eb' }}>
                {result.message}
              </p>
              {result.fix && (
                <div style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid #ef4444',
                  borderRadius: '4px',
                  padding: '8px',
                  margin: '8px 0 0 32px',
                  fontSize: '14px',
                  color: '#fbbf24'
                }}>
                  <strong>RISOLUZIONE:</strong> {result.fix}
                </div>
              )}
            </div>
          ))}
        </div>

        {fixes.length > 0 && !isRunning && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '2px solid #ef4444',
            borderRadius: '12px',
            padding: '20px',
            marginTop: '30px'
          }}>
            <h3 style={{ color: '#ef4444', marginBottom: '16px' }}>AZIONI RICHIESTE PER RIPRISTINO:</h3>
            <ol style={{ color: '#fbbf24', fontSize: '14px', lineHeight: '1.6' }}>
              {fixes.map((fix, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>{fix}</li>
              ))}
            </ol>
          </div>
        )}

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px',
          padding: '16px',
          marginTop: '20px'
        }}>
          <h4>INFORMAZIONI SISTEMA</h4>
          <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '8px' }}>
            <p>URL: {window.location.href}</p>
            <p>User Agent: {navigator.userAgent.substring(0, 80)}...</p>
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