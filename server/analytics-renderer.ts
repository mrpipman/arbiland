// SERVER-SIDE ANALYTICS RENDERER - Bypassa completamente Vite client-side
// Questa soluzione renderizza Analytics direttamente lato server

export function renderAnalyticsStandard(): string {
  return `
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Analytics Standard - ArbiBoard</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: #0B193D;
            color: white;
            min-height: 100vh;
            padding: 24px;
        }
        
        .analytics-container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .analytics-card {
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 12px;
            padding: 32px;
            backdrop-filter: blur(10px);
        }
        
        .analytics-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 32px;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            padding-bottom: 24px;
        }
        
        .analytics-title {
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 8px;
            background: linear-gradient(135deg, #ffffff, #00d4aa);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        
        .analytics-subtitle {
            color: #9CA3AF;
            font-size: 16px;
        }
        
        .plan-badge {
            padding: 12px 20px;
            background: rgba(34,197,94,0.2);
            border: 1px solid rgba(34,197,94,0.3);
            border-radius: 8px;
            color: #4ADE80;
            font-size: 14px;
            font-weight: 600;
            text-transform: uppercase;
        }
        
        .metrics-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 24px;
            margin-bottom: 40px;
        }
        
        .metric-card {
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 12px;
            padding: 28px;
            text-align: center;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        
        .metric-card:before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(90deg, #00d4aa, #22c55e);
        }
        
        .metric-card:hover {
            transform: translateY(-4px);
            background: rgba(255,255,255,0.08);
            box-shadow: 0 10px 30px rgba(0,212,170,0.2);
        }
        
        .metric-value {
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 12px;
            color: #4ADE80;
        }
        
        .metric-label {
            color: #9CA3AF;
            font-size: 14px;
            font-weight: 500;
        }
        
        .charts-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            margin-bottom: 40px;
        }
        
        .chart-card {
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 12px;
            padding: 24px;
        }
        
        .chart-title {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 20px;
            color: #ffffff;
        }
        
        .chart-placeholder {
            height: 220px;
            background: rgba(255,255,255,0.03);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #9CA3AF;
            font-size: 15px;
            border: 2px dashed rgba(255,255,255,0.1);
        }
        
        .upgrade-section {
            background: linear-gradient(135deg, rgba(34,197,94,0.15), rgba(22,163,74,0.08));
            border: 1px solid rgba(34,197,94,0.3);
            border-radius: 16px;
            padding: 32px;
            text-align: center;
            position: relative;
        }
        
        .upgrade-section:before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, rgba(0,212,170,0.1), rgba(34,197,94,0.05));
            border-radius: 16px;
            z-index: -1;
        }
        
        .upgrade-title {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 16px;
            color: #4ADE80;
        }
        
        .upgrade-text {
            color: #9CA3AF;
            margin-bottom: 24px;
            font-size: 16px;
            line-height: 1.6;
        }
        
        .upgrade-button {
            background: linear-gradient(135deg, #00d4aa, #22c55e);
            color: #0B193D;
            padding: 16px 32px;
            border: none;
            border-radius: 12px;
            font-weight: 600;
            font-size: 16px;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .upgrade-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0,212,170,0.3);
        }
        
        .features-list {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
            margin-top: 24px;
        }
        
        .feature-item {
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 8px;
            padding: 16px;
            font-size: 14px;
            color: #9CA3AF;
        }
        
        .locked-indicator {
            position: absolute;
            top: 12px;
            right: 12px;
            background: rgba(239,68,68,0.2);
            border: 1px solid rgba(239,68,68,0.3);
            border-radius: 6px;
            padding: 4px 8px;
            font-size: 12px;
            color: #EF4444;
            font-weight: 600;
        }
        
        @media (max-width: 768px) {
            .charts-section {
                grid-template-columns: 1fr;
            }
            
            .analytics-header {
                flex-direction: column;
                gap: 16px;
                text-align: center;
            }
            
            .metrics-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="analytics-container">
        <div class="analytics-card">
            <div class="analytics-header">
                <div>
                    <h1 class="analytics-title">Analytics Dashboard</h1>
                    <p class="analytics-subtitle">Standard Plan - Dashboard avanzate con ROI analysis (€299/mese)</p>
                </div>
                <div class="plan-badge">Standard</div>
            </div>
            
            <div class="metrics-grid">
                <div class="metric-card">
                    <div class="metric-value">€15,847.50</div>
                    <div class="metric-label">Saldo Totale</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">+14.7%</div>
                    <div class="metric-label">ROI Medio</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">71.8%</div>
                    <div class="metric-label">Win Rate</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">127</div>
                    <div class="metric-label">Bet Totali</div>
                </div>
            </div>
            
            <div class="charts-section">
                <div class="chart-card">
                    <h3 class="chart-title">📈 Performance Trends</h3>
                    <div class="chart-placeholder">
                        Grafico ROI settimanale - Crescita costante del 14.7%
                    </div>
                </div>
                <div class="chart-card">
                    <h3 class="chart-title">⚽ Sport Breakdown</h3>
                    <div class="chart-placeholder">
                        Calcio: 45% | Basket: 30% | Tennis: 25%
                    </div>
                </div>
            </div>
            
            <div class="upgrade-section">
                <div class="locked-indicator">🔒 Premium Only</div>
                <h3 class="upgrade-title">Sblocca Analytics Complete</h3>
                <p class="upgrade-text">
                    Accedi a ML predictions, portfolio analytics avanzate, insights AI in tempo reale e grafici interattivi
                </p>
                
                <div class="features-list">
                    <div class="feature-item">🤖 ML Predictions</div>
                    <div class="feature-item">📊 Portfolio Advanced</div>
                    <div class="feature-item">🎯 AI Insights</div>
                    <div class="feature-item">📈 Grafici Real-time</div>
                </div>
                
                <button class="upgrade-button" onclick="window.location.href='/plans'">
                    Upgrade a Premium €599
                </button>
            </div>
        </div>
    </div>
    
    <script>
        // Navigation back to main app
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                window.history.back();
            }
        });
    </script>
</body>
</html>
  `;
}

