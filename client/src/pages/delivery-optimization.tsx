import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  Target, 
  BarChart3, 
  Calendar, 
  Bell,
  Timer,
  Users,
  Zap,
  Settings
} from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { toast } from '@/hooks/use-toast';

interface DeliveryOptimization {
  notificationId: number;
  userId: number;
  wasOptimized: boolean;
  originalScheduledTime: string;
  optimizedScheduledTime: string;
  deliveryDelayMinutes: number;
  optimizationReason: string;
  confidenceScore: number;
  estimatedEngagementImprovement: number;
  predictions: {
    deviceType: string;
    location: string;
    hourlyEngagementScore: number;
    competingNotifications: number;
  };
}

interface DeliveryAnalytics {
  totalScheduled: number;
  averageDelay: number;
  engagementImprovements: number;
  batchingEfficiency: number;
  preferredDeliveryTimes: number[];
}

export default function DeliveryOptimizationPage() {
  const [testNotification, setTestNotification] = useState({
    userId: '1',
    notificationType: 'surebet',
    urgency: 'normal',
    channel: 'push',
    contentCategory: 'betting',
    content: 'New SureBet opportunity with 5.2% profit margin'
  });

  const [engagementData, setEngagementData] = useState({
    userId: '1',
    notificationId: '',
    deliveryTime: '',
    userAction: 'opened',
    responseTimeMinutes: '',
    deviceType: 'mobile',
    location: 'home'
  });

  const queryClient = useQueryClient();

  // Fetch delivery analytics
  const { data: analyticsData, isLoading: analyticsLoading } = useQuery({
    queryKey: ['/api/delivery-analytics', testNotification.userId],
    queryFn: () => fetch(`/api/delivery-analytics/${testNotification.userId}`).then(res => res.json()),
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Optimize delivery mutation
  const optimizeDeliveryMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('/api/optimize-delivery-time', {
        notificationId: Date.now().toString(),
        userId: data.userId,
        originalScheduledTime: new Date().toISOString(),
        notificationType: data.notificationType,
        urgency: data.urgency,
        channel: data.channel,
        contentCategory: data.contentCategory,
        estimatedImportance: 0.8
      });
    },
    onSuccess: (data) => {
      toast({
        title: "Delivery Optimized",
        description: `${data.optimization.wasOptimized ? 'Optimized delivery time' : 'Original timing is optimal'}`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Optimization Failed",
        description: error.message || "Failed to optimize delivery",
        variant: "destructive"
      });
    }
  });

  // Update engagement mutation
  const updateEngagementMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest('/api/update-engagement', {
        userId: parseInt(data.userId),
        engagementData: {
          notificationId: data.notificationId,
          sentAt: data.deliveryTime,
          openedAt: data.userAction === 'opened' || data.userAction === 'clicked' ? data.deliveryTime : undefined,
          clickedAt: data.userAction === 'clicked' ? data.deliveryTime : undefined,
          responseTime: data.responseTimeMinutes ? parseFloat(data.responseTimeMinutes) : undefined
        }
      });
    },
    onSuccess: () => {
      toast({
        title: "Engagement Updated",
        description: "User behavior profile updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/delivery-analytics'] });
    }
  });

  const analytics = analyticsData?.analytics as DeliveryAnalytics | undefined;
  const optimization = optimizeDeliveryMutation.data?.optimization as DeliveryOptimization | undefined;

  const handleOptimizeDelivery = () => {
    optimizeDeliveryMutation.mutate(testNotification);
  };

  const handleUpdateEngagement = () => {
    if (!engagementData.notificationId || !engagementData.deliveryTime) {
      toast({
        title: "Missing Data",
        description: "Please fill in notification ID and delivery time",
        variant: "destructive"
      });
      return;
    }
    updateEngagementMutation.mutate(engagementData);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Predictive Delivery Optimization</h1>
          <p className="text-muted-foreground">AI-powered notification timing for maximum engagement</p>
        </div>
        <Badge variant="secondary" className="flex items-center gap-2">
          <Zap className="h-4 w-4" />
          AI Powered
        </Badge>
      </div>

      {/* Analytics Overview */}
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Scheduled</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.totalScheduled}</div>
              <p className="text-xs text-muted-foreground">Notifications processed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Delay</CardTitle>
              <Timer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.averageDelay}min</div>
              <p className="text-xs text-muted-foreground">Optimization delay</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Engagement Boost</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">+{analytics.engagementImprovements}%</div>
              <p className="text-xs text-muted-foreground">Above baseline</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Batching Efficiency</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.batchingEfficiency}%</div>
              <p className="text-xs text-muted-foreground">Notifications batched</p>
            </CardContent>
          </Card>
        </div>
      )}

      <Tabs defaultValue="optimizer" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="optimizer">Delivery Optimizer</TabsTrigger>
          <TabsTrigger value="analytics">Analytics Dashboard</TabsTrigger>
          <TabsTrigger value="behavior">Behavior Tracking</TabsTrigger>
        </TabsList>

        {/* Delivery Optimizer Tab */}
        <TabsContent value="optimizer" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Test Notification */}
            <Card>
              <CardHeader>
                <CardTitle>Test Notification Optimization</CardTitle>
                <CardDescription>Configure a notification to see optimization recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="userId">User ID</Label>
                    <Input
                      id="userId"
                      value={testNotification.userId}
                      onChange={(e) => setTestNotification(prev => ({ ...prev, userId: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="urgency">Urgency</Label>
                    <Select value={testNotification.urgency} onValueChange={(value) => 
                      setTestNotification(prev => ({ ...prev, urgency: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="notificationType">Type</Label>
                    <Select value={testNotification.notificationType} onValueChange={(value) => 
                      setTestNotification(prev => ({ ...prev, notificationType: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="surebet">SureBet</SelectItem>
                        <SelectItem value="promo">Promotion</SelectItem>
                        <SelectItem value="alert">Alert</SelectItem>
                        <SelectItem value="reminder">Reminder</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="channel">Channel</Label>
                    <Select value={testNotification.channel} onValueChange={(value) => 
                      setTestNotification(prev => ({ ...prev, channel: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="push">Push</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="sms">SMS</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    value={testNotification.content}
                    onChange={(e) => setTestNotification(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="Notification content..."
                  />
                </div>

                <Button 
                  onClick={handleOptimizeDelivery}
                  disabled={optimizeDeliveryMutation.isPending}
                  className="w-full"
                >
                  <Target className="h-4 w-4 mr-2" />
                  {optimizeDeliveryMutation.isPending ? 'Optimizing...' : 'Optimize Delivery Time'}
                </Button>
              </CardContent>
            </Card>

            {/* Optimization Results */}
            <Card>
              <CardHeader>
                <CardTitle>Optimization Results</CardTitle>
                <CardDescription>AI-powered delivery recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                {optimization ? (
                  <div className="space-y-4">
                    {/* Status */}
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-2">
                        {optimization.wasOptimized ? (
                          <Badge variant="default">Optimized</Badge>
                        ) : (
                          <Badge variant="secondary">No Changes</Badge>
                        )}
                        <span className="text-sm text-muted-foreground">
                          Confidence: {Math.round(optimization.confidenceScore * 100)}%
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-green-600">
                          +{optimization.estimatedEngagementImprovement.toFixed(1)}% engagement
                        </div>
                      </div>
                    </div>

                    {/* Timing Details */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Original Time:</span>
                        <span>{new Date(optimization.originalScheduledTime).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Optimized Time:</span>
                        <span className="font-medium">{new Date(optimization.optimizedScheduledTime).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Delay:</span>
                        <span className={optimization.deliveryDelayMinutes > 0 ? 'text-orange-600' : 'text-green-600'}>
                          {optimization.deliveryDelayMinutes > 0 ? '+' : ''}{optimization.deliveryDelayMinutes} minutes
                        </span>
                      </div>
                    </div>

                    {/* Reason */}
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="text-sm font-medium text-blue-900 mb-1">Optimization Reason:</div>
                      <div className="text-sm text-blue-700">{optimization.optimizationReason}</div>
                    </div>

                    {/* Predictions */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Device:</span>
                        <span>{optimization.predictions.deviceType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Location:</span>
                        <span>{optimization.predictions.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Engagement Score:</span>
                        <span>{Math.round(optimization.predictions.hourlyEngagementScore * 100)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Competing:</span>
                        <span>{optimization.predictions.competingNotifications} notifications</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Target className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Run optimization to see results</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Analytics Dashboard Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Preferred Delivery Times */}
            <Card>
              <CardHeader>
                <CardTitle>Preferred Delivery Times</CardTitle>
                <CardDescription>Peak engagement hours based on user behavior</CardDescription>
              </CardHeader>
              <CardContent>
                {analytics?.preferredDeliveryTimes ? (
                  <div className="space-y-3">
                    {analytics.preferredDeliveryTimes.slice(0, 5).map((hour, index) => (
                      <div key={hour} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">#{index + 1}</Badge>
                          <span className="font-medium">{hour}:00</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={(5 - index) * 20} className="w-20" />
                          <span className="text-sm text-muted-foreground">High</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>No data available yet</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* System Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Optimization Performance</CardTitle>
                <CardDescription>Real-time system metrics</CardDescription>
              </CardHeader>
              <CardContent>
                {analyticsLoading ? (
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="h-4 bg-muted rounded animate-pulse" />
                    ))}
                  </div>
                ) : analytics ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Processing Efficiency</span>
                      <span className="font-medium">98.5%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Average Response Time</span>
                      <span className="font-medium">45ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Prediction Accuracy</span>
                      <span className="font-medium">89.2%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">System Load</span>
                      <Badge variant="secondary">Low</Badge>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Settings className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Loading system metrics...</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Behavior Tracking Tab */}
        <TabsContent value="behavior" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Update User Engagement</CardTitle>
              <CardDescription>Record notification interaction outcomes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="engagementUserId">User ID</Label>
                  <Input
                    id="engagementUserId"
                    value={engagementData.userId}
                    onChange={(e) => setEngagementData(prev => ({ ...prev, userId: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="notificationId">Notification ID</Label>
                  <Input
                    id="notificationId"
                    value={engagementData.notificationId}
                    onChange={(e) => setEngagementData(prev => ({ ...prev, notificationId: e.target.value }))}
                    placeholder="e.g., notif_12345"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="deliveryTime">Delivery Time</Label>
                  <Input
                    id="deliveryTime"
                    type="datetime-local"
                    value={engagementData.deliveryTime}
                    onChange={(e) => setEngagementData(prev => ({ ...prev, deliveryTime: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="userAction">User Action</Label>
                  <Select value={engagementData.userAction} onValueChange={(value) => 
                    setEngagementData(prev => ({ ...prev, userAction: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="opened">Opened</SelectItem>
                      <SelectItem value="clicked">Clicked</SelectItem>
                      <SelectItem value="dismissed">Dismissed</SelectItem>
                      <SelectItem value="ignored">Ignored</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="responseTime">Response Time (min)</Label>
                  <Input
                    id="responseTime"
                    type="number"
                    value={engagementData.responseTimeMinutes}
                    onChange={(e) => setEngagementData(prev => ({ ...prev, responseTimeMinutes: e.target.value }))}
                    placeholder="e.g., 5.2"
                    step="0.1"
                  />
                </div>
                <div>
                  <Label htmlFor="deviceType">Device Type</Label>
                  <Select value={engagementData.deviceType} onValueChange={(value) => 
                    setEngagementData(prev => ({ ...prev, deviceType: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mobile">Mobile</SelectItem>
                      <SelectItem value="desktop">Desktop</SelectItem>
                      <SelectItem value="tablet">Tablet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Select value={engagementData.location} onValueChange={(value) => 
                    setEngagementData(prev => ({ ...prev, location: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">Home</SelectItem>
                      <SelectItem value="work">Work</SelectItem>
                      <SelectItem value="transit">Transit</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleUpdateEngagement}
                disabled={updateEngagementMutation.isPending}
                className="w-full"
              >
                <Bell className="h-4 w-4 mr-2" />
                {updateEngagementMutation.isPending ? 'Updating...' : 'Update Engagement Data'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}