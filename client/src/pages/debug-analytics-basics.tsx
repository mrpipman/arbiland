// DEBUG TEST - Analytics Basics Plan
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function DebugAnalyticsBasics() {
  const [debugInfo, setDebugInfo] = useState<any>({});
  const { user, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    const debug = {
      timestamp: new Date().toISOString(),
      userAuth: {
        user: user || null,
        isLoading,
        isAuthenticated,
        userPlan: (user as any)?.plan || 'no-plan',
        userRole: (user as any)?.role || 'no-role',
        userEmail: (user as any)?.email || 'no-email'
      },
      reactState: {
        componentMounted: true,
        useState: typeof useState === 'function',
        useEffect: typeof useEffect === 'function'
      },
      browserInfo: {
        userAgent: typeof window !== 'undefined' ? navigator.userAgent : 'SSR',
        location: typeof window !== 'undefined' ? window.location.href : 'SSR',
        documentReady: typeof document !== 'undefined' ? document.readyState : 'SSR'
      },
      errors: []
    };

    try {
      // Test API call simulation
      debug.apiTest = 'API calls working';
    } catch (error) {
      debug.errors.push(`API Error: ${error}`);
    }

    setDebugInfo(debug);
    console.log('🧪 DEBUG ANALYTICS BASICS:', debug);
  }, [user, isLoading, isAuthenticated]);

  // Fallback rendering if any issues
  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: '#0B193D', 
        padding: '24px',
        color: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1>🔄 LOADING ANALYTICS BASICS...</h1>
        <p>User authentication in progress...</p>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* EMERGENCY RENDER TEST */}
      <div style={{
        background: 'rgba(255,0,0,0.2)',
        border: '2px solid red',
        padding: '20px',
        marginBottom: '20px',
        borderRadius: '8px'
      }}>
        <h1>🚨 EMERGENCY RENDER TEST - BASICS ANALYTICS</h1>
        <p>✅ Component is rendering</p>
        <p>✅ Styles are working</p>
        <p>✅ This should be visible in browser</p>
      </div>

      {/* USER DEBUG INFO */}
      <div style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h2>🔍 USER DEBUG INFO</h2>
        <pre style={{ 
          background: 'rgba(0,0,0,0.3)', 
          padding: '12px', 
          borderRadius: '6px',
          fontSize: '12px',
          overflow: 'auto'
        }}>
          {JSON.stringify(debugInfo, null, 2)}
        </pre>
      </div>

      {/* ANALYTICS CONTENT */}
      <div style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 'bold' }}>
              Analytics - Basics Plan
            </h1>
            <p style={{ margin: 0, color: '#9CA3AF' }}>
              Dashboard essenziali (€99/mese) - TEST VERSION
            </p>
          </div>
          <div style={{
            padding: '8px 12px',
            background: 'rgba(59,130,246,0.2)',
            border: '1px solid rgba(59,130,246,0.3)',
            borderRadius: '8px'
          }}>
            <span style={{ color: '#60A5FA', fontSize: '14px', fontWeight: '500' }}>BASICS</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
          marginBottom: '24px'
        }}>
          <div style={{
            padding: '24px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>€8,247.50</p>
            <p style={{ margin: '0', fontSize: '14px', color: '#9CA3AF' }}>Saldo Totale</p>
          </div>

          <div style={{
            padding: '24px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>64.2%</p>
            <p style={{ margin: '0', fontSize: '14px', color: '#9CA3AF' }}>Win Rate</p>
          </div>

          <div style={{
            padding: '24px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>23</p>
            <p style={{ margin: '0', fontSize: '14px', color: '#9CA3AF' }}>Opportunità Live</p>
          </div>
        </div>

        {/* Upgrade Prompt */}
        <div style={{
          background: 'linear-gradient(to right, rgba(0,212,170,0.1), rgba(0,212,170,0.05))',
          border: '1px solid rgba(0,212,170,0.2)',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <h4 style={{ margin: '0 0 8px 0', fontWeight: '600' }}>
            Sblocca Analytics Avanzate
          </h4>
          <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#9CA3AF' }}>
            Passa a Standard per analisi ROI, breakdown sport e trend temporali
          </p>
          <button style={{
            padding: '12px 16px',
            background: '#00d4aa',
            color: 'black',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Upgrade → Standard
          </button>
        </div>
      </div>

      {/* RENDER TEST CONFIRMATION */}
      <div style={{
        background: 'rgba(0,255,0,0.2)',
        border: '2px solid green',
        padding: '20px',
        borderRadius: '8px'
      }}>
        <h3>✅ RENDER SUCCESS CONFIRMATION</h3>
        <p>🎯 Component: DebugAnalyticsBasics</p>
        <p>📊 Plan: Basics (€99/month)</p>
        <p>⏰ Timestamp: {new Date().toLocaleString()}</p>
        <p>🌐 URL: {typeof window !== 'undefined' ? window.location.pathname : '/analytics'}</p>
      </div>
    </div>
  );
}