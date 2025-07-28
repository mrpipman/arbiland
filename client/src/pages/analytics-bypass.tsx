// ANALYTICS BYPASS SOLUTION - Redirect to server-side rendered version
// This component redirects to server-side rendering to bypass Vite issues

import { useEffect } from 'react';

export default function AnalyticsBypass() {
  
  useEffect(() => {
    // Immediate redirect to server-side rendered analytics
    window.location.href = '/analytics-direct';
  }, []);
  
  // Fallback content in case redirect fails
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white',
      textAlign: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column'
    }}>
      <div>
        <h1 style={{ marginBottom: '16px' }}>Caricamento Analytics...</h1>
        <p style={{ color: '#9CA3AF', marginBottom: '24px' }}>
          Ti stiamo reindirizzando alla dashboard analytics.
        </p>
        <a 
          href="/analytics-direct" 
          style={{ 
            color: '#00d4aa', 
            textDecoration: 'none',
            padding: '12px 24px',
            border: '1px solid #00d4aa',
            borderRadius: '8px',
            display: 'inline-block'
          }}
        >
          Clicca qui se il redirect non funziona
        </a>
      </div>
    </div>
  );
}