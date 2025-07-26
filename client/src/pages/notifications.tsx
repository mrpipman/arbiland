import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Bell, 
  Mail, 
  MessageSquare, 
  Smartphone, 
  Settings,
  Volume2,
  VolumeX,
  AlertTriangle,
  TrendingUp,
  Clock,
  Target
} from 'lucide-react';

interface NotificationSettings {
  email: {
    opportunities: boolean;
    priceAlerts: boolean;
    systemUpdates: boolean;
    weeklyReports: boolean;
    marketingEmails: boolean;
  };
  push: {
    highValueOpportunities: boolean;
    riskAlerts: boolean;
    systemMaintenance: boolean;
    accountActivity: boolean;
  };
  sms: {
    criticalAlerts: boolean;
    accountSecurity: boolean;
  };
  inApp: {
    newOpportunities: boolean;
    calculations: boolean;
    socialActivity: boolean;
  };
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'opportunity' | 'alert' | 'system' | 'social';
  priority: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  read: boolean;
  actionRequired?: boolean;
}

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState('notifications');

  // Fetch notification settings
  const { data: settings } = useQuery({
    queryKey: ['/api/notifications/settings'],
    queryFn: () => ({
      email: {
        opportunities: true,
        priceAlerts: true,
        systemUpdates: false,
        weeklyReports: true,
        marketingEmails: false
      },
      push: {
        highValueOpportunities: true,
        riskAlerts: true,
        systemMaintenance: false,
        accountActivity: true
      },
      sms: {
        criticalAlerts: true,
        accountSecurity: true
      },
      inApp: {
        newOpportunities: true,
        calculations: false,
        socialActivity: true
      }
    } as NotificationSettings)
  });

  // Fetch notifications
  const { data: notifications } = useQuery({
    queryKey: ['/api/notifications'],
    queryFn: () => ({
      notifications: [
        {
          id: '1',
          title: 'High-Value Opportunity Detected',
          message: 'Manchester City vs Arsenal: 4.2% profit margin found across 3 bookmakers',
          type: 'opportunity' as const,
          priority: 'high' as const,
          timestamp: '2025-01-26T10:30:00Z',
          read: false,
          actionRequired: true
        },
        {
          id: '2',
          title: 'Risk Alert: High Stake Recommended',
          message: 'Kelly Criterion suggests 15% bankroll allocation - higher than your usual 5%',
          type: 'alert' as const,
          priority: 'medium' as const,
          timestamp: '2025-01-26T09:45:00Z',
          read: false
        },
        {
          id: '3',
          title: 'Weekly Report Ready',
          message: 'Your trading performance summary for Jan 19-26 is now available',
          type: 'system' as const,
          priority: 'low' as const,
          timestamp: '2025-01-26T08:00:00Z',
          read: true
        },
        {
          id: '4',
          title: 'Community Reply',
          message: 'ArbiKing replied to your question about Kelly Criterion optimization',
          type: 'social' as const,
          priority: 'low' as const,
          timestamp: '2025-01-25T16:20:00Z',
          read: true
        },
        {
          id: '5',
          title: 'System Maintenance Scheduled',
          message: 'Planned maintenance window: Tonight 2-4 AM EST. Limited functionality expected.',
          type: 'system' as const,
          priority: 'medium' as const,
          timestamp: '2025-01-25T14:00:00Z',
          read: false
        }
      ] as Notification[]
    })
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return <TrendingUp className="w-4 h-4" />;
      case 'alert': return <AlertTriangle className="w-4 h-4" />;
      case 'system': return <Settings className="w-4 h-4" />;
      case 'social': return <MessageSquare className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const unreadCount = notifications?.notifications?.filter(n => !n.read).length || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-gray-600">
            Manage your alerts and notification preferences
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            {unreadCount} unread
          </Badge>
          <Button variant="outline">Mark All Read</Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-4">
          {/* Quick Actions */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <Bell className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Stay Updated</h3>
                    <p className="text-sm text-gray-600">Enable notifications to never miss profitable opportunities</p>
                  </div>
                </div>
                <Button>Configure Alerts</Button>
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <div className="space-y-4">
            {notifications?.notifications?.map(notification => (
              <Card key={notification.id} className={`${!notification.read ? 'border-l-4 border-l-primary-500' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${
                        notification.type === 'opportunity' ? 'bg-green-100' :
                        notification.type === 'alert' ? 'bg-yellow-100' :
                        notification.type === 'system' ? 'bg-blue-100' :
                        'bg-purple-100'
                      }`}>
                        {getTypeIcon(notification.type)}
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <h4 className={`font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-600'}`}>
                            {notification.title}
                          </h4>
                          <Badge className={getPriorityColor(notification.priority)}>
                            {notification.priority}
                          </Badge>
                          {!notification.read && (
                            <Badge className="bg-primary-100 text-primary-800">New</Badge>
                          )}
                        </div>
                        <p className={`text-sm ${!notification.read ? 'text-gray-700' : 'text-gray-500'}`}>
                          {notification.message}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(notification.timestamp).toLocaleString()}
                          </div>
                          <span className="capitalize">{notification.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {notification.actionRequired && (
                        <Button size="sm" variant="outline">
                          Take Action
                        </Button>
                      )}
                      <Button size="sm" variant="ghost">
                        {notification.read ? 'Mark Unread' : 'Mark Read'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          {/* Email Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Email Notifications
              </CardTitle>
              <CardDescription>
                Configure which notifications you want to receive via email
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Arbitrage Opportunities</Label>
                    <p className="text-xs text-gray-500">Get notified when new profitable opportunities are found</p>
                  </div>
                  <Switch checked={settings?.email.opportunities} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Price Alerts</Label>
                    <p className="text-xs text-gray-500">Receive alerts when odds reach your target thresholds</p>
                  </div>
                  <Switch checked={settings?.email.priceAlerts} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">System Updates</Label>
                    <p className="text-xs text-gray-500">Platform updates, maintenance, and feature releases</p>
                  </div>
                  <Switch checked={settings?.email.systemUpdates} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Weekly Reports</Label>
                    <p className="text-xs text-gray-500">Summary of your trading performance and statistics</p>
                  </div>
                  <Switch checked={settings?.email.weeklyReports} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Marketing Emails</Label>
                    <p className="text-xs text-gray-500">Product updates, tips, and promotional content</p>
                  </div>
                  <Switch checked={settings?.email.marketingEmails} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Push Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                Push Notifications
              </CardTitle>
              <CardDescription>
                Get instant notifications on your device
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">High-Value Opportunities</Label>
                    <p className="text-xs text-gray-500">Immediate alerts for opportunities above 3% profit</p>
                  </div>
                  <Switch checked={settings?.push.highValueOpportunities} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Risk Alerts</Label>
                    <p className="text-xs text-gray-500">Warnings about high-risk bets or unusual stake recommendations</p>
                  </div>
                  <Switch checked={settings?.push.riskAlerts} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">System Maintenance</Label>
                    <p className="text-xs text-gray-500">Scheduled maintenance and service interruptions</p>
                  </div>
                  <Switch checked={settings?.push.systemMaintenance} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Account Activity</Label>
                    <p className="text-xs text-gray-500">Login alerts and security-related notifications</p>
                  </div>
                  <Switch checked={settings?.push.accountActivity} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SMS Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                SMS Notifications
              </CardTitle>
              <CardDescription>
                Critical alerts sent to your phone number
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Phone Number</Label>
                  <Input 
                    type="tel" 
                    placeholder="+1 (555) 123-4567" 
                    className="mt-2"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Critical Alerts</Label>
                    <p className="text-xs text-gray-500">Urgent system issues and security alerts only</p>
                  </div>
                  <Switch checked={settings?.sms.criticalAlerts} />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Account Security</Label>
                    <p className="text-xs text-gray-500">Login from new devices and password changes</p>
                  </div>
                  <Switch checked={settings?.sms.accountSecurity} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button>Save Notification Settings</Button>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification History</CardTitle>
              <CardDescription>
                View all your past notifications and their status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 mb-6">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="opportunity">Opportunities</SelectItem>
                      <SelectItem value="alert">Alerts</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                      <SelectItem value="social">Social</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select defaultValue="30d">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Time period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7d">Last 7 days</SelectItem>
                      <SelectItem value="30d">Last 30 days</SelectItem>
                      <SelectItem value="90d">Last 90 days</SelectItem>
                      <SelectItem value="all">All time</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="outline">Export History</Button>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold">247</p>
                    <p className="text-sm text-gray-600">Total Notifications</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-green-600">156</p>
                    <p className="text-sm text-gray-600">Opportunities</p>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-yellow-600">34</p>
                    <p className="text-sm text-gray-600">Alerts</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-blue-600">57</p>
                    <p className="text-sm text-gray-600">System Updates</p>
                  </div>
                </div>

                {/* Notification List - Simplified for history */}
                <div className="space-y-3">
                  {notifications?.notifications?.map(notification => (
                    <div key={notification.id} className="flex items-center justify-between p-3 border rounded-lg text-sm">
                      <div className="flex items-center gap-3">
                        {getTypeIcon(notification.type)}
                        <span className="font-medium">{notification.title}</span>
                        <Badge variant="outline" className="text-xs">
                          {notification.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-gray-500">
                        <span>{new Date(notification.timestamp).toLocaleDateString()}</span>
                        <Badge className={notification.read ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-600'}>
                          {notification.read ? 'Read' : 'Unread'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}