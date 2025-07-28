// WORKING ANALYTICS TIERED - Simple Implementation
import { useAuth } from '@/hooks/useAuth';

export default function AnalyticsTiered() {
  const { user, isLoading } = useAuth();

  // Loading state
  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: '#0B193D', 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
      }}>
        <div>
          <h2>Loading Analytics...</h2>
          <p>Authenticating user session...</p>
        </div>
      </div>
    );
  }

  // Get user plan
  const userPlan = (user as any)?.plan || 'basics';
  const userRole = (user as any)?.role || 'user';

  // Premium Analytics
  if (userRole === 'admin' || userPlan === 'premium') {
    return (
      <div style={{ minHeight: '100vh', background: '#0B193D', padding: '24px', color: 'white' }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 'bold' }}>Analytics - Premium Plan</h1>
              <p style={{ margin: 0, color: '#9CA3AF' }}>Dashboard complete con ML predictions (€599/mese)</p>
            </div>
            <div style={{ padding: '8px 12px', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '8px' }}>
              <span style={{ color: '#C084FC', fontSize: '14px', fontWeight: '500' }}>PREMIUM</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>€47,284.60</p>
              <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>Portfolio Totale</p>
            </div>
            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>21.4%</p>
              <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>ROI Medio</p>
            </div>
            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>2.47</p>
              <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>Sharpe Ratio</p>
            </div>
          </div>
          <div style={{ background: 'linear-gradient(to right, rgba(139,92,246,0.1), rgba(124,58,237,0.05))', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '12px', padding: '20px', marginTop: '24px' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600' }}>🤖 ML Predictions Engine</h3>
            <p style={{ margin: 0, color: '#C084FC' }}>AI-powered predictions and advanced portfolio analytics available</p>
          </div>
        </div>
      </div>
    );
  }

  // Standard Analytics
  if (userPlan === 'standard') {
    return (
      <div style={{ minHeight: '100vh', background: '#0B193D', padding: '24px', color: 'white' }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 'bold' }}>Analytics - Standard Plan</h1>
              <p style={{ margin: 0, color: '#9CA3AF' }}>Dashboard avanzate con ROI analysis (€299/mese)</p>
            </div>
            <div style={{ padding: '8px 12px', background: 'rgba(34,197,94,0.2)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '8px' }}>
              <span style={{ color: '#4ADE80', fontSize: '14px', fontWeight: '500' }}>STANDARD</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: 'bold' }}>€15,847.50</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#9CA3AF' }}>Saldo Totale</p>
            </div>
            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: 'bold' }}>14.7%</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#9CA3AF' }}>ROI Medio</p>
            </div>
            <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '20px', fontWeight: 'bold' }}>71.8%</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#9CA3AF' }}>Win Rate</p>
            </div>
          </div>
          <div style={{ background: 'linear-gradient(to right, rgba(34,197,94,0.15), rgba(22,163,74,0.08))', border: '1px solid rgba(34,197,94,0.3)', borderRadius: '12px', padding: '20px', marginTop: '24px' }}>
            <h4 style={{ margin: '0 0 8px 0', fontWeight: '600' }}>Sblocca Analytics Complete</h4>
            <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>Passa a Premium per ML predictions e portfolio analytics avanzate</p>
          </div>
        </div>
      </div>
    );
  }

  // Basics Analytics (default)
  return (
    <div style={{ minHeight: '100vh', background: '#0B193D', padding: '24px', color: 'white' }}>
      <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 'bold' }}>Analytics - Basics Plan</h1>
            <p style={{ margin: 0, color: '#9CA3AF' }}>Dashboard essenziali (€99/mese)</p>
          </div>
          <div style={{ padding: '8px 12px', background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '8px' }}>
            <span style={{ color: '#60A5FA', fontSize: '14px', fontWeight: '500' }}>BASICS</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>€8,247.50</p>
            <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>Saldo Totale</p>
          </div>
          <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>64.2%</p>
            <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>Win Rate</p>
          </div>
          <div style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold' }}>23</p>
            <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>Opportunità Live</p>
          </div>
        </div>
        <div style={{ background: 'linear-gradient(to right, rgba(0,212,170,0.1), rgba(0,212,170,0.05))', border: '1px solid rgba(0,212,170,0.2)', borderRadius: '12px', padding: '20px', marginTop: '24px' }}>
          <h4 style={{ margin: '0 0 8px 0', fontWeight: '600' }}>Sblocca Analytics Avanzate</h4>
          <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>Passa a Standard per analisi ROI e breakdown sport</p>
        </div>
      </div>
    </div>
  );
}