import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { 
  Zap, 
  TrendingUp, 
  Users, 
  BarChart3, 
  Settings, 
  Play, 
  Pause, 
  Target,
  FlaskConical,
  LineChart,
  Percent
} from 'lucide-react';

interface ABTest {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'running' | 'paused' | 'completed';
  variants: Variant[];
  trafficAllocation: number;
  startDate: string;
  endDate?: string;
  metrics: TestMetrics;
  hypothesis: string;
  successMetric: string;
  confidenceLevel: number;
  duration: number;
}

interface Variant {
  id: string;
  name: string;
  description: string;
  traffic: number;
  conversions: number;
  impressions: number;
  conversionRate: number;
  isControl: boolean;
}

interface TestMetrics {
  totalUsers: number;
  conversionRate: number;
  improvement: number;
  pValue: number;
  confidence: number;
  significance: 'significant' | 'not_significant' | 'inconclusive';
}

export default function ABTestingPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [newTestData, setNewTestData] = useState({
    name: '',
    description: '',
    hypothesis: '',
    successMetric: 'conversion_rate',
    duration: 14,
    trafficAllocation: 100,
    variants: [
      { name: 'Control', description: 'Original version', traffic: 50, isControl: true },
      { name: 'Variant A', description: 'Test version', traffic: 50, isControl: false }
    ]
  });

  // Fetch A/B tests
  const { data: abTests } = useQuery({
    queryKey: ['/api/ab-tests'],
    queryFn: () => apiRequest('GET', '/api/ab-tests'),
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  // Fetch feature flags
  const { data: featureFlags } = useQuery({
    queryKey: ['/api/feature-flags'],
    queryFn: () => apiRequest('GET', '/api/feature-flags'),
    refetchInterval: 10000
  });

  // Mock A/B tests data since backend is not implemented yet
  const mockABTests: ABTest[] = [
    {
      id: 'test_1',
      name: 'New Dashboard Layout',
      description: 'Testing redesigned dashboard with improved navigation and card layouts',
      status: 'running',
      variants: [
        {
          id: 'control',
          name: 'Control',
          description: 'Original dashboard layout',
          traffic: 50,
          conversions: 234,
          impressions: 2340,
          conversionRate: 10.0,
          isControl: true
        },
        {
          id: 'variant_a',
          name: 'New Layout',
          description: 'Redesigned dashboard with card layout',
          traffic: 50,
          conversions: 287,
          impressions: 2298,
          conversionRate: 12.5,
          isControl: false
        }
      ],
      trafficAllocation: 100,
      startDate: '2025-01-15T09:00:00Z',
      metrics: {
        totalUsers: 4638,
        conversionRate: 11.25,
        improvement: 25.0,
        pValue: 0.032,
        confidence: 96.8,
        significance: 'significant'
      },
      hypothesis: 'The new card-based layout will improve user engagement and task completion rates',
      successMetric: 'conversion_rate',
      confidenceLevel: 95,
      duration: 14
    },
    {
      id: 'test_2',
      name: 'Enhanced Push Notifications',
      description: 'Testing new notification design with rich content and action buttons',
      status: 'running',
      variants: [
        {
          id: 'control',
          name: 'Control',
          description: 'Standard notification format',
          traffic: 40,
          conversions: 156,
          impressions: 1560,
          conversionRate: 10.0,
          isControl: true
        },
        {
          id: 'variant_a',
          name: 'Rich Notifications',
          description: 'Enhanced with images and action buttons',
          traffic: 60,
          conversions: 251,
          impressions: 2340,
          conversionRate: 10.7,
          isControl: false
        }
      ],
      trafficAllocation: 80,
      startDate: '2025-01-18T14:00:00Z',
      metrics: {
        totalUsers: 3900,
        conversionRate: 10.4,
        improvement: 7.0,
        pValue: 0.126,
        confidence: 87.4,
        significance: 'inconclusive'
      },
      hypothesis: 'Rich notifications with visual elements will increase click-through rates',
      successMetric: 'click_through_rate',
      confidenceLevel: 95,
      duration: 21
    },
    {
      id: 'test_3',
      name: 'Mobile Betting Flow',
      description: 'Streamlined mobile betting process with fewer steps',
      status: 'completed',
      variants: [
        {
          id: 'control',
          name: 'Control',
          description: '4-step betting process',
          traffic: 50,
          conversions: 412,
          impressions: 2060,
          conversionRate: 20.0,
          isControl: true
        },
        {
          id: 'variant_a',
          name: 'Streamlined',
          description: '2-step betting process',
          traffic: 50,
          conversions: 567,
          impressions: 2835,
          conversionRate: 20.0,
          isControl: false
        }
      ],
      trafficAllocation: 100,
      startDate: '2025-01-08T10:00:00Z',
      endDate: '2025-01-22T10:00:00Z',
      metrics: {
        totalUsers: 4895,
        conversionRate: 20.0,
        improvement: 0.0,
        pValue: 0.891,
        confidence: 10.9,
        significance: 'not_significant'
      },
      hypothesis: 'Fewer steps in the betting flow will reduce abandonment and increase conversions',
      successMetric: 'completion_rate',
      confidenceLevel: 95,
      duration: 14
    }
  ];

  const getStatusColor = (status: ABTest['status']) => {
    switch (status) {
      case 'running': return 'bg-green-500';
      case 'paused': return 'bg-yellow-500';
      case 'completed': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getSignificanceColor = (significance: TestMetrics['significance']) => {
    switch (significance) {
      case 'significant': return 'text-green-600';
      case 'not_significant': return 'text-red-600';
      default: return 'text-yellow-600';
    }
  };

  const calculateDaysRunning = (startDate: string, endDate?: string) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };

  const trackEvent = useMutation({
    mutationFn: (data: { flagName: string; variant: string; event: string; userId: number }) =>
      apiRequest('POST', '/api/ab-test/track', data),
    onSuccess: () => {
      toast({
        title: "Event Tracked",
        description: "A/B test event has been successfully tracked.",
      });
    }
  });

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <FlaskConical className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">A/B Testing & Feature Flags</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Optimize user experience through controlled experiments and feature rollouts.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/10 border-white/20">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Overview</TabsTrigger>
            <TabsTrigger value="tests" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Active Tests</TabsTrigger>
            <TabsTrigger value="flags" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Feature Flags</TabsTrigger>
            <TabsTrigger value="create" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Create Test</TabsTrigger>
          </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Active Tests</CardTitle>
                <FlaskConical className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">
                  {mockABTests.filter(t => t.status === 'running').length}
                </div>
                <p className="text-xs text-gray-300">
                  +2 from last month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Total Users</CardTitle>
                <Users className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">13,433</div>
                <p className="text-xs text-gray-300">
                  Across all experiments
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Avg Improvement</CardTitle>
                <TrendingUp className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">+16.0%</div>
                <p className="text-xs text-gray-300">
                  Significant tests only
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Win Rate</CardTitle>
                <Target className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">33%</div>
                <p className="text-xs text-gray-300">
                  Tests with significant results
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Tests */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Recent Test Results</CardTitle>
              <CardDescription className="text-gray-300">
                Latest experiments and their performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockABTests.slice(0, 3).map((test) => (
                  <div key={test.id} className="flex items-center justify-between border-b pb-4 last:border-b-0">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{test.name}</h3>
                        <Badge variant="outline" className={getStatusColor(test.status)}>
                          {test.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {calculateDaysRunning(test.startDate, test.endDate)} days • 
                        {test.metrics.totalUsers.toLocaleString()} users
                      </p>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${getSignificanceColor(test.metrics.significance)}`}>
                        {test.metrics.improvement > 0 ? '+' : ''}{test.metrics.improvement.toFixed(1)}%
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {test.metrics.confidence.toFixed(1)}% confidence
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tests" className="space-y-6">
          <div className="space-y-4">
            {mockABTests.map((test) => (
              <Card key={test.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {test.name}
                        <Badge variant="outline" className={getStatusColor(test.status)}>
                          {test.status}
                        </Badge>
                      </CardTitle>
                      <CardDescription>{test.description}</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      {test.status === 'running' && (
                        <Button variant="outline" size="sm">
                          <Pause className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2">
                    {/* Test Metrics */}
                    <div className="space-y-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <BarChart3 className="h-4 w-4" />
                        Performance Metrics
                      </h4>
                      <div className="grid gap-3 grid-cols-2">
                        <div>
                          <p className="text-sm font-medium">Improvement</p>
                          <p className={`text-lg font-bold ${getSignificanceColor(test.metrics.significance)}`}>
                            {test.metrics.improvement > 0 ? '+' : ''}{test.metrics.improvement.toFixed(1)}%
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Confidence</p>
                          <p className="text-lg font-bold">{test.metrics.confidence.toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Users</p>
                          <p className="text-lg font-bold">{test.metrics.totalUsers.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Status</p>
                          <p className={`text-sm font-medium capitalize ${getSignificanceColor(test.metrics.significance)}`}>
                            {test.metrics.significance.replace('_', ' ')}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Variants Performance */}
                    <div className="space-y-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <LineChart className="h-4 w-4" />
                        Variant Performance
                      </h4>
                      <div className="space-y-3">
                        {test.variants.map((variant) => (
                          <div key={variant.id} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">
                                {variant.name} {variant.isControl && '(Control)'}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                {variant.conversionRate.toFixed(1)}%
                              </span>
                            </div>
                            <Progress 
                              value={variant.conversionRate} 
                              className="h-2"
                            />
                            <p className="text-xs text-muted-foreground">
                              {variant.conversions} / {variant.impressions} conversions • {variant.traffic}% traffic
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Test Duration Progress */}
                  <div className="mt-6 pt-4 border-t">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Test Duration</span>
                      <span className="text-sm text-muted-foreground">
                        {calculateDaysRunning(test.startDate, test.endDate)} / {test.duration} days
                      </span>
                    </div>
                    <Progress 
                      value={(calculateDaysRunning(test.startDate, test.endDate) / test.duration) * 100} 
                      className="h-2"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="flags" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Feature Flags</CardTitle>
              <CardDescription>
                Control feature rollouts and experiment configurations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {featureFlags && Object.entries(featureFlags).map(([flagName, isEnabled]) => (
                  <div key={flagName} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{flagName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</p>
                      <p className="text-sm text-muted-foreground">
                        Feature flag for {flagName.toLowerCase().replace(/([A-Z])/g, ' $1')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={isEnabled ? "default" : "secondary"}>
                        {isEnabled ? 'Enabled' : 'Disabled'}
                      </Badge>
                      <Switch 
                        checked={isEnabled as boolean} 
                        onCheckedChange={(checked) => {
                          // Track flag toggle
                          trackEvent.mutate({
                            flagName,
                            variant: checked ? 'enabled' : 'disabled',
                            event: 'flag_toggle',
                            userId: 1
                          });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="create" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New A/B Test</CardTitle>
              <CardDescription>
                Set up a new experiment to test changes with your users
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="test-name">Test Name</Label>
                  <Input
                    id="test-name"
                    placeholder="e.g., New Checkout Flow"
                    value={newTestData.name}
                    onChange={(e) => setNewTestData({...newTestData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="success-metric">Success Metric</Label>
                  <Select 
                    value={newTestData.successMetric}
                    onValueChange={(value) => setNewTestData({...newTestData, successMetric: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="conversion_rate">Conversion Rate</SelectItem>
                      <SelectItem value="click_through_rate">Click Through Rate</SelectItem>
                      <SelectItem value="completion_rate">Completion Rate</SelectItem>
                      <SelectItem value="engagement_time">Engagement Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what you're testing and why"
                  value={newTestData.description}
                  onChange={(e) => setNewTestData({...newTestData, description: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hypothesis">Hypothesis</Label>
                <Textarea
                  id="hypothesis"
                  placeholder="We believe that [change] will result in [outcome] because [reason]"
                  value={newTestData.hypothesis}
                  onChange={(e) => setNewTestData({...newTestData, hypothesis: e.target.value})}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (days)</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="1"
                    max="90"
                    value={newTestData.duration}
                    onChange={(e) => setNewTestData({...newTestData, duration: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="traffic">Traffic Allocation (%)</Label>
                  <Input
                    id="traffic"
                    type="number"
                    min="1"
                    max="100"
                    value={newTestData.trafficAllocation}
                    onChange={(e) => setNewTestData({...newTestData, trafficAllocation: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label>Test Variants</Label>
                {newTestData.variants.map((variant, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-3">
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label>Variant Name</Label>
                        <Input
                          value={variant.name}
                          onChange={(e) => {
                            const updatedVariants = [...newTestData.variants];
                            updatedVariants[index].name = e.target.value;
                            setNewTestData({...newTestData, variants: updatedVariants});
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Traffic Split (%)</Label>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={variant.traffic}
                          onChange={(e) => {
                            const updatedVariants = [...newTestData.variants];
                            updatedVariants[index].traffic = parseInt(e.target.value);
                            setNewTestData({...newTestData, variants: updatedVariants});
                          }}
                        />
                      </div>
                      <div className="flex items-end">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            if (newTestData.variants.length > 2) {
                              const updatedVariants = newTestData.variants.filter((_, i) => i !== index);
                              setNewTestData({...newTestData, variants: updatedVariants});
                            }
                          }}
                          disabled={newTestData.variants.length <= 2}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Input
                        value={variant.description}
                        onChange={(e) => {
                          const updatedVariants = [...newTestData.variants];
                          updatedVariants[index].description = e.target.value;
                          setNewTestData({...newTestData, variants: updatedVariants});
                        }}
                      />
                    </div>
                  </div>
                ))}
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setNewTestData({
                      ...newTestData,
                      variants: [...newTestData.variants, {
                        name: `Variant ${String.fromCharCode(65 + newTestData.variants.length - 1)}`,
                        description: '',
                        traffic: 0,
                        isControl: false
                      }]
                    });
                  }}
                >
                  Add Variant
                </Button>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline">Save as Draft</Button>
                <Button className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Start Test
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}