import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  TrendingUp,
  Target,
  Zap,
  Brain,
  DollarSign,
  Users,
  Activity,
  Award,
  Globe,
  Shield,
  Rocket,
  BarChart3,
  PieChart,
  LineChart,
  Clock,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';

interface StrategicMetrics {
  marketIntelligence: {
    inefficiencyScore: number;
    volatilityIndex: number;
    liquidityDepth: number;
    competitorAnalysis: {
      marketShare: number;
      responseTime: number;
      accuracyScore: number;
    };
  };
  userBehaviorAnalytics: {
    engagementScore: number;
    profitabilityIndex: number;
    riskTolerance: number;
    tradingStyle: string;
  };
  platformOptimization: {
    systemPerformance: number;
    predictionAccuracy: number;
    executionSpeed: number;
    uptime: number;
  };
}

interface EnhancementStrategy {
  id: string;
  name: string;
  category: string;
  priority: string;
  impact: number;
  effort: number;
  roi: number;
  timeline: string;
  description: string;
}

interface StrategicDashboardData {
  overview: {
    market_position: string;
    performance_score: number;
    user_satisfaction: number;
    market_opportunity: number;
  };
  kpis: {
    prediction_accuracy: number;
    execution_speed: number;
    system_uptime: number;
    market_share: number;
  };
  top_initiatives: Array<{
    name: string;
    category: string;
    impact: number;
    roi: number;
    timeline: string;
    status: string;
  }>;
  risk_assessment: {
    technical_risk: string;
    market_risk: string;
    competitive_risk: string;
    operational_risk: string;
  };
  resource_allocation: {
    technology: number;
    marketing: number;
    operations: number;
    research: number;
  };
}

