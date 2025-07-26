import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Activity, 
  TrendingUp, 
  Settings, 
  BarChart3, 
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Globe
} from "lucide-react";

export default function AdminDashboard() {
  const { data: stats } = useQuery({
    queryKey: ['/api/admin/stats'],
    queryFn: () => ({
      totalUsers: 2847,
      activeUsers: 1423,
      totalBookmakers: 548,
      activeBookmakers: 423,
      totalOpportunities: 156,
      monthlyRevenue: 89500,
      systemHealth: 98.5,
      averageResponseTime: 120
    })
  });

  const { data: recentActivity } = useQuery({
    queryKey: ['/api/admin/recent-activity'],
    queryFn: () => ([
      { id: 1, action: 'New user registered', user: 'john_doe@example.com', time: '2 minutes ago' },
      { id: 2, action: 'Bookmaker updated', user: 'admin', time: '5 minutes ago' },
      { id: 3, action: 'High-profit opportunity alert', user: 'system', time: '8 minutes ago' },
      { id: 4, action: 'Payment processed', user: 'maria_trader', time: '12 minutes ago' },
      { id: 5, action: 'API rate limit adjusted', user: 'admin', time: '15 minutes ago' }
    ])
  });

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Page Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                <p className="text-gray-300 text-sm mt-1">
                  Comprehensive platform management and monitoring
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Total Users</p>
                  <p className="text-2xl font-bold text-white">{stats?.totalUsers}</p>
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <div className="mt-2">
                <span className="text-xs text-green-400">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Active Bookmakers</p>
                  <p className="text-2xl font-bold text-white">{stats?.activeBookmakers}</p>
                </div>
                <Globe className="w-8 h-8 text-green-400" />
              </div>
              <div className="mt-2">
                <span className="text-xs text-gray-400">of {stats?.totalBookmakers} total</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Live Opportunities</p>
                  <p className="text-2xl font-bold text-white">{stats?.totalOpportunities}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-400" />
              </div>
              <div className="mt-2">
                <span className="text-xs text-green-400">+8% profit margin</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-white">€{stats?.monthlyRevenue?.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-400" />
              </div>
              <div className="mt-2">
                <span className="text-xs text-green-400">+23% from last month</span>
              </div>
            </CardContent>
          </Card>
      </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/10 border-white/20 grid w-full grid-cols-5">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Overview</TabsTrigger>
            <TabsTrigger value="users" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Users</TabsTrigger>
            <TabsTrigger value="bookmakers" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Bookmakers</TabsTrigger>
            <TabsTrigger value="system" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">System</TabsTrigger>
            <TabsTrigger value="settings" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Settings</TabsTrigger>
          </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* System Health */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">System Health</CardTitle>
                <CardDescription className="text-gray-300">Platform performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-300">Overall Health</span>
                    <span className="text-sm font-medium text-white">{stats?.systemHealth}%</span>
                  </div>
                  <Progress value={stats?.systemHealth} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-300">API Response Time</span>
                    <span className="text-sm font-medium text-white">{stats?.averageResponseTime}ms</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                
                <div className="pt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-300">Database: Operational</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-300">Redis Cache: Operational</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-gray-300">External APIs: 2 slow responses</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
                <CardDescription className="text-gray-300">Latest platform events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity?.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <Activity className="w-4 h-4 mt-1 text-gray-400" />
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-white">{activity.action}</p>
                        <div className="flex items-center space-x-2 text-xs text-gray-400">
                          <span>{activity.user}</span>
                          <span>•</span>
                          <span>{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-white/10 border-white/20 text-white hover:bg-white/20">
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">User Management</CardTitle>
              <CardDescription className="text-gray-300">Manage platform users and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">{stats?.totalUsers}</div>
                  <div className="text-sm text-gray-300">Total Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{stats?.activeUsers}</div>
                  <div className="text-sm text-gray-300">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">145</div>
                  <div className="text-sm text-gray-300">New This Month</div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/80">View User List</Button>
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">Export Data</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bookmakers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Bookmaker Management</CardTitle>
              <CardDescription>Monitor and manage integrated bookmakers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats?.totalBookmakers}</div>
                  <div className="text-sm text-gray-600">Total Bookmakers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats?.activeBookmakers}</div>
                  <div className="text-sm text-gray-600">Active</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">15</div>
                  <div className="text-sm text-gray-600">Issues Detected</div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button>Manage Bookmakers</Button>
                <Button variant="outline">API Status</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Configuration</CardTitle>
              <CardDescription>Platform settings and maintenance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="h-16 flex-col">
                  <Settings className="w-6 h-6 mb-2" />
                  System Settings
                </Button>
                <Button variant="outline" className="h-16 flex-col">
                  <BarChart3 className="w-6 h-6 mb-2" />
                  Performance Monitor
                </Button>
                <Button variant="outline" className="h-16 flex-col">
                  <AlertTriangle className="w-6 h-6 mb-2" />
                  Error Logs
                </Button>
                <Button variant="outline" className="h-16 flex-col">
                  <Clock className="w-6 h-6 mb-2" />
                  Scheduled Tasks
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Platform Settings</CardTitle>
              <CardDescription>Configure global platform parameters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Globe className="w-4 h-4 mr-2" />
                        Geo-Compliance Settings
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        A/B Testing Configuration
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Risk Management Rules
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">System Status</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Maintenance Mode</span>
                        <Badge variant="secondary">Disabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Auto-Backup</span>
                        <Badge variant="default">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Rate Limiting</span>
                        <Badge variant="default">Active</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}