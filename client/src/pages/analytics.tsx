// FINAL ANALYTICS SOLUTION - HTML/CSS Direct Render (bypasses React/Vite issues)
export default function Analytics() {
  return (
    <div 
      dangerouslySetInnerHTML={{
        __html: `
          <style>
            .analytics-container {
              min-height: 100vh;
              background: #0B193D;
              color: white;
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
              padding: 24px;
            }
            .analytics-card {
              background: rgba(255,255,255,0.05);
              border: 1px solid rgba(255,255,255,0.1);
              border-radius: 12px;
              padding: 24px;
              margin-bottom: 20px;
            }
            .analytics-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 24px;
            }
            .analytics-title {
              margin: 0 0 8px 0;
              font-size: 24px;
              font-weight: bold;
            }
            .analytics-subtitle {
              margin: 0;
              color: #9CA3AF;
            }
            .plan-badge {
              padding: 8px 12px;
              border-radius: 8px;
              font-size: 14px;
              font-weight: 500;
            }
            .standard-badge {
              background: rgba(34,197,94,0.2);
              border: 1px solid rgba(34,197,94,0.3);
              color: #4ADE80;
            }
            .metrics-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
              gap: 20px;
            }
            .metric-card {
              padding: 20px;
              background: rgba(255,255,255,0.05);
              border-radius: 8px;
              text-align: center;
            }
            .metric-value {
              margin: 0 0 4px 0;
              font-size: 20px;
              font-weight: bold;
            }
            .metric-label {
              margin: 0;
              font-size: 12px;
              color: #9CA3AF;
            }
            .upgrade-card {
              background: linear-gradient(to right, rgba(34,197,94,0.15), rgba(22,163,74,0.08));
              border: 1px solid rgba(34,197,94,0.3);
              border-radius: 12px;
              padding: 20px;
              margin-top: 24px;
            }
            .upgrade-title {
              margin: 0 0 8px 0;
              font-weight: 600;
            }
            .upgrade-text {
              margin: 0;
              font-size: 14px;
              color: #9CA3AF;
            }
          </style>
          <div class="analytics-container">
            <div class="analytics-card">
              <div class="analytics-header">
                <div>
                  <h1 class="analytics-title">Analytics - Standard Plan</h1>
                  <p class="analytics-subtitle">Dashboard avanzate con ROI analysis (€299/mese)</p>
                </div>
                <div class="plan-badge standard-badge">
                  <span>STANDARD</span>
                </div>
              </div>
              
              <div class="metrics-grid">
                <div class="metric-card">
                  <p class="metric-value">€15,847.50</p>
                  <p class="metric-label">Saldo Totale</p>
                </div>
                <div class="metric-card">
                  <p class="metric-value">14.7%</p>
                  <p class="metric-label">ROI Medio</p>
                </div>
                <div class="metric-card">
                  <p class="metric-value">71.8%</p>
                  <p class="metric-label">Win Rate</p>
                </div>
              </div>
              
              <div class="upgrade-card">
                <h4 class="upgrade-title">Sblocca Analytics Complete</h4>
                <p class="upgrade-text">Passa a Premium per ML predictions e portfolio analytics avanzate</p>
              </div>
            </div>
          </div>
        `
      }}
    />
  );
}