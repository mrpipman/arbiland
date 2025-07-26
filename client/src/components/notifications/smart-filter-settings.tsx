import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Brain, Zap, Target, Clock, TrendingUp, Settings } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

interface UserPreferences {
  preferredSports: string[];
  preferredLeagues: string[];
  minProfitThreshold: number;
  maxStakeAmount: number;
  riskTolerance: 'low' | 'medium' | 'high';
  timeZone: string;
  bettingExperience: 'beginner' | 'intermediate' | 'expert';
  preferredBookmakers: string[];
  avoidBookmakers: string[];
  notificationFrequency: 'immediate' | 'hourly' | 'daily';
  smartFilterEnabled: boolean;
  minRelevanceScore: number;
}

interface SmartFilterStats {
  totalNotifications: number;
  filteredNotifications: number;
  averageRelevanceScore: number;
  topCategories: Array<{ category: string; count: number; avgScore: number }>;
  recentActivity: Array<{
    timestamp: string;
    action: string;
    score: number;
    reasoning: string;
  }>;
}

export function SmartFilterSettings() {
  const [preferences, setPreferences] = useState<UserPreferences>({
    preferredSports: ['Football', 'Basketball'],
    preferredLeagues: ['Premier League', 'NBA'],
    minProfitThreshold: 2.0,
    maxStakeAmount: 1000,
    riskTolerance: 'medium',
    timeZone: 'UTC',
    bettingExperience: 'intermediate',
    preferredBookmakers: ['Bet365', 'William Hill'],
    avoidBookmakers: [],
    notificationFrequency: 'immediate',
    smartFilterEnabled: true,
    minRelevanceScore: 70,
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch current preferences
  const { data: currentPreferences, isLoading } = useQuery({
    queryKey: ['/api/smart-filter-preferences'],
    queryFn: () => fetch('/api/smart-filter-preferences').then(res => res.json()),
  });

  // Fetch smart filter statistics
  const { data: stats } = useQuery({
    queryKey: ['/api/smart-filter-stats'],
    queryFn: () => fetch('/api/smart-filter-stats').then(res => res.json()),
  });

  // Save preferences mutation
  const savePreferencesMutation = useMutation({
    mutationFn: async (newPreferences: UserPreferences) => {
      const response = await fetch('/api/smart-filter-preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPreferences),
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Smart Filter Updated",
        description: "Your AI notification preferences have been saved.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/smart-filter-preferences'] });
      queryClient.invalidateQueries({ queryKey: ['/api/smart-filter-stats'] });
    },
    onError: (error) => {
      toast({
        title: "Update Failed",
        description: error instanceof Error ? error.message : "Failed to save preferences",
        variant: "destructive",
      });
    },
  });

  // Test AI filter mutation
  const testFilterMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/test-smart-filter', { method: 'POST' });
      return response.json();
    },
    onSuccess: (data: any) => {
      toast({
        title: "Filter Test Complete",
        description: `Analyzed ${data.sampleSize} notifications. Average relevance: ${data.averageScore}%`,
      });
    },
  });

  useEffect(() => {
    if (currentPreferences) {
      setPreferences(currentPreferences);
    }
  }, [currentPreferences]);

  const handleSave = () => {
    savePreferencesMutation.mutate(preferences);
  };

  const handleTestFilter = () => {
    testFilterMutation.mutate();
  };

  const toggleSport = (sport: string) => {
    setPreferences(prev => ({
      ...prev,
      preferredSports: prev.preferredSports.includes(sport)
        ? prev.preferredSports.filter(s => s !== sport)
        : [...prev.preferredSports, sport]
    }));
  };

  const toggleBookmaker = (bookmaker: string, type: 'preferred' | 'avoid') => {
    const field = type === 'preferred' ? 'preferredBookmakers' : 'avoidBookmakers';
    setPreferences(prev => ({
      ...prev,
      [field]: prev[field].includes(bookmaker)
        ? prev[field].filter(b => b !== bookmaker)
        : [...prev[field], bookmaker]
    }));
  };

  const availableSports = ['Football', 'Basketball', 'Tennis', 'Baseball', 'Hockey', 'Boxing', 'MMA'];
  const availableBookmakers = ['Bet365', 'William Hill', 'Pinnacle', 'Betfair', '888sport'];
  const filterStats: SmartFilterStats = stats || {
    totalNotifications: 0,
    filteredNotifications: 0,
    averageRelevanceScore: 0,
    topCategories: [],
    recentActivity: []
  };

  if (isLoading) {
    return <div>Loading smart filter settings...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-500" />
            AI-Powered Smart Filter
          </CardTitle>
          <CardDescription>
            Intelligently filter notifications based on your preferences, betting history, and market conditions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Switch
                checked={preferences.smartFilterEnabled}
                onCheckedChange={(checked) =>
                  setPreferences(prev => ({ ...prev, smartFilterEnabled: checked }))
                }
              />
              <Label>Enable Smart Filter</Label>
            </div>
            <Button
              onClick={handleTestFilter}
              disabled={testFilterMutation.isPending}
              variant="outline"
              size="sm"
            >
              <Zap className="h-4 w-4 mr-2" />
              Test Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-500" />
            Filter Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {filterStats.totalNotifications}
              </div>
              <div className="text-sm text-muted-foreground">Total Notifications</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {filterStats.filteredNotifications}
              </div>
              <div className="text-sm text-muted-foreground">High Relevance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {filterStats.averageRelevanceScore.toFixed(1)}%
              </div>
              <div className="text-sm text-muted-foreground">Avg Relevance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {filterStats.filteredNotifications > 0 
                  ? Math.round((filterStats.filteredNotifications / filterStats.totalNotifications) * 100)
                  : 0}%
              </div>
              <div className="text-sm text-muted-foreground">Filter Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter Criteria */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-red-500" />
            Filter Criteria
          </CardTitle>
          <CardDescription>
            Configure what makes a notification relevant to you
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Relevance Threshold */}
          <div className="space-y-2">
            <Label>Minimum Relevance Score: {preferences.minRelevanceScore}%</Label>
            <Slider
              value={[preferences.minRelevanceScore]}
              onValueChange={([value]) =>
                setPreferences(prev => ({ ...prev, minRelevanceScore: value }))
              }
              max={100}
              min={0}
              step={5}
              className="w-full"
            />
            <p className="text-sm text-muted-foreground">
              Only show notifications with AI relevance score above this threshold
            </p>
          </div>

          <Separator />

          {/* Profit Threshold */}
          <div className="space-y-2">
            <Label htmlFor="profit-threshold">Minimum Profit Threshold (%)</Label>
            <Input
              id="profit-threshold"
              type="number"
              step="0.1"
              value={preferences.minProfitThreshold}
              onChange={(e) =>
                setPreferences(prev => ({
                  ...prev,
                  minProfitThreshold: parseFloat(e.target.value) || 0
                }))
              }
            />
          </div>

          {/* Max Stake */}
          <div className="space-y-2">
            <Label htmlFor="max-stake">Maximum Stake Amount ($)</Label>
            <Input
              id="max-stake"
              type="number"
              value={preferences.maxStakeAmount}
              onChange={(e) =>
                setPreferences(prev => ({
                  ...prev,
                  maxStakeAmount: parseInt(e.target.value) || 0
                }))
              }
            />
          </div>

          {/* Risk Tolerance */}
          <div className="space-y-2">
            <Label>Risk Tolerance</Label>
            <Select
              value={preferences.riskTolerance}
              onValueChange={(value: 'low' | 'medium' | 'high') =>
                setPreferences(prev => ({ ...prev, riskTolerance: value }))
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - Conservative bets only</SelectItem>
                <SelectItem value="medium">Medium - Balanced approach</SelectItem>
                <SelectItem value="high">High - Accept higher risk for better returns</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Experience Level */}
          <div className="space-y-2">
            <Label>Betting Experience</Label>
            <Select
              value={preferences.bettingExperience}
              onValueChange={(value: 'beginner' | 'intermediate' | 'expert') =>
                setPreferences(prev => ({ ...prev, bettingExperience: value }))
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner - Simple opportunities</SelectItem>
                <SelectItem value="intermediate">Intermediate - Standard complexity</SelectItem>
                <SelectItem value="expert">Expert - All opportunities</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notification Frequency */}
          <div className="space-y-2">
            <Label>Notification Frequency</Label>
            <Select
              value={preferences.notificationFrequency}
              onValueChange={(value: 'immediate' | 'hourly' | 'daily') =>
                setPreferences(prev => ({ ...prev, notificationFrequency: value }))
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate - Real-time alerts</SelectItem>
                <SelectItem value="hourly">Hourly - Digest every hour</SelectItem>
                <SelectItem value="daily">Daily - Daily summary</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Sport Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Preferred Sports</CardTitle>
          <CardDescription>Select sports you're interested in betting on</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {availableSports.map((sport) => (
              <Badge
                key={sport}
                variant={preferences.preferredSports.includes(sport) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleSport(sport)}
              >
                {sport}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bookmaker Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Bookmaker Preferences</CardTitle>
          <CardDescription>Configure your bookmaker preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Preferred Bookmakers</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {availableBookmakers.map((bookmaker) => (
                <Badge
                  key={bookmaker}
                  variant={preferences.preferredBookmakers.includes(bookmaker) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleBookmaker(bookmaker, 'preferred')}
                >
                  {bookmaker}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium">Avoid Bookmakers</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {availableBookmakers.map((bookmaker) => (
                <Badge
                  key={bookmaker}
                  variant={preferences.avoidBookmakers.includes(bookmaker) ? "destructive" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleBookmaker(bookmaker, 'avoid')}
                >
                  {bookmaker}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent AI Activity */}
      {filterStats.recentActivity.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              Recent AI Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filterStats.recentActivity.slice(0, 5).map((activity, index) => (
                <div key={index} className="flex items-start justify-between p-3 bg-muted rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">{activity.action}</div>
                    <div className="text-sm text-muted-foreground">{activity.reasoning}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {new Date(activity.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <Badge variant={activity.score >= 80 ? "default" : activity.score >= 60 ? "secondary" : "outline"}>
                    {activity.score}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Save Button */}
      <div className="flex justify-end space-x-2">
        <Button
          onClick={handleSave}
          disabled={savePreferencesMutation.isPending}
        >
          <Settings className="h-4 w-4 mr-2" />
          {savePreferencesMutation.isPending ? 'Saving...' : 'Save Preferences'}
        </Button>
      </div>
    </div>
  );
}