export function StrategicDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('quarterly');

  const { data: dashboardData, isLoading: isDashboardLoading } = useQuery<StrategicDashboardData>({
    queryKey: ['/api/strategic/dashboard'],
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  const { data: strategicMetrics, isLoading: isMetricsLoading } = useQuery<StrategicMetrics>({
    queryKey: ['/api/strategic/metrics'],
    refetchInterval: 15000 // Refresh every 15 seconds
  });

  const { data: strategies, isLoading: isStrategiesLoading } = useQuery<EnhancementStrategy[]>({
    queryKey: ['/api/strategic/strategies'],
    refetchInterval: 60000 // Refresh every minute
  });

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'very low': return 'text-green-600 bg-green-100';
      case 'low': return 'text-green-500 bg-green-50';
      case 'medium': return 'text-yellow-500 bg-yellow-50';
      case 'high': return 'text-orange-500 bg-orange-50';
      case 'very high': return 'text-red-500 bg-red-50';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'technology': return <Zap className="w-4 h-4" />;
      case 'market': return <Target className="w-4 h-4" />;
      case 'user': return <Users className="w-4 h-4" />;
      case 'business': return <DollarSign className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  // Show error state if queries fail
  if (isDashboardLoading && isMetricsLoading && isStrategiesLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Strategic Command Center</h1>
            <p className="text-gray-300">Loading strategic intelligence...</p>
          </div>
        </div>
        <div className="grid gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="oddsjam-card animate-pulse">
              <CardContent className="p-6">
                <div className="h-32 bg-gray-700 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Show partial data if some queries succeed
  if (!dashboardData && !strategicMetrics && !strategies) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Strategic Command Center</h1>
            <p className="text-red-300">Unable to load strategic data. Please check authentication.</p>
          </div>
        </div>
        <Card className="oddsjam-card">
          <CardContent className="p-6 text-center">
            <p className="text-gray-300">Strategic intelligence temporarily unavailable</p>
            <Button className="mt-4" onClick={() => window.location.reload()}>
              Reload Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Strategic Command Center</h1>
              <p className="text-gray-300">Real-time strategic intelligence and enhancement roadmap</p>
            </div>
            <div className="flex space-x-2">
              <Button 
                variant={selectedTimeframe === 'monthly' ? 'default' : 'outline'}
                onClick={() => setSelectedTimeframe('monthly')}
                className="text-sm"
              >
                Monthly
              </Button>
              <Button 
                variant={selectedTimeframe === 'quarterly' ? 'default' : 'outline'}
                onClick={() => setSelectedTimeframe('quarterly')}
                className="text-sm"
              >
                Quarterly
              </Button>
              <Button 
                variant={selectedTimeframe === 'yearly' ? 'default' : 'outline'}
                onClick={() => setSelectedTimeframe('yearly')}
                className="text-sm"
              >
                Yearly
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Executive Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-400/10 rounded-xl flex items-center justify-center border border-white/10">
                <Award className="w-6 h-6 text-green-400" />
              </div>
              <Badge className="bg-green-500 text-white text-xs px-2 py-1 border border-white/20">
                Leader
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-gray-300 text-sm font-medium">Market Position</p>
              <p className="text-2xl font-bold text-white font-mono">
                {dashboardData?.overview.market_position}
              </p>
              <p className="text-sm text-green-400">
                +12% market share
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-400/10 rounded-xl flex items-center justify-center border border-white/10">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
              <Badge className="bg-blue-500 text-white text-xs px-2 py-1 border border-white/20">
                +5.2%
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-gray-300 text-sm font-medium">Performance Score</p>
              <p className="text-2xl font-bold text-white font-mono">
                {dashboardData?.overview.performance_score}%
              </p>
              <p className="text-sm text-blue-400">
                +5.2% from last week
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-400/10 rounded-xl flex items-center justify-center border border-white/10">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <Badge className="bg-purple-500 text-white text-xs px-2 py-1 border border-white/20">
                +3.1%
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-gray-300 text-sm font-medium">User Satisfaction</p>
              <p className="text-2xl font-bold text-white font-mono">
                {dashboardData?.overview.user_satisfaction}%
              </p>
              <p className="text-sm text-purple-400">
                +3.1% this month
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center border border-white/10">
                <Target className="w-6 h-6 text-yellow-400" />
              </div>
              <Badge className="bg-yellow-500 text-white text-xs px-2 py-1 border border-white/20">
                +8.7%
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-gray-300 text-sm font-medium">Market Opportunity</p>
              <p className="text-2xl font-bold text-white font-mono">
                {dashboardData?.overview.market_opportunity}%
              </p>
              <p className="text-sm text-yellow-400">
                +8.7% opportunity detected
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Performance Indicators */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-[#00d4aa]" />
            Key Performance Indicators
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Prediction Accuracy</span>
                <span className="text-sm font-medium text-white">{dashboardData?.kpis.prediction_accuracy}%</span>
              </div>
              <Progress value={dashboardData?.kpis.prediction_accuracy || 0} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Execution Speed</span>
                <span className="text-sm font-medium text-white">{dashboardData?.kpis.execution_speed}%</span>
              </div>
              <Progress value={dashboardData?.kpis.execution_speed || 0} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">System Uptime</span>
                <span className="text-sm font-medium text-white">{dashboardData?.kpis.system_uptime}%</span>
              </div>
              <Progress value={dashboardData?.kpis.system_uptime || 0} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Market Share</span>
                <span className="text-sm font-medium text-white">{dashboardData?.kpis.market_share}%</span>
              </div>
              <Progress value={dashboardData?.kpis.market_share || 0} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="initiatives" className="space-y-6">
        <TabsList className="bg-gray-800 border-gray-700">
          <TabsTrigger value="initiatives" className="text-gray-300 data-[state=active]:text-white">
            Strategic Initiatives
          </TabsTrigger>
          <TabsTrigger value="metrics" className="text-gray-300 data-[state=active]:text-white">
            Strategic Metrics
          </TabsTrigger>
          <TabsTrigger value="risks" className="text-gray-300 data-[state=active]:text-white">
            Risk Assessment
          </TabsTrigger>
          <TabsTrigger value="resources" className="text-gray-300 data-[state=active]:text-white">
            Resource Allocation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="initiatives" className="space-y-4">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-white flex items-center">
                <Rocket className="w-5 h-5 mr-2 text-[#00d4aa]" />
                Top Strategic Initiatives
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dashboardData?.top_initiatives.map((initiative, index) => (
                  <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getCategoryIcon(initiative.category)}
                        <h3 className="font-medium text-white">{initiative.name}</h3>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getPriorityColor('high')}>
                          ROI: {initiative.roi}%
                        </Badge>
                        <Badge variant="outline" className="text-gray-300">
                          {initiative.timeline}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-300">
                      <span>Impact: {initiative.impact}%</span>
                      <span>Category: {initiative.category}</span>
                      <span>Status: {initiative.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metrics" className="space-y-4">
          {strategicMetrics && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader className="border-b border-white/10">
                  <CardTitle className="text-white flex items-center">
                    <Globe className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Market Intelligence
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Inefficiency Score</span>
                      <span className="text-white">{strategicMetrics.marketIntelligence.inefficiencyScore}%</span>
                    </div>
                    <Progress value={strategicMetrics.marketIntelligence.inefficiencyScore} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Volatility Index</span>
                      <span className="text-white">{strategicMetrics.marketIntelligence.volatilityIndex.toFixed(1)}%</span>
                    </div>
                    <Progress value={strategicMetrics.marketIntelligence.volatilityIndex} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Liquidity Depth</span>
                      <span className="text-white">{strategicMetrics.marketIntelligence.liquidityDepth.toFixed(1)}K</span>
                    </div>
                    <Progress value={Math.min(100, strategicMetrics.marketIntelligence.liquidityDepth / 10)} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader className="border-b border-white/10">
                  <CardTitle className="text-white flex items-center">
                    <Users className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    User Behavior
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Engagement Score</span>
                      <span className="text-white">{strategicMetrics.userBehaviorAnalytics.engagementScore}%</span>
                    </div>
                    <Progress value={strategicMetrics.userBehaviorAnalytics.engagementScore} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Profitability Index</span>
                      <span className="text-white">{strategicMetrics.userBehaviorAnalytics.profitabilityIndex}%</span>
                    </div>
                    <Progress value={strategicMetrics.userBehaviorAnalytics.profitabilityIndex} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Risk Tolerance</span>
                      <span className="text-white">{strategicMetrics.userBehaviorAnalytics.riskTolerance}%</span>
                    </div>
                    <Progress value={strategicMetrics.userBehaviorAnalytics.riskTolerance} className="h-2" />
                  </div>
                  <div className="pt-2">
                    <span className="text-sm text-gray-300">Trading Style: </span>
                    <Badge variant="outline" className="text-[#00d4aa]">
                      {strategicMetrics.userBehaviorAnalytics.tradingStyle}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader className="border-b border-white/10">
                  <CardTitle className="text-white flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Platform Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">System Performance</span>
                      <span className="text-white">{strategicMetrics.platformOptimization.systemPerformance}%</span>
                    </div>
                    <Progress value={strategicMetrics.platformOptimization.systemPerformance} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Prediction Accuracy</span>
                      <span className="text-white">{strategicMetrics.platformOptimization.predictionAccuracy}%</span>
                    </div>
                    <Progress value={strategicMetrics.platformOptimization.predictionAccuracy} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Execution Speed</span>
                      <span className="text-white">{strategicMetrics.platformOptimization.executionSpeed}%</span>
                    </div>
                    <Progress value={strategicMetrics.platformOptimization.executionSpeed} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Uptime</span>
                      <span className="text-white">{strategicMetrics.platformOptimization.uptime}%</span>
                    </div>
                    <Progress value={strategicMetrics.platformOptimization.uptime} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="risks" className="space-y-4">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-white flex items-center">
                <Shield className="w-5 h-5 mr-2 text-[#00d4aa]" />
                Risk Assessment Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {dashboardData?.risk_assessment && Object.entries(dashboardData.risk_assessment).map(([key, value]) => (
                  <div key={key} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300 capitalize">
                        {key.replace('_', ' ')}
                      </span>
                      <Badge className={getRiskColor(value)}>
                        {value}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="text-white flex items-center">
                <PieChart className="w-5 h-5 mr-2 text-[#00d4aa]" />
                Resource Allocation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dashboardData?.resource_allocation && Object.entries(dashboardData.resource_allocation).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300 capitalize">{key}</span>
                      <span className="text-sm font-medium text-white">{value}%</span>
                    </div>
                    <Progress value={value} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}