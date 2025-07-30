import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Shield,
  Database,
  Server,
  BarChart3,
  Settings
} from 'lucide-react';
import { GlobalSidebar } from '@/components/GlobalSidebar';

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  // Fetch admin statistics
  const { data: adminStats } = useQuery({
    queryKey: ['/api/admin/stats', timeRange],
    queryFn: () => ({
      users: {
        total: 2847,
        active: 1923,
        newThisWeek: 156,
        premiumSubscribers: 634
      },
      revenue: {
        total: 89450,
        thisMonth: 23890,
        recurringRevenue: 18560,
        avgRevenuePerUser: 31.45
      },
      system: {
        uptime: '99.9%',
        responseTime: '124ms',
        dataProcessed: '2.3TB',
        apiCalls: '1.2M',
        errorRate: '0.02%'
      },
      opportunities: {
        detected: 15678,
        validated: 14923,
        profitable: 12456,
        avgProfitMargin: 3.2
      }
    })
  });

  // Fetch recent activities
  const { data: recentActivities } = useQuery({
    queryKey: ['/api/admin/activities'],
    queryFn: () => ({
      activities: [
        {
          id: '1',
          type: 'user_signup',
          message: 'New user registration: pro_trader_2025',
          timestamp: '2025-01-26T10:30:00Z',
          severity: 'info'
        },
        {
          id: '2',
          type: 'payment_success',
          message: 'Payment processed: €99 Enterprise subscription',
          timestamp: '2025-01-26T10:15:00Z',
          severity: 'success'
        },
        {
          id: '3',
          type: 'system_alert',
          message: 'High API usage detected on Pinnacle endpoint',
          timestamp: '2025-01-26T09:45:00Z',
          severity: 'warning'
        },
        {
          id: '4',
          type: 'feature_usage',
          message: '1000+ Kelly Criterion calculations in last hour',
          timestamp: '2025-01-26T09:30:00Z',
          severity: 'info'
        },
        {
          id: '5',
          type: 'error',
          message: 'Failed to connect to Bet365 API - investigating',
          timestamp: '2025-01-26T09:00:00Z',
          severity: 'error'
        }
      ]
    })
  });

  // Fetch system health
  const { data: systemHealth } = useQuery({
    queryKey: ['/api/admin/health'],
    queryFn: () => ({
      services: [
        { name: 'Web Server', status: 'healthy', uptime: '99.9%', lastCheck: '2025-01-26T10:30:00Z' },
        { name: 'Database', status: 'healthy', uptime: '99.8%', lastCheck: '2025-01-26T10:29:00Z' },
        { name: 'Redis Cache', status: 'healthy', uptime: '100%', lastCheck: '2025-01-26T10:29:00Z' },
        { name: 'Odds API Gateway', status: 'degraded', uptime: '97.2%', lastCheck: '2025-01-26T10:28:00Z' },
        { name: 'Email Service', status: 'healthy', uptime: '99.5%', lastCheck: '2025-01-26T10:29:00Z' },
        { name: 'Background Jobs', status: 'healthy', uptime: '99.7%', lastCheck: '2025-01-26T10:30:00Z' }
      ]
    })
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error': return 'text-red-600 bg-red-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'success': return 'text-green-600 bg-green-50';
      default: return 'text-blue-600 bg-blue-50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-100 text-green-800';
      case 'degraded': return 'bg-yellow-100 text-yellow-800';
      case 'down': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'degraded': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'down': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] flex">
      <GlobalSidebar />
      <div className="flex-1 ml-64 p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <BarChart3 className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Admin Dashboard</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Monitor system health, users, and business metrics with comprehensive admin controls.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-white/10 border border-white/20 text-white rounded-md px-3 py-2"
            >
              <option value="1d" className="bg-[#0B193D] text-white">Last 24 hours</option>
              <option value="7d" className="bg-[#0B193D] text-white">Last 7 days</option>
              <option value="30d" className="bg-[#0B193D] text-white">Last 30 days</option>
              <option value="90d" className="bg-[#0B193D] text-white">Last 90 days</option>
            </select>
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Total Users</p>
                  <p className="text-2xl font-bold text-white">{adminStats?.users.total.toLocaleString()}</p>
                  <p className="text-xs text-[#00d4aa]">+{adminStats?.users.newThisWeek} this week</p>
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-white">€{adminStats?.revenue.thisMonth.toLocaleString()}</p>
                  <p className="text-xs text-[#00d4aa]">+12% vs last month</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">System Uptime</p>
                  <p className="text-2xl font-bold text-white">{adminStats?.system.uptime}</p>
                  <p className="text-xs text-[#00d4aa]">Last 30 days</p>
                </div>
                <Server className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Active Users</p>
                  <p className="text-2xl font-bold text-white">{adminStats?.users.active.toLocaleString()}</p>
                  <p className="text-xs text-gray-300">Currently online</p>
                </div>
                <Activity className="w-8 h-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>
        </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="system">System Health</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Latest system events and user actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities?.activities.map(activity => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg border">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.severity === 'error' ? 'bg-red-500' :
                        activity.severity === 'warning' ? 'bg-yellow-500' :
                        activity.severity === 'success' ? 'bg-green-500' :
                        'bg-blue-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.message}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(activity.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <Badge className={getSeverityColor(activity.severity)}>
                        {activity.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>System performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Response Time</p>
                      <p className="text-xl font-bold text-green-600">{adminStats?.system.responseTime}</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Error Rate</p>
                      <p className="text-xl font-bold text-green-600">{adminStats?.system.errorRate}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">API Calls</p>
                      <p className="text-xl font-bold text-blue-600">{adminStats?.system.apiCalls}</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Data Processed</p>
                      <p className="text-xl font-bold text-purple-600">{adminStats?.system.dataProcessed}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* User Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>User Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Users</span>
                  <span className="font-bold">{adminStats?.users.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Active Users</span>
                  <span className="font-bold">{adminStats?.users.active.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Premium Subscribers</span>
                  <span className="font-bold">{adminStats?.users.premiumSubscribers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">New This Week</span>
                  <span className="font-bold text-green-600">+{adminStats?.users.newThisWeek}</span>
                </div>
              </CardContent>
            </Card>

            {/* Revenue Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Revenue Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Revenue</span>
                  <span className="font-bold">€{adminStats?.revenue.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">This Month</span>
                  <span className="font-bold">€{adminStats?.revenue.thisMonth.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Recurring Revenue</span>
                  <span className="font-bold">€{adminStats?.revenue.recurringRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Revenue/User</span>
                  <span className="font-bold">€{adminStats?.revenue.avgRevenuePerUser}</span>
                </div>
              </CardContent>
            </Card>

            {/* Opportunity Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Opportunity Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Detected</span>
                  <span className="font-bold">{adminStats?.opportunities.detected.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Validated</span>
                  <span className="font-bold">{adminStats?.opportunities.validated.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Profitable</span>
                  <span className="font-bold">{adminStats?.opportunities.profitable.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Profit Margin</span>
                  <span className="font-bold text-green-600">{adminStats?.opportunities.avgProfitMargin}%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Health Status</CardTitle>
              <CardDescription>Monitor all system components and services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemHealth?.services.map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(service.status)}
                      <div>
                        <h4 className="font-medium">{service.name}</h4>
                        <p className="text-sm text-gray-500">
                          Last checked: {new Date(service.lastCheck).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(service.status)}>
                        {service.status}
                      </Badge>
                      <p className="text-sm text-gray-500 mt-1">
                        Uptime: {service.uptime}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Features</CardTitle>
                <CardDescription>Most used platform features</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Arbitrage Calculator', usage: 89, users: 2451 },
                    { name: 'Kelly Criterion', usage: 76, users: 1923 },
                    { name: 'Live Odds', usage: 68, users: 1654 },
                    { name: 'Dutch Matcher', usage: 54, users: 1234 },
                    { name: 'Analytics', usage: 42, users: 987 }
                  ].map((feature, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{feature.name}</span>
                        <span className="text-gray-500">{feature.users} users</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${feature.usage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Geographic Distribution</CardTitle>
                <CardDescription>Users by region</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { region: 'Europe', users: 1423, percentage: 50 },
                    { region: 'North America', users: 854, percentage: 30 },
                    { region: 'Asia Pacific', users: 427, percentage: 15 },
                    { region: 'Other', users: 143, percentage: 5 }
                  ].map((region, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${
                          index === 0 ? 'bg-blue-500' :
                          index === 1 ? 'bg-green-500' :
                          index === 2 ? 'bg-yellow-500' :
                          'bg-gray-500'
                        }`} />
                        <span className="font-medium">{region.region}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{region.users}</p>
                        <p className="text-sm text-gray-500">{region.percentage}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      </div>
      </div>
    </div>
  );
}