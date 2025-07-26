import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";
import { Brain, Filter, TrendingUp, AlertTriangle, Zap, BarChart3 } from "lucide-react";

interface FilterResult {
  shouldSend: boolean;
  relevanceScore: number;
  reasoning: string;
  confidence: number;
  suggestedDelay?: number;
  recommendedChannels?: string[];
}

interface FilterMetrics {
  totalFiltered: number;
  averageRelevanceScore: number;
  aiSuccessRate: number;
  topFilteringReasons: string[];
}

function TestNotificationCard() {
  const [testNotification, setTestNotification] = useState({
    id: 12345,
    type: 'new_surebet',
    title: 'High-Value SureBet Detected',
    message: 'Manchester United vs Liverpool: 4.2% profit opportunity expires in 15 minutes',
    urgency: 'high' as const,
    metadata: {
      sport: 'football',
      league: 'Premier League',
      profitMargin: 4.2,
      bookmakers: ['Bet365', 'William Hill'],
      eventTime: '2025-07-23T15:30:00Z',
      market: 'Match Result'
    }
  });

  const [filterResult, setFilterResult] = useState<FilterResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const testFilter = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/filter-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notification: testNotification,
          userId: 1
        })
      });

      const data = await response.json();
      if (data.success) {
        setFilterResult(data.filterResult);
        toast({
          title: "AI Filter Test Complete",
          description: `${data.recommendation}: ${data.filterResult.relevanceScore}% relevance`,
        });
      }
    } catch (error) {
      toast({
        title: "Filter Test Failed",
        description: "Could not test AI filter. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-blue-500" />
          AI Filter Test
        </CardTitle>
        <CardDescription>
          Test the AI notification filter with a sample notification
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="test-title">Notification Title</Label>
          <Input
            id="test-title"
            value={testNotification.title}
            onChange={(e) => setTestNotification(prev => ({ ...prev, title: e.target.value }))}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="test-message">Message</Label>
          <Textarea
            id="test-message"
            value={testNotification.message}
            onChange={(e) => setTestNotification(prev => ({ ...prev, message: e.target.value }))}
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="test-sport">Sport</Label>
            <Input
              id="test-sport"
              value={testNotification.metadata.sport}
              onChange={(e) => setTestNotification(prev => ({
                ...prev,
                metadata: { ...prev.metadata, sport: e.target.value }
              }))}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="test-profit">Profit Margin (%)</Label>
            <Input
              id="test-profit"
              type="number"
              step="0.1"
              value={testNotification.metadata.profitMargin}
              onChange={(e) => setTestNotification(prev => ({
                ...prev,
                metadata: { ...prev.metadata, profitMargin: parseFloat(e.target.value) }
              }))}
            />
          </div>
        </div>

        <Button onClick={testFilter} disabled={isLoading} className="w-full">
          {isLoading ? "Testing AI Filter..." : "Test AI Filter"}
        </Button>

        {filterResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 border rounded-lg bg-gray-50 dark:bg-gray-800"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold">Filter Result</h4>
              <Badge variant={filterResult.shouldSend ? "default" : "destructive"}>
                {filterResult.shouldSend ? "SEND" : "FILTER"}
              </Badge>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Relevance Score:</span>
                <span className="font-medium">{filterResult.relevanceScore}%</span>
              </div>
              <div className="flex justify-between">
                <span>Confidence:</span>
                <span className="font-medium">{(filterResult.confidence * 100).toFixed(1)}%</span>
              </div>
              <div>
                <span className="font-medium">Reasoning:</span>
                <p className="text-gray-600 dark:text-gray-400 mt-1">{filterResult.reasoning}</p>
              </div>
              {filterResult.recommendedChannels && (
                <div>
                  <span className="font-medium">Recommended Channels:</span>
                  <div className="flex gap-1 mt-1">
                    {filterResult.recommendedChannels.map(channel => (
                      <Badge key={channel} variant="outline" className="text-xs">
                        {channel}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}

function FilterMetricsCard() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ["/api/ai-filter-metrics"],
    queryFn: async () => {
      const response = await fetch("/api/ai-filter-metrics");
      if (!response.ok) throw new Error("Failed to fetch metrics");
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-60" />
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const metricsData = metrics?.metrics;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-green-500" />
          Filter Performance
        </CardTitle>
        <CardDescription>
          AI filter performance and statistics
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Filtered</span>
              <span className="font-semibold">{metricsData?.totalFiltered?.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Avg Relevance</span>
              <span className="font-semibold">{metricsData?.averageRelevanceScore}%</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">AI Success Rate</span>
              <span className="font-semibold">{(metricsData?.aiSuccessRate * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Status</span>
              <Badge variant="default" className="text-xs">
                <Zap className="w-3 h-3 mr-1" />
                Active
              </Badge>
            </div>
          </div>
        </div>

        {metricsData?.topFilteringReasons && (
          <div className="mt-4">
            <h5 className="font-medium mb-2">Top Filtering Reasons</h5>
            <div className="space-y-1">
              {metricsData.topFilteringReasons.map((reason: string, index: number) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{reason}</span>
                  <Badge variant="outline" className="text-xs">
                    #{index + 1}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function SmartFilterPreferences() {
  const [preferences, setPreferences] = useState({
    aiFilterEnabled: true,
    aggressiveFiltering: false,
    learningEnabled: true,
    confidenceThreshold: 70,
    maxNotificationsPerHour: 5,
    favoredSports: ['football', 'basketball', 'tennis'],
    minRelevanceScore: 60
  });

  const savePreferences = async () => {
    // In production, save to backend
    console.log('Saving AI filter preferences:', preferences);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-purple-500" />
          Smart Filter Settings
        </CardTitle>
        <CardDescription>
          Configure AI-powered notification filtering preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="ai-enabled">AI Filter Enabled</Label>
              <p className="text-sm text-gray-600">Use AI to analyze notification relevance</p>
            </div>
            <Switch
              id="ai-enabled"
              checked={preferences.aiFilterEnabled}
              onCheckedChange={(checked) => 
                setPreferences(prev => ({ ...prev, aiFilterEnabled: checked }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="aggressive">Aggressive Filtering</Label>
              <p className="text-sm text-gray-600">Filter more notifications for higher quality</p>
            </div>
            <Switch
              id="aggressive"
              checked={preferences.aggressiveFiltering}
              onCheckedChange={(checked) => 
                setPreferences(prev => ({ ...prev, aggressiveFiltering: checked }))
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="learning">Learning Enabled</Label>
              <p className="text-sm text-gray-600">Learn from your behavior to improve filtering</p>
            </div>
            <Switch
              id="learning"
              checked={preferences.learningEnabled}
              onCheckedChange={(checked) => 
                setPreferences(prev => ({ ...prev, learningEnabled: checked }))
              }
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label>Confidence Threshold: {preferences.confidenceThreshold}%</Label>
          <Slider
            value={[preferences.confidenceThreshold]}
            onValueChange={([value]) => 
              setPreferences(prev => ({ ...prev, confidenceThreshold: value }))
            }
            max={100}
            min={1}
            step={1}
            className="w-full"
          />
          <p className="text-sm text-gray-600">
            Minimum AI confidence required to apply filtering decision
          </p>
        </div>

        <div className="space-y-3">
          <Label>Min Relevance Score: {preferences.minRelevanceScore}%</Label>
          <Slider
            value={[preferences.minRelevanceScore]}
            onValueChange={([value]) => 
              setPreferences(prev => ({ ...prev, minRelevanceScore: value }))
            }
            max={100}
            min={1}
            step={1}
            className="w-full"
          />
          <p className="text-sm text-gray-600">
            Minimum relevance score required to send notification
          </p>
        </div>

        <div className="space-y-3">
          <Label>Max Notifications Per Hour: {preferences.maxNotificationsPerHour}</Label>
          <Slider
            value={[preferences.maxNotificationsPerHour]}
            onValueChange={([value]) => 
              setPreferences(prev => ({ ...prev, maxNotificationsPerHour: value }))
            }
            max={20}
            min={1}
            step={1}
            className="w-full"
          />
          <p className="text-sm text-gray-600">
            Maximum number of notifications allowed per hour
          </p>
        </div>

        <Button onClick={savePreferences} className="w-full">
          Save Smart Filter Settings
        </Button>
      </CardContent>
    </Card>
  );
}

export default function SmartFilterSettings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <AppHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-6 max-w-7xl mx-auto">
            
            {/* Header Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-gray-100">
                    Smart Filter Settings
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Configure AI-powered notification relevance filtering
                  </p>
                </div>
              </div>
            </motion.div>

            <Tabs defaultValue="test" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="test">AI Filter Test</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
                <TabsTrigger value="metrics">Performance</TabsTrigger>
              </TabsList>

              <TabsContent value="test" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <TestNotificationCard />
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-orange-500" />
                        How AI Filtering Works
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">1</span>
                        </div>
                        <div>
                          <h4 className="font-medium">Content Analysis</h4>
                          <p className="text-sm text-gray-600">AI analyzes notification content for relevance, urgency, and profit potential</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">2</span>
                        </div>
                        <div>
                          <h4 className="font-medium">User Alignment</h4>
                          <p className="text-sm text-gray-600">Compares against your sports preferences, profit thresholds, and behavior patterns</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">3</span>
                        </div>
                        <div>
                          <h4 className="font-medium">Smart Decision</h4>
                          <p className="text-sm text-gray-600">AI makes filtering decision with relevance score and confidence level</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold">4</span>
                        </div>
                        <div>
                          <h4 className="font-medium">Continuous Learning</h4>
                          <p className="text-sm text-gray-600">System learns from your actions to improve future filtering accuracy</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="settings" className="space-y-4">
                <SmartFilterPreferences />
              </TabsContent>

              <TabsContent value="metrics" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <FilterMetricsCard />
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-500" />
                        Filter Impact
                      </CardTitle>
                      <CardDescription>
                        How AI filtering improves your experience
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <div>
                            <h4 className="font-medium text-green-800 dark:text-green-200">Quality Improvement</h4>
                            <p className="text-sm text-green-600 dark:text-green-400">89% more relevant notifications</p>
                          </div>
                          <div className="text-2xl font-bold text-green-600">+89%</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div>
                            <h4 className="font-medium text-blue-800 dark:text-blue-200">Noise Reduction</h4>
                            <p className="text-sm text-blue-600 dark:text-blue-400">67% fewer irrelevant alerts</p>
                          </div>
                          <div className="text-2xl font-bold text-blue-600">-67%</div>
                        </div>
                        
                        <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <div>
                            <h4 className="font-medium text-purple-800 dark:text-purple-200">Response Rate</h4>
                            <p className="text-sm text-purple-600 dark:text-purple-400">3.2x higher engagement</p>
                          </div>
                          <div className="text-2xl font-bold text-purple-600">3.2x</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}