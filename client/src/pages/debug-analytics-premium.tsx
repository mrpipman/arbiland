// DEBUG TEST - Analytics Premium Plan  
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function DebugAnalyticsPremium() {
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

    setDebugInfo(debug);
    console.log('🧪 DEBUG ANALYTICS PREMIUM:', debug);
  }, [user, isLoading, isAuthenticated]);

  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: '#0B193D', 
        padding: '24px',
        color: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1>🔄 LOADING ANALYTICS PREMIUM...</h1>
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
        background: 'rgba(128,0,128,0.2)',
        border: '2px solid purple',
        padding: '20px',
        marginBottom: '20px',
        borderRadius: '8px'
      }}>
        <h1>🚨 EMERGENCY RENDER TEST - PREMIUM ANALYTICS</h1>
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
              Analytics - Premium Plan
            </h1>
            <p style={{ margin: 0, color: '#9CA3AF' }}>
              Dashboard complete con ML predictions (€599/mese) - TEST VERSION
            </p>
          </div>
          <div style={{
            padding: '8px 12px',
            background: 'rgba(139,92,246,0.2)',
            border: '1px solid rgba(139,92,246,0.3)',
            borderRadius: '8px'
          }}>
            <span style={{ color: '#C084FC', fontSize: '14px', fontWeight: '500' }}>PREMIUM</span>
          </div>
        </div>

        {/* Complete Metrics Suite */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold' }}>€47,284.60</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '10px', color: '#9CA3AF' }}>Portfolio Totale</p>
            <p style={{ margin: '0', fontSize: '9px', color: '#10B981' }}>+18.7% YTD</p>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold' }}>21.4%</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '10px', color: '#9CA3AF' }}>ROI Medio</p>
            <p style={{ margin: '0', fontSize: '9px', color: '#3B82F6' }}>90 giorni</p>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold' }}>2.47</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '10px', color: '#9CA3AF' }}>Sharpe Ratio</p>
            <p style={{ margin: '0', fontSize: '9px', color: '#EAB308' }}>Ottimo</p>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold' }}>-3.2%</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '10px', color: '#9CA3AF' }}>Max Drawdown</p>
            <p style={{ margin: '0', fontSize: '9px', color: '#A855F7' }}>Basso rischio</p>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold' }}>0.27</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '10px', color: '#9CA3AF' }}>Kelly %</p>
            <p style={{ margin: '0', fontSize: '9px', color: '#EF4444' }}>Ottimale</p>
          </div>
        </div>

        {/* ML Predictions Engine */}
        <div style={{
          background: 'linear-gradient(to right, rgba(139,92,246,0.1), rgba(124,58,237,0.05))',
          border: '1px solid rgba(139,92,246,0.2)',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>🤖 ML Predictions Engine</h3>
            <div style={{
              padding: '4px 8px',
              background: 'rgba(139,92,246,0.2)',
              border: '1px solid rgba(139,92,246,0.3)',
              borderRadius: '4px'
            }}>
              <span style={{ color: '#C084FC', fontSize: '10px' }}>AI POWERED</span>
            </div>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px'
          }}>
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#C084FC', fontSize: '14px', fontWeight: '600' }}>
                Prossima Opportunità
              </h4>
              <p style={{ margin: '0 0 4px 0', fontSize: '14px' }}>Liverpool vs Arsenal</p>
              <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#9CA3AF' }}>Over 2.5 Goals</p>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#4ADE80', fontSize: '12px' }}>Probabilità: 87.3%</span>
                <span style={{ color: '#FBBF24', fontSize: '12px' }}>ROI: 24.6%</span>
              </div>
            </div>
            
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#C084FC', fontSize: '14px', fontWeight: '600' }}>
                Value Bet Alert
              </h4>
              <p style={{ margin: '0 0 4px 0', fontSize: '14px' }}>Lakers vs Warriors</p>
              <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#9CA3AF' }}>Warriors +5.5</p>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#4ADE80', fontSize: '12px' }}>Edge: 12.8%</span>
                <span style={{ color: '#60A5FA', fontSize: '12px' }}>Kelly: 0.15</span>
              </div>
            </div>
            
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#C084FC', fontSize: '14px', fontWeight: '600' }}>
                Market Inefficiency
              </h4>
              <p style={{ margin: '0 0 4px 0', fontSize: '14px' }}>Djokovic vs Nadal</p>
              <p style={{ margin: '0 0 8px 0', fontSize: '12px', color: '#9CA3AF' }}>Set Betting</p>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#EF4444', fontSize: '12px' }}>Risk: Basso</span>
                <span style={{ color: '#4ADE80', fontSize: '12px' }}>Profit: €847</span>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Status */}
        <div style={{
          background: 'linear-gradient(to right, rgba(34,197,94,0.15), rgba(22,163,74,0.08))',
          border: '1px solid rgba(34,197,94,0.3)',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h4 style={{ margin: '0 0 8px 0', fontWeight: '600' }}>
                🏆 Piano Premium Attivato
              </h4>
              <p style={{ margin: '0', fontSize: '14px', color: '#9CA3AF' }}>
                Hai accesso a tutte le funzioni analytics avanzate e ML predictions
              </p>
            </div>
            <div style={{
              padding: '12px 16px',
              background: 'rgba(34,197,94,0.2)',
              border: '1px solid rgba(34,197,94,0.3)',
              borderRadius: '8px'
            }}>
              <span style={{ color: '#4ADE80', fontWeight: '600' }}>PREMIUM ACTIVE</span>
            </div>
          </div>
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
        <p>🎯 Component: DebugAnalyticsPremium</p>
        <p>📊 Plan: Premium (€599/month)</p>
        <p>🤖 ML Predictions: Active</p>
        <p>⏰ Timestamp: {new Date().toLocaleString()}</p>
        <p>🌐 URL: {typeof window !== 'undefined' ? window.location.pathname : '/analytics'}</p>
      </div>
    </div>
  );
}