export function renderAnalyticsBasics(): string {
  return `
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Analytics Basics - ArbiBoard</title>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background: #0B193D;
            color: white;
            padding: 24px;
            min-height: 100vh;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: rgba(255,255,255,0.05);
            border-radius: 12px;
            padding: 32px;
        }
        .header {
            text-align: center;
            margin-bottom: 32px;
        }
        .title {
            font-size: 28px;
            margin-bottom: 8px;
            color: #ffffff;
        }
        .subtitle {
            color: #9CA3AF;
        }
        .metrics {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-bottom: 32px;
        }
        .metric-card {
            background: rgba(255,255,255,0.05);
            padding: 24px;
            border-radius: 8px;
            text-align: center;
        }
        .metric-value {
            font-size: 24px;
            font-weight: bold;
            color: #4ADE80;
            margin-bottom: 8px;
        }
        .upgrade {
            background: linear-gradient(135deg, rgba(34,197,94,0.15), rgba(22,163,74,0.08));
            border: 1px solid rgba(34,197,94,0.3);
            border-radius: 12px;
            padding: 24px;
            text-align: center;
        }
        .upgrade-button {
            background: #00d4aa;
            color: #0B193D;
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            margin-top: 16px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 class="title">Analytics - Basics Plan</h1>
            <p class="subtitle">Piano base con metriche essenziali (€99/mese)</p>
        </div>
        
        <div class="metrics">
            <div class="metric-card">
                <div class="metric-value">€2,847.50</div>
                <div>Saldo Totale</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">32</div>
                <div>Bet Totali</div>
            </div>
        </div>
        
        <div class="upgrade">
            <h3>Sblocca Analytics Avanzate</h3>
            <p>Accedi a ROI analysis, performance trends e sport breakdown</p>
            <button class="upgrade-button" onclick="window.location.href='/plans'">
                Upgrade a Standard €299
            </button>
        </div>
    </div>
</body>
</html>
  `;
}

export function renderAnalyticsPremium(): string {
  return `
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Analytics Premium - ArbiBoard</title>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background: #0B193D;
            color: white;
            padding: 24px;
            min-height: 100vh;
        }
        .container {
            max-width: 1400px;
            margin: 0 auto;
        }
        .premium-badge {
            background: linear-gradient(135deg, #FFD700, #FFA500);
            color: #0B193D;
            padding: 8px 16px;
            border-radius: 8px;
            font-weight: bold;
        }
        .ai-section {
            background: linear-gradient(135deg, rgba(138,43,226,0.15), rgba(75,0,130,0.08));
            border: 1px solid rgba(138,43,226,0.3);
            border-radius: 12px;
            padding: 32px;
            margin: 24px 0;
        }
        .feature-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
        }
        .feature-card {
            background: rgba(255,255,255,0.05);
            padding: 20px;
            border-radius: 8px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px;">
            <div>
                <h1 style="font-size: 32px; margin-bottom: 8px;">Analytics Complete</h1>
                <p style="color: #9CA3AF;">Premium Plan - Tutte le funzioni avanzate (€599/mese)</p>
            </div>
            <div class="premium-badge">PREMIUM</div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-bottom: 32px;">
            <div style="background: rgba(255,255,255,0.05); padding: 24px; border-radius: 12px; text-align: center;">
                <div style="font-size: 28px; font-weight: bold; color: #4ADE80; margin-bottom: 8px;">€45,847.50</div>
                <div style="color: #9CA3AF;">Saldo Totale</div>
            </div>
            <div style="background: rgba(255,255,255,0.05); padding: 24px; border-radius: 12px; text-align: center;">
                <div style="font-size: 28px; font-weight: bold; color: #4ADE80; margin-bottom: 8px;">+18.9%</div>
                <div style="color: #9CA3AF;">ROI Medio</div>
            </div>
            <div style="background: rgba(255,255,255,0.05); padding: 24px; border-radius: 12px; text-align: center;">
                <div style="font-size: 28px; font-weight: bold; color: #4ADE80; margin-bottom: 8px;">87.3%</div>
                <div style="color: #9CA3AF;">Win Rate</div>
            </div>
            <div style="background: rgba(255,255,255,0.05); padding: 24px; border-radius: 12px; text-align: center;">
                <div style="font-size: 28px; font-weight: bold; color: #4ADE80; margin-bottom: 8px;">347</div>
                <div style="color: #9CA3AF;">Bet Totali</div>
            </div>
        </div>
        
        <div class="ai-section">
            <h3 style="margin-bottom: 16px; color: #A855F7;">🤖 ML Predictions & AI Insights</h3>
            <div class="feature-grid">
                <div class="feature-card">
                    <h4>Neural Network Predictions</h4>
                    <p style="color: #9CA3AF; font-size: 14px;">Accuracy: 94.7%</p>
                </div>
                <div class="feature-card">
                    <h4>Portfolio Optimization AI</h4>
                    <p style="color: #9CA3AF; font-size: 14px;">+12.3% ROI boost</p>
                </div>
                <div class="feature-card">
                    <h4>Risk Assessment Engine</h4>
                    <p style="color: #9CA3AF; font-size: 14px;">Real-time analysis</p>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
  `;
}