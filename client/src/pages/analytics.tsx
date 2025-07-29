import { useEffect } from 'react';

// ANALYTICS REDIRECT TO SERVER-SIDE SOLUTION
export default function Analytics() {
  
  useEffect(() => {
    // Redirect to working server-side analytics
    window.location.href = '/analytics-server';
  }, []);
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    }}>
      <div style={{ 
        background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', 
        borderRadius: '12px', 
        padding: '24px' 
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '24px' 
        }}>
          <div>
            <h1 style={{ 
              margin: '0 0 8px 0', 
              fontSize: '24px', 
              fontWeight: 'bold' 
            }}>
              Redirecting to Analytics...
            </h1>
            <p style={{ 
              margin: 0, 
              color: '#9CA3AF' 
            }}>
              Redirecting to server-side analytics solution
            </p>
          </div>
          <div style={{ 
            padding: '8px 12px', 
            background: 'rgba(34,197,94,0.2)', 
            border: '1px solid rgba(34,197,94,0.3)', 
            borderRadius: '8px' 
          }}>
            <span style={{ 
              color: '#4ADE80', 
              fontSize: '14px', 
              fontWeight: '500' 
            }}>
              STANDARD
            </span>
          </div>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
          gap: '20px' 
        }}>
          <div style={{ 
            padding: '20px', 
            background: 'rgba(255,255,255,0.05)', 
            borderRadius: '8px', 
            textAlign: 'center' 
          }}>
            <p style={{ 
              margin: '0 0 4px 0', 
              fontSize: '20px', 
              fontWeight: 'bold' 
            }}>
              €15,847.50
            </p>
            <p style={{ 
              margin: 0, 
              fontSize: '12px', 
              color: '#9CA3AF' 
            }}>
              Saldo Totale
            </p>
          </div>
          <div style={{ 
            padding: '20px', 
            background: 'rgba(255,255,255,0.05)', 
            borderRadius: '8px', 
            textAlign: 'center' 
          }}>
            <p style={{ 
              margin: '0 0 4px 0', 
              fontSize: '20px', 
              fontWeight: 'bold' 
            }}>
              14.7%
            </p>
            <p style={{ 
              margin: 0, 
              fontSize: '12px', 
              color: '#9CA3AF' 
            }}>
              ROI Medio
            </p>
          </div>
          <div style={{ 
            padding: '20px', 
            background: 'rgba(255,255,255,0.05)', 
            borderRadius: '8px', 
            textAlign: 'center' 
          }}>
            <p style={{ 
              margin: '0 0 4px 0', 
              fontSize: '20px', 
              fontWeight: 'bold' 
            }}>
              71.8%
            </p>
            <p style={{ 
              margin: 0, 
              fontSize: '12px', 
              color: '#9CA3AF' 
            }}>
              Win Rate
            </p>
          </div>
        </div>
        
        <div style={{ 
          background: 'linear-gradient(to right, rgba(34,197,94,0.15), rgba(22,163,74,0.08))', 
          border: '1px solid rgba(34,197,94,0.3)', 
          borderRadius: '12px', 
          padding: '20px', 
          marginTop: '24px' 
        }}>
          <h4 style={{ 
            margin: '0 0 8px 0', 
            fontWeight: '600' 
          }}>
            Sblocca Analytics Complete
          </h4>
          <p style={{ 
            margin: 0, 
            fontSize: '14px', 
            color: '#9CA3AF' 
          }}>
            Passa a Premium per ML predictions e portfolio analytics avanzate
          </p>
        </div>
      </div>
    </div>
  );

}