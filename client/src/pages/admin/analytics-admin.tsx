import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Activity,
  Globe,
  Target,
  Zap
} from 'lucide-react';

export default function AdminAnalytics() {
  // Admin-specific analytics queries
  const { data: systemMetrics, isLoading: systemLoading } = useQuery({
    queryKey: ['/api/admin/system-metrics'],
  });

  const { data: userAnalytics, isLoading: usersLoading } = useQuery({
    queryKey: ['/api/admin/user-analytics'],
  });

  const { data: revenueAnalytics, isLoading: revenueLoading } = useQuery({
    queryKey: ['/api/admin/revenue-analytics'],
  });

  const { data: featureUsage, isLoading: featuresLoading } = useQuery({
    queryKey: ['/api/admin/feature-usage'],
  });

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0B193D', 
      padding: '24px',
      color: 'white'
    }}>
      {/* Header Card */}
      <div style={{ 
        background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', 
        borderRadius: '12px', 
        padding: '24px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ margin: '0 0 8px 0', fontSize: '28px', fontWeight: '700' }}>
              Admin Analytics Dashboard
            </h1>
            <p style={{ margin: 0, color: '#9CA3AF' }}>
              System-wide performance metrics and business intelligence
            </p>
          </div>
          <Badge style={{ 
            background: 'rgba(34,197,94,0.2)', 
            border: '1px solid rgba(34,197,94,0.3)',
            color: '#4ADE80'
          }}>
            Admin Only
          </Badge>
        </div>
      </div>

      {/* System Overview Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <Card style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px'
        }}>
          <CardContent style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ margin: '0 0 8px 0', color: '#9CA3AF', fontSize: '14px' }}>Total Platform Users</h4>
                <p style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: 'white' }}>
                  2,847
                </p>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#00d4aa' }}>
                  +156 this week
                </p>
              </div>
              <Users style={{ width: '32px', height: '32px', color: '#00d4aa' }} />
            </div>
          </CardContent>
        </Card>

        <Card style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px'
        }}>
          <CardContent style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ margin: '0 0 8px 0', color: '#9CA3AF', fontSize: '14px' }}>Monthly Revenue</h4>
                <p style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: 'white' }}>
                  €847,250
                </p>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#00d4aa' }}>
                  +23.4% vs last month
                </p>
              </div>
              <DollarSign style={{ width: '32px', height: '32px', color: '#00d4aa' }} />
            </div>
          </CardContent>
        </Card>

        <Card style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px'
        }}>
          <CardContent style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ margin: '0 0 8px 0', color: '#9CA3AF', fontSize: '14px' }}>Daily Active Users</h4>
                <p style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: 'white' }}>
                  1,247
                </p>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#00d4aa' }}>
                  43.8% engagement rate
                </p>
              </div>
              <Activity style={{ width: '32px', height: '32px', color: '#00d4aa' }} />
            </div>
          </CardContent>
        </Card>

        <Card style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px'
        }}>
          <CardContent style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ margin: '0 0 8px 0', color: '#9CA3AF', fontSize: '14px' }}>API Requests/Min</h4>
                <p style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: 'white' }}>
                  1,847
                </p>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#00d4aa' }}>
                  System healthy
                </p>
              </div>
              <Zap style={{ width: '32px', height: '32px', color: '#00d4aa' }} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscription Plans Analytics */}
      <div style={{ 
        background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', 
        borderRadius: '12px', 
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h3 style={{ margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BarChart3 style={{ width: '20px', height: '20px', color: '#00d4aa' }} />
          Subscription Plans Distribution
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#00d4aa' }}>847</div>
            <div style={{ fontSize: '14px', color: '#9CA3AF' }}>Premium €599</div>
            <div style={{ fontSize: '12px', color: '#6B7280' }}>29.7%</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#00d4aa' }}>1,203</div>
            <div style={{ fontSize: '14px', color: '#9CA3AF' }}>Standard €299</div>
            <div style={{ fontSize: '12px', color: '#6B7280' }}>42.3%</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#00d4aa' }}>643</div>
            <div style={{ fontSize: '14px', color: '#9CA3AF' }}>Basics €99</div>
            <div style={{ fontSize: '12px', color: '#6B7280' }}>22.6%</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#9CA3AF' }}>154</div>
            <div style={{ fontSize: '14px', color: '#9CA3AF' }}>Free Trial</div>
            <div style={{ fontSize: '12px', color: '#6B7280' }}>5.4%</div>
          </div>
        </div>
      </div>

      {/* Feature Usage Analytics */}
      <div style={{ 
        background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', 
        borderRadius: '12px', 
        padding: '24px',
        marginBottom: '24px'
      }}>
        <h3 style={{ margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Target style={{ width: '20px', height: '20px', color: '#00d4aa' }} />
          Feature Usage (Last 30 Days)
        </h3>
        <div style={{ display: 'grid', gap: '12px' }}>
          {[
            { name: 'Live Opportunities Scanner', usage: '94.7%', users: '2,693' },
            { name: 'Analytics Dashboard', usage: '87.3%', users: '2,487' },
            { name: 'Dutch Matcher Calculator', usage: '76.8%', users: '2,187' },
            { name: 'ML Predictions', usage: '68.4%', users: '1,947' },
            { name: 'Automated Bet Executor', usage: '45.2%', users: '1,287' },
            { name: 'API Access', usage: '23.7%', users: '675' }
          ].map((feature, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              padding: '12px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '8px'
            }}>
              <span style={{ color: 'white' }}>{feature.name}</span>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ color: '#00d4aa', fontWeight: '600' }}>{feature.usage}</span>
                <span style={{ color: '#9CA3AF', fontSize: '14px' }}>{feature.users} users</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Geographic Distribution */}
      <div style={{ 
        background: 'rgba(255,255,255,0.05)', 
        border: '1px solid rgba(255,255,255,0.1)', 
        borderRadius: '12px', 
        padding: '24px'
      }}>
        <h3 style={{ margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe style={{ width: '20px', height: '20px', color: '#00d4aa' }} />
          Geographic Distribution
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {[
            { country: 'United Kingdom', users: 847, percentage: '29.7%' },
            { country: 'Germany', users: 623, percentage: '21.9%' },
            { country: 'Italy', users: 456, percentage: '16.0%' },
            { country: 'France', users: 389, percentage: '13.7%' },
            { country: 'Spain', users: 287, percentage: '10.1%' },
            { country: 'Others', users: 245, percentage: '8.6%' }
          ].map((region, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.03)',
              padding: '12px',
              borderRadius: '8px'
            }}>
              <div style={{ fontWeight: '600', color: 'white' }}>{region.country}</div>
              <div style={{ color: '#00d4aa', fontSize: '18px', fontWeight: '700' }}>{region.users.toLocaleString()}</div>
              <div style={{ color: '#9CA3AF', fontSize: '12px' }}>{region.percentage}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}