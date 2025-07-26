import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Bell, 
  Settings, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Mail,
  Smartphone,
  Filter,
} from 'lucide-react';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'opportunity' | 'alert' | 'system' | 'achievement' | 'payment';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  read: boolean;
  createdAt: string;
  actionUrl?: string;
  metadata?: {
    profit?: number;
    bookmaker?: string;
    sport?: string;
    value?: string;
  };
}

interface NotificationSettings {
  emailEnabled: boolean;
  pushEnabled: boolean;
  smsEnabled: boolean;
  opportunities: {
    minProfit: number;
    enabled: boolean;
    instantAlert: boolean;
  };
  alerts: {
    accountLimits: boolean;
    systemMaintenance: boolean;
    securityAlerts: boolean;
  };
  achievements: {
    enabled: boolean;
    milestones: boolean;
  };
  marketing: {
    newsletters: boolean;
    promotions: boolean;
    updates: boolean;
  };
}

export default function NotificationsCenterPage() {
  const { toast } = useToast();
  const [selectedType, setSelectedType] = useState<string>('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const { data: notifications, isLoading } = useQuery({
    queryKey: ['/api/notifications'],
    queryFn: () => ([
      {
        id: '1',
        title: 'High Profit Opportunity Alert',
        message: 'Found arbitrage opportunity with 4.2% profit on Manchester United vs Chelsea match',
        type: 'opportunity',
        priority: 'high',
        read: false,
        createdAt: '2025-01-26T07:30:00Z',
        actionUrl: '/scanner',
        metadata: {
          profit: 4.2,
          bookmaker: 'Bet365 vs Pinnacle',
          sport: 'Football'
        }
      },
      {
        id: '2',
        title: 'Account Limit Warning',
        message: 'Your daily betting limit is 85% reached. Consider adjusting your strategy.',
        type: 'alert',
        priority: 'medium',
        read: false,
        createdAt: '2025-01-26T06:45:00Z',
        actionUrl: '/settings',
        metadata: {
          value: '85%'
        }
      },
      {
        id: '3',
        title: 'Achievement Unlocked!',
        message: 'Congratulations! You\'ve completed 50 successful arbitrage bets.',
        type: 'achievement',
        priority: 'low',
        read: true,
        createdAt: '2025-01-25T18:20:00Z',
        actionUrl: '/achievements',
        metadata: {
          value: '50 successful bets'
        }
      },
      {
        id: '4',
        title: 'System Maintenance Scheduled',
        message: 'Platform maintenance scheduled for tonight 2:00-4:00 AM UTC. Services may be limited.',
        type: 'system',
        priority: 'medium',
        read: true,
        createdAt: '2025-01-25T14:00:00Z'
      },
      {
        id: '5',
        title: 'Payment Processed',
        message: 'Your subscription payment of €299 has been processed successfully.',
        type: 'payment',
        priority: 'low',
        read: true,
        createdAt: '2025-01-25T09:15:00Z',
        actionUrl: '/plans',
        metadata: {
          value: '€299'
        }
      }
    ] as Notification[])
  });

  const { data: settings } = useQuery({
    queryKey: ['/api/notifications/settings'],
    queryFn: () => ({
      emailEnabled: true,
      pushEnabled: true,
      smsEnabled: false,
      opportunities: {
        minProfit: 2.5,
        enabled: true,
        instantAlert: true
      },
      alerts: {
        accountLimits: true,
        systemMaintenance: true,
        securityAlerts: true
      },
      achievements: {
        enabled: true,
        milestones: true
      },
      marketing: {
        newsletters: true,
        promotions: false,
        updates: true
      }
    } as NotificationSettings)
  });

  const markAsReadMutation = useMutation({
    mutationFn: (notificationId: string) => 
      apiRequest(`/api/notifications/${notificationId}/read`, 'POST'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/notifications'] });
      toast({ title: 'Notification marked as read' });
    }
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: () => apiRequest('/api/notifications/mark-all-read', 'POST'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/notifications'] });
      toast({ title: 'All notifications marked as read' });
    }
  });

  const updateSettingsMutation = useMutation({
    mutationFn: (newSettings: Partial<NotificationSettings>) =>
      apiRequest('/api/notifications/settings', 'PUT', newSettings),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/notifications/settings'] });
      toast({ title: 'Settings updated successfully' });
    }
  });

  const filteredNotifications = notifications?.filter(notification => {
    if (selectedType !== 'all' && notification.type !== selectedType) return false;
    if (showUnreadOnly && notification.read) return false;
    return true;
  }) || [];

  const unreadCount = notifications?.filter(n => !n.read).length || 0;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'alert': return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'system': return <Settings className="w-4 h-4 text-blue-500" />;
      case 'achievement': return <CheckCircle className="w-4 h-4 text-purple-500" />;
      case 'payment': return <Clock className="w-4 h-4 text-indigo-500" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <Bell className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Notifications Center</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Manage your alerts, opportunities, and system notifications in one centralized hub.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="text-sm bg-white/10 text-white border-white/20">
                {unreadCount} unread
              </Badge>
              <Button 
                variant="outline" 
                onClick={() => markAllAsReadMutation.mutate()}
                disabled={markAllAsReadMutation.isPending || unreadCount === 0}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Mark All Read
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-white/10 border-white/20">
            <TabsTrigger value="notifications" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Notifications</TabsTrigger>
            <TabsTrigger value="settings" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="space-y-6">
            {/* Filters */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    <span className="text-sm font-medium">Filter:</span>
                  </div>
                  <div className="flex gap-2">
                    {['all', 'opportunity', 'alert', 'system', 'achievement', 'payment'].map((type) => (
                      <Button
                        key={type}
                        variant={selectedType === type ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedType(type)}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id="unread-only"
                    checked={showUnreadOnly}
                    onCheckedChange={setShowUnreadOnly}
                  />
                  <Label htmlFor="unread-only" className="text-sm">
                    Unread only
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <ScrollArea className="h-[600px]">
            <div className="space-y-3">
              {filteredNotifications.map((notification) => (
                <Card 
                  key={notification.id} 
                  className={`cursor-pointer transition-colors hover:bg-gray-50 ${
                    !notification.read ? 'border-l-4 border-l-blue-500 bg-blue-50/30' : ''
                  }`}
                  onClick={() => !notification.read && markAsReadMutation.mutate(notification.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="flex-shrink-0 mt-1">
                          {getTypeIcon(notification.type)}
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className={`font-medium ${!notification.read ? 'font-semibold' : ''}`}>
                              {notification.title}
                            </h4>
                            <Badge className={getPriorityColor(notification.priority)}>
                              {notification.priority}
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-sm">
                            {notification.message}
                          </p>
                          {notification.metadata && (
                            <div className="flex flex-wrap gap-2">
                              {notification.metadata.profit && (
                                <Badge variant="outline" className="text-xs text-green-600">
                                  +{notification.metadata.profit}% profit
                                </Badge>
                              )}
                              {notification.metadata.bookmaker && (
                                <Badge variant="outline" className="text-xs">
                                  {notification.metadata.bookmaker}
                                </Badge>
                              )}
                              {notification.metadata.sport && (
                                <Badge variant="outline" className="text-xs">
                                  {notification.metadata.sport}
                                </Badge>
                              )}
                              {notification.metadata.value && (
                                <Badge variant="outline" className="text-xs">
                                  {notification.metadata.value}
                                </Badge>
                              )}
                            </div>
                          )}
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">
                              {new Date(notification.createdAt).toLocaleString()}
                            </span>
                            {notification.actionUrl && (
                              <Button variant="ghost" size="sm" className="text-xs">
                                View Details
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {filteredNotifications.length === 0 && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-600 mb-2">No notifications found</h3>
                    <p className="text-gray-500">
                      {showUnreadOnly ? 'No unread notifications' : 'Your notification center is empty'}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Communication Channels */}
            <Card>
              <CardHeader>
                <CardTitle>Communication Channels</CardTitle>
                <CardDescription>
                  Choose how you want to receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4" />
                    <Label>Email Notifications</Label>
                  </div>
                  <Switch
                    checked={settings?.emailEnabled}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ emailEnabled: checked })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="w-4 h-4" />
                    <Label>Push Notifications</Label>
                  </div>
                  <Switch
                    checked={settings?.pushEnabled}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ pushEnabled: checked })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-4 h-4" />
                    <Label>SMS Alerts</Label>
                  </div>
                  <Switch
                    checked={settings?.smsEnabled}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ smsEnabled: checked })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Opportunity Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>Opportunity Alerts</CardTitle>
                <CardDescription>
                  Configure when to be notified about arbitrage opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Enable Opportunity Alerts</Label>
                  <Switch
                    checked={settings?.opportunities.enabled}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ 
                        opportunities: { 
                          minProfit: settings?.opportunities?.minProfit || 2.5,
                          enabled: checked,
                          instantAlert: settings?.opportunities?.instantAlert || false
                        }
                      })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>Instant High-Profit Alerts</Label>
                  <Switch
                    checked={settings?.opportunities.instantAlert}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ 
                        opportunities: { 
                          minProfit: settings?.opportunities?.minProfit || 2.5,
                          enabled: settings?.opportunities?.enabled || false,
                          instantAlert: checked
                        }
                      })
                    }
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Minimum Profit Threshold: {settings?.opportunities.minProfit}%</Label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.5"
                    value={settings?.opportunities.minProfit || 2.5}
                    className="w-full"
                    onChange={(e) =>
                      updateSettingsMutation.mutate({
                        opportunities: { 
                          minProfit: parseFloat(e.target.value),
                          enabled: settings?.opportunities?.enabled || false,
                          instantAlert: settings?.opportunities?.instantAlert || false
                        }
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* System Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>System & Security Alerts</CardTitle>
                <CardDescription>
                  Important system and account notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Account Limit Warnings</Label>
                  <Switch
                    checked={settings?.alerts.accountLimits}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ 
                        alerts: { 
                          accountLimits: checked,
                          systemMaintenance: settings?.alerts?.systemMaintenance || false,
                          securityAlerts: settings?.alerts?.securityAlerts || false
                        }
                      })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>System Maintenance Notices</Label>
                  <Switch
                    checked={settings?.alerts.systemMaintenance}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ 
                        alerts: { 
                          accountLimits: settings?.alerts?.accountLimits || false,
                          systemMaintenance: checked,
                          securityAlerts: settings?.alerts?.securityAlerts || false
                        }
                      })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>Security Alerts</Label>
                  <Switch
                    checked={settings?.alerts.securityAlerts}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ 
                        alerts: { 
                          accountLimits: settings?.alerts?.accountLimits || false,
                          systemMaintenance: settings?.alerts?.systemMaintenance || false,
                          securityAlerts: checked
                        }
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Achievements & Marketing */}
            <Card>
              <CardHeader>
                <CardTitle>Achievements & Updates</CardTitle>
                <CardDescription>
                  Gamification and marketing communications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Achievement Notifications</Label>
                  <Switch
                    checked={settings?.achievements.enabled}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ 
                        achievements: { 
                          enabled: checked,
                          milestones: settings?.achievements?.milestones || false
                        }
                      })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>Newsletter & Updates</Label>
                  <Switch
                    checked={settings?.marketing.newsletters}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ 
                        marketing: { 
                          newsletters: checked,
                          promotions: settings?.marketing?.promotions || false,
                          updates: settings?.marketing?.updates || false
                        }
                      })
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>Promotional Offers</Label>
                  <Switch
                    checked={settings?.marketing.promotions}
                    onCheckedChange={(checked) => 
                      updateSettingsMutation.mutate({ 
                        marketing: { 
                          newsletters: settings?.marketing?.newsletters || false,
                          promotions: checked,
                          updates: settings?.marketing?.updates || false
                        }
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}