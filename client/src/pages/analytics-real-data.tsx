import { useQuery } from '@tanstack/react-query';
import { usePaidAccess } from '@/hooks/usePaidAccess';

interface AnalyticsMetrics {
  totalOpportunities: number;
  avgROI: number;
  totalProfit: number;
  winRate: number;
  bestSport: string;
  bestBookmaker: string;
}

interface TimeSeriesData {
  date: string;
  roi: number;
  profit: number;
  opportunities: number;
}

interface ROIHeatmapData {
  sport: string;
  bookmaker: string;
  roi: number;
  opportunities: number;
  profit: number;
  volatility: number;
}

interface SportsData {
  sport: string;
  roi: number;
  opportunities: number;
  volume: number;
}

export default function Analytics() {
  const { user, hasAccess, currentPlan, hasAdminAccess } = usePaidAccess();
  
  // Calculate access level based on current plan
  const accessLevel = hasAdminAccess() ? 999 : 
    currentPlan === 'premium' ? 3 : 
    currentPlan === 'standard' ? 2 : 
    currentPlan === 'basics' ? 1 : 0;
    
  const planName = hasAdminAccess() ? 'Admin' : 
    currentPlan === 'premium' ? 'Premium' : 
    currentPlan === 'standard' ? 'Standard' : 
    currentPlan === 'basics' ? 'Basics' : 'Trial';

  // Fetch analytics data using existing API endpoints
  const { data: metrics, isLoading: metricsLoading } = useQuery<AnalyticsMetrics>({
    queryKey: ['/api/analytics/metrics'],
    enabled: accessLevel >= 2, // Standard plan and above
  });

  const { data: timeSeriesData, isLoading: timeSeriesLoading } = useQuery<TimeSeriesData[]>({
    queryKey: ['/api/analytics/time-series'],
    enabled: accessLevel >= 2,
  });

  const { data: roiHeatmap, isLoading: heatmapLoading } = useQuery<ROIHeatmapData[]>({
    queryKey: ['/api/analytics/roi-heatmap'],
    enabled: accessLevel >= 3, // Premium plan only
  });

  const { data: sportsData, isLoading: sportsLoading } = useQuery<SportsData[]>({
    queryKey: ['/api/analytics/sports'],
    enabled: accessLevel >= 2,
  });

  // Show upgrade prompt for insufficient access
  if (accessLevel < 2) {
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
          padding: '24px',
          textAlign: 'center'
        }}>
          <h1 style={{ marginBottom: '16px', fontSize: '24px' }}>Analytics - Upgrade Required</h1>
          <p style={{ color: '#9CA3AF', marginBottom: '24px' }}>
            Analytics dashboard requires Standard Plan (€299/month) or higher.
          </p>
          <div style={{ 
            padding: '20px', 
            background: 'linear-gradient(to right, rgba(34,197,94,0.15), rgba(22,163,74,0.08))', 
            border: '1px solid rgba(34,197,94,0.3)', 
            borderRadius: '12px' 
          }}>
            <h4 style={{ margin: '0 0 8px 0', fontWeight: '600' }}>Upgrade to Standard Plan</h4>
            <p style={{ margin: 0, fontSize: '14px', color: '#9CA3AF' }}>
              Get access to comprehensive analytics, ROI tracking, and performance insights.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Loading state
  if (metricsLoading || timeSeriesLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: '#0B193D', 
        padding: '24px',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            border: '3px solid rgba(255,255,255,0.3)', 
            borderTop: '3px solid #00d4aa', 
            borderRadius: '50%', 
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }}></div>
          <p>Loading analytics data...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    }}>
      {/* Header Card */}
      <div style={{ 
        background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', 
        borderRadius: '12px', 
        padding: '24px',
        marginBottom: '24px'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{ 
              margin: '0 0 8px 0', 
              fontSize: '24px', 
              fontWeight: 'bold' 
            }}>
              Analytics - {planName}
            </h1>
            <p style={{ 
              margin: 0, 
              color: '#9CA3AF' 
            }}>
              Real-time performance insights and ROI tracking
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
              {planName.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginBottom: '24px'
      }}>
        <div style={{ 
          padding: '20px', 
          background: 'rgba(255,255,255,0.05)', 
          borderRadius: '8px', 
          textAlign: 'center' 
        }}>
          <p style={{ 
            margin: '0 0 4px 0', 
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#00d4aa'
          }}>
            €{metrics?.totalProfit?.toLocaleString('it-IT', { minimumFractionDigits: 2 }) || '0.00'}
          </p>
          <p style={{ 
            margin: 0, 
            fontSize: '12px', 
            color: '#9CA3AF' 
          }}>
            Total Profit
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
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#00d4aa'
          }}>
            {metrics?.avgROI?.toFixed(1) || '0.0'}%
          </p>
          <p style={{ 
            margin: 0, 
            fontSize: '12px', 
            color: '#9CA3AF' 
          }}>
            Average ROI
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
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#00d4aa'
          }}>
            {metrics?.winRate?.toFixed(1) || '0.0'}%
          </p>
          <p style={{ 
            margin: 0, 
            fontSize: '12px', 
            color: '#9CA3AF' 
          }}>
            Win Rate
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
            fontSize: '24px', 
            fontWeight: 'bold',
            color: '#00d4aa'
          }}>
            {metrics?.totalOpportunities?.toLocaleString() || '0'}
          </p>
          <p style={{ 
            margin: 0, 
            fontSize: '12px', 
            color: '#9CA3AF' 
          }}>
            Total Opportunities
          </p>
        </div>
      </div>

      {/* Sports Performance */}
      {sportsData && (
        <div style={{ 
          background: 'rgba(255,255,255,0.05)', 
          border: '1px solid rgba(255,255,255,0.1)', 
          borderRadius: '12px', 
          padding: '24px',
          marginBottom: '24px'
        }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600' }}>
            Sports Performance
          </h3>
          <div style={{ display: 'grid', gap: '12px' }}>
            {sportsData.slice(0, 6).map((sport, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '12px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '8px'
              }}>
                <span style={{ fontWeight: '500' }}>{sport.sport}</span>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <span style={{ color: '#00d4aa', fontWeight: '600' }}>
                    {sport.roi.toFixed(1)}% ROI
                  </span>
                  <span style={{ color: '#9CA3AF', fontSize: '14px' }}>
                    {sport.opportunities} ops
                  </span>
                  <span style={{ color: '#9CA3AF', fontSize: '14px' }}>
                    €{sport.volume.toLocaleString('it-IT', { minimumFractionDigits: 0 })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Time Series Chart Placeholder */}
      {timeSeriesData && (
        <div style={{ 
          background: 'rgba(255,255,255,0.05)', 
          border: '1px solid rgba(255,255,255,0.1)', 
          borderRadius: '12px', 
          padding: '24px',
          marginBottom: '24px'
        }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600' }}>
            Performance Trends (Last 30 Days)
          </h3>
          <div style={{ 
            height: '200px', 
            background: 'rgba(255,255,255,0.03)', 
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#9CA3AF'
          }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ margin: '0 0 8px 0', fontSize: '16px' }}>
                {timeSeriesData.length} data points loaded
              </p>
              <p style={{ margin: 0, fontSize: '14px' }}>
                Latest ROI: {timeSeriesData[timeSeriesData.length - 1]?.roi.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Premium Features */}
      {accessLevel >= 3 && roiHeatmap && (
        <div style={{ 
          background: 'rgba(255,255,255,0.05)', 
          border: '1px solid rgba(255,255,255,0.1)', 
          borderRadius: '12px', 
          padding: '24px'
        }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600' }}>
            ROI Heatmap - Premium Analysis
          </h3>
          <div style={{ display: 'grid', gap: '12px' }}>
            {roiHeatmap.slice(0, 6).map((item, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '12px',
                background: `linear-gradient(to right, rgba(34,197,94,${Math.min(item.roi / 15, 1) * 0.3}), rgba(255,255,255,0.03))`,
                borderRadius: '8px',
                border: '1px solid rgba(34,197,94,0.3)'
              }}>
                <div>
                  <span style={{ fontWeight: '500' }}>{item.sport}</span>
                  <span style={{ color: '#9CA3AF', fontSize: '14px', marginLeft: '8px' }}>
                    @{item.bookmaker}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <span style={{ color: '#00d4aa', fontWeight: '600' }}>
                    {item.roi.toFixed(1)}%
                  </span>
                  <span style={{ color: '#9CA3AF', fontSize: '14px' }}>
                    €{item.profit.toFixed(0)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upgrade prompt for Standard users */}
      {accessLevel === 2 && (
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
            Unlock Premium Analytics
          </h4>
          <p style={{ 
            margin: 0, 
            fontSize: '14px', 
            color: '#9CA3AF' 
          }}>
            Upgrade to Premium (€599/month) for ROI heatmaps, ML predictions, and advanced portfolio analytics.
          </p>
        </div>
      )}
    </div>
  );
}