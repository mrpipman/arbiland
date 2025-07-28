// DEBUG TEST - Analytics Standard Plan
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function DebugAnalyticsStandard() {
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
    console.log('🧪 DEBUG ANALYTICS STANDARD:', debug);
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
        <h1>🔄 LOADING ANALYTICS STANDARD...</h1>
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
        background: 'rgba(255,165,0,0.2)',
        border: '2px solid orange',
        padding: '20px',
        marginBottom: '20px',
        borderRadius: '8px'
      }}>
        <h1>🚨 EMERGENCY RENDER TEST - STANDARD ANALYTICS</h1>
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
              Analytics - Standard Plan
            </h1>
            <p style={{ margin: 0, color: '#9CA3AF' }}>
              Dashboard avanzate con ROI analysis (€299/mese) - TEST VERSION
            </p>
          </div>
          <div style={{
            padding: '8px 12px',
            background: 'rgba(34,197,94,0.2)',
            border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: '8px'
          }}>
            <span style={{ color: '#4ADE80', fontSize: '14px', fontWeight: '500' }}>STANDARD</span>
          </div>
        </div>

        {/* Enhanced Metrics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '20px',
          marginBottom: '24px'
        }}>
          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: 'bold' }}>€15,847.50</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#9CA3AF' }}>Saldo Totale</p>
            <p style={{ margin: '0', fontSize: '10px', color: '#4ADE80' }}>+8.4% questo mese</p>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: 'bold' }}>14.7%</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#9CA3AF' }}>ROI Medio</p>
            <p style={{ margin: '0', fontSize: '10px', color: '#60A5FA' }}>30 giorni</p>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: 'bold' }}>71.8%</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#9CA3AF' }}>Win Rate</p>
            <p style={{ margin: '0', fontSize: '10px', color: '#EAB308' }}>Trend +2.3%</p>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: 'bold' }}>1.84</p>
            <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#9CA3AF' }}>Sharpe Ratio</p>
            <p style={{ margin: '0', fontSize: '10px', color: '#A855F7' }}>Eccellente</p>
          </div>
        </div>

        {/* ROI by Sport */}
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '24px'
        }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600' }}>
            ROI per Sport (30 giorni)
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '12px'
          }}>
            <div style={{
              padding: '16px',
              background: 'rgba(34,197,94,0.15)',
              border: '1px solid rgba(34,197,94,0.3)',
              borderRadius: '8px'
            }}>
              <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>⚽ Calcio</p>
              <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold', color: '#4ADE80' }}>18.4%</p>
              <p style={{ margin: '0', fontSize: '12px', color: '#9CA3AF' }}>247 bets</p>
            </div>
            <div style={{
              padding: '16px',
              background: 'rgba(59,130,246,0.15)',
              border: '1px solid rgba(59,130,246,0.3)',
              borderRadius: '8px'
            }}>
              <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>🏀 Basket</p>
              <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold', color: '#60A5FA' }}>12.7%</p>
              <p style={{ margin: '0', fontSize: '12px', color: '#9CA3AF' }}>163 bets</p>
            </div>
            <div style={{
              padding: '16px',
              background: 'rgba(245,158,11,0.15)',
              border: '1px solid rgba(245,158,11,0.3)',
              borderRadius: '8px'
            }}>
              <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>🎾 Tennis</p>
              <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold', color: '#FBBF24' }}>15.2%</p>
              <p style={{ margin: '0', fontSize: '12px', color: '#9CA3AF' }}>89 bets</p>
            </div>
            <div style={{
              padding: '16px',
              background: 'rgba(139,92,246,0.15)',
              border: '1px solid rgba(139,92,246,0.3)',
              borderRadius: '8px'
            }}>
              <p style={{ margin: '0 0 4px 0', fontWeight: '600' }}>🏒 Hockey</p>
              <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold', color: '#A78BFA' }}>9.8%</p>
              <p style={{ margin: '0', fontSize: '12px', color: '#9CA3AF' }}>45 bets</p>
            </div>
          </div>
        </div>

        {/* Premium Upgrade */}
        <div style={{
          background: 'linear-gradient(to right, rgba(0,212,170,0.15), rgba(0,212,170,0.08))',
          border: '1px solid rgba(0,212,170,0.3)',
          borderRadius: '12px',
          padding: '24px'
        }}>
          <h4 style={{ margin: '0 0 8px 0', fontWeight: '600' }}>
            Sblocca Analytics Complete
          </h4>
          <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#9CA3AF' }}>
            Passa a Premium per ML predictions, heatmaps avanzate e portfolio analytics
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
            Upgrade → Premium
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
        <p>🎯 Component: DebugAnalyticsStandard</p>
        <p>📊 Plan: Standard (€299/month)</p>
        <p>⏰ Timestamp: {new Date().toLocaleString()}</p>
        <p>🌐 URL: {typeof window !== 'undefined' ? window.location.pathname : '/analytics'}</p>
      </div>
    </div>
  );
}