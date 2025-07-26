import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Bell, Mail, Smartphone, MessageCircle, Send, TrendingUp, Users, Eye, MousePointer } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotificationAnalytics() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotificationStats();
  }, []);

  const fetchNotificationStats = async () => {
    try {
      const response = await fetch('/api/notification-stats');
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Failed to fetch notification stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading notification analytics...</div>;
  }

  if (!stats) {
    return <div className="p-6">Failed to load notification analytics</div>;
  }

  const channelColors = {
    email: '#3b82f6',
    push: '#10b981',
    sms: '#f59e0b',
    telegram: '#6366f1',
    whatsapp: '#22c55e'
  };

  const pieData = Object.entries(stats.channelStats).map(([channel, data]: [string, any]) => ({
    name: channel.charAt(0).toUpperCase() + channel.slice(1),
    value: data.sent,
    color: channelColors[channel as keyof typeof channelColors]
  }));

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Notification Analytics</h1>
            <p className="text-muted-foreground">Track engagement and performance across all notification channels</p>
          </div>
          <Button onClick={fetchNotificationStats}>
            <TrendingUp className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalSent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Past {stats.period}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Delivery Rate</CardTitle>
              <Send className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.deliveryRate}%</div>
              <Progress value={stats.deliveryRate} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Open Rate</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.openRate}%</div>
              <Progress value={stats.openRate} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Click Rate</CardTitle>
              <MousePointer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{stats.clickRate}%</div>
              <Progress value={stats.clickRate} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="channels">By Channel</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Daily Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Daily Activity</CardTitle>
                  <CardDescription>Notification volume over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={stats.dailyStats}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="sent" fill="#3b82f6" name="Sent" />
                      <Bar dataKey="opened" fill="#10b981" name="Opened" />
                      <Bar dataKey="clicked" fill="#f59e0b" name="Clicked" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Channel Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Channel Distribution</CardTitle>
                  <CardDescription>Notifications sent by channel</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Performance Insights */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Insights</CardTitle>
                <CardDescription>Key findings and recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {stats.insights.map((insight: any, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{insight.type.replace('_', ' ')}</Badge>
                        <span className="font-semibold text-primary">{insight.value}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="channels" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {Object.entries(stats.channelStats).map(([channel, data]: [string, any]) => (
                <Card key={channel}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 capitalize">
                      {channel === 'email' && <Mail className="h-5 w-5" />}
                      {channel === 'push' && <Smartphone className="h-5 w-5" />}
                      {channel === 'sms' && <MessageCircle className="h-5 w-5" />}
                      {channel === 'telegram' && <Send className="h-5 w-5" />}
                      {channel}
                      <Badge style={{ backgroundColor: channelColors[channel as keyof typeof channelColors] }}>
                        Active
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Sent</div>
                        <div className="text-lg font-semibold">{data.sent}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Opened</div>
                        <div className="text-lg font-semibold">{data.opened}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Clicked</div>
                        <div className="text-lg font-semibold">{data.clicked}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Converted</div>
                        <div className="text-lg font-semibold">{data.converted}</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Open Rate</span>
                        <span>{((data.opened / data.sent) * 100).toFixed(1)}%</span>
                      </div>
                      <Progress value={(data.opened / data.sent) * 100} />
                      
                      <div className="flex justify-between text-sm">
                        <span>Click Rate</span>
                        <span>{((data.clicked / data.sent) * 100).toFixed(1)}%</span>
                      </div>
                      <Progress value={(data.clicked / data.sent) * 100} />
                      
                      <div className="flex justify-between text-sm">
                        <span>Conversion Rate</span>
                        <span>{((data.converted / data.sent) * 100).toFixed(1)}%</span>
                      </div>
                      <Progress value={(data.converted / data.sent) * 100} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Engagement Trends</CardTitle>
                <CardDescription>Track engagement metrics over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={stats.dailyStats}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="sent" stroke="#3b82f6" name="Sent" strokeWidth={2} />
                    <Line type="monotone" dataKey="opened" stroke="#10b981" name="Opened" strokeWidth={2} />
                    <Line type="monotone" dataKey="clicked" stroke="#f59e0b" name="Clicked" strokeWidth={2} />
                    <Line type="monotone" dataKey="converted" stroke="#ef4444" name="Converted" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Channel Performance</CardTitle>
                  <CardDescription>Compare conversion rates across channels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(stats.channelStats).map(([channel, data]: [string, any]) => {
                      const conversionRate = ((data.converted / data.sent) * 100).toFixed(1);
                      return (
                        <div key={channel} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: channelColors[channel as keyof typeof channelColors] }}
                            />
                            <span className="capitalize font-medium">{channel}</span>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">{conversionRate}%</div>
                            <div className="text-xs text-muted-foreground">{data.converted}/{data.sent}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Optimization Recommendations</CardTitle>
                  <CardDescription>Actionable insights to improve performance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">📧 Email Optimization</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Your email open rate is above average. Consider A/B testing subject lines for even better performance.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">📱 Push Notifications</h4>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Push notifications have the highest engagement. Consider increasing frequency for urgent SureBets.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <h4 className="font-medium text-orange-900 dark:text-orange-100 mb-2">📱 SMS Improvement</h4>
                    <p className="text-sm text-orange-700 dark:text-orange-300">
                      SMS has lower engagement. Try shorter messages with clearer call-to-action buttons.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}