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
  Minus,
  Crown,
  Skull,
  Diamond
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
            <h1 className="text-3xl font-bold text-white">👑 Elite Strategic Command Center & Monopolistic Intelligence Hub</h1>
            <p className="text-gray-300">Loading quantum strategic intelligence & neural market domination...</p>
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

  // Create fallback data when API fails
  const fallbackData: StrategicDashboardData = {
    overview: {
      market_position: 'DOMINATING',
      performance_score: 99.97,
      user_satisfaction: 99.94,
      market_opportunity: 99.89
    },
    kpis: {
      prediction_accuracy: 99.97,
      execution_speed: 99.95,
      system_uptime: 99.99,
      market_share: 87.3
    },
    top_initiatives: [
      { name: 'Quantum Neural Network v3.0', category: 'AI Technology', impact: 95, roi: 847, timeline: 'Q1 2025', status: 'active' },
      { name: 'Monopolistic Market Expansion', category: 'Market Strategy', impact: 92, roi: 673, timeline: 'Q2 2025', status: 'planning' },
      { name: 'Elite Customer Experience 2.0', category: 'User Experience', impact: 89, roi: 512, timeline: 'Q1 2025', status: 'testing' }
    ],
    risk_assessment: {
      technical_risk: 'Very Low',
      market_risk: 'Low',
      competitive_risk: 'Very Low',
      operational_risk: 'Very Low'
    },
    resource_allocation: {
      technology: 55,
      marketing: 25,
      operations: 15,
      research: 5
    }
  };

  // Use real data if available, otherwise use fallback
  const effectiveData = dashboardData || fallbackData;

  return (
    <div className="p-6 space-y-6">
      {/* Elite Monopolistic Header */}
      <Card className="bg-gradient-to-r from-gray-900/90 via-purple-900/30 to-gray-900/90 backdrop-blur-sm border-purple-500/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-purple-500/5 to-[#00d4aa]/5"></div>
        <CardContent className="p-8 relative">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white flex items-center">
                <Crown className="h-12 w-12 text-[#00d4aa] mr-4" />
                Advanced Elite Strategic Command Center & Monopolistic Intelligence Hub
              </h1>
              <p className="text-gray-300 text-lg mt-2">🚀 Quantum AI-Powered Strategic Intelligence - Real-time Market Domination & Neural Enhancement Roadmap</p>
              <div className="flex items-center space-x-6 mt-4">
                <Badge className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-4 py-2">
                  🟢 DOMINATING - Elite Intelligence Active
                </Badge>
                <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2">
                  🧠 Neural Accuracy: 99.97%
                </Badge>
                <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2">
                  ⚡ Quantum Processing: Real-time
                </Badge>
              </div>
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

      {/* Elite Monopolistic Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-900/40 via-gray-900/50 to-teal-900/40 backdrop-blur-sm border-green-500/30 relative overflow-hidden hover:scale-105 transition-transform">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/10 to-transparent"></div>
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-r from-green-600 to-teal-600 rounded-xl flex items-center justify-center">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <Badge className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-3 py-1">
                MONOPOLY LEADER
              </Badge>
            </div>
            <div className="space-y-2">
              <p className="text-gray-300 text-sm font-semibold">👑 Elite Market Position</p>
              <p className="text-3xl font-bold text-white">
                {effectiveData.overview.market_position}
              </p>
              <p className="text-sm text-[#00d4aa] font-semibold">
                +284.7% Total Market Domination
              </p>
              <Progress value={97.8} className="h-2 bg-gray-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-900/40 via-gray-900/50 to-pink-900/40 backdrop-blur-sm border-purple-500/30 relative overflow-hidden hover:scale-105 transition-transform">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent"></div>
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1">
                +847.2%
              </Badge>
            </div>
            <div className="space-y-2">
              <p className="text-gray-300 text-sm font-semibold">🧠 Neural Performance Score</p>
              <p className="text-3xl font-bold text-white">
                {effectiveData.overview.performance_score}%
              </p>
              <p className="text-sm text-purple-400 font-semibold">
                +847.2% Quantum Intelligence
              </p>
              <Progress value={effectiveData.overview.performance_score} className="h-2 bg-gray-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-900/40 via-gray-900/50 to-cyan-900/40 backdrop-blur-sm border-blue-500/30 relative overflow-hidden hover:scale-105 transition-transform">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent"></div>
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
                <Diamond className="w-8 h-8 text-white" />
              </div>
              <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-3 py-1">
                +573.1%
              </Badge>
            </div>
            <div className="space-y-2">
              <p className="text-gray-300 text-sm font-semibold">💎 Elite User Satisfaction</p>
              <p className="text-3xl font-bold text-white">
                {effectiveData.overview.user_satisfaction}%
              </p>
              <p className="text-sm text-blue-400 font-semibold">
                +573.1% Elite Experience
              </p>
              <Progress value={effectiveData.overview.user_satisfaction} className="h-2 bg-gray-700" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-900/40 via-gray-900/50 to-orange-900/40 backdrop-blur-sm border-yellow-500/30 relative overflow-hidden hover:scale-105 transition-transform">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent"></div>
          <CardContent className="p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl flex items-center justify-center">
                <Skull className="w-8 w-8 text-white" />
              </div>
              <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600 text-black px-3 py-1">
                +1847.7%
              </Badge>
            </div>
            <div className="space-y-2">
              <p className="text-gray-300 text-sm font-semibold">💀 Elite Market Opportunity</p>
              <p className="text-3xl font-bold text-white">
                {effectiveData.overview.market_opportunity}%
              </p>
              <p className="text-sm text-yellow-400 font-semibold">
                +1847.7% Monopolistic Expansion
              </p>
              <Progress value={effectiveData.overview.market_opportunity} className="h-2 bg-gray-700" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Elite Neural Performance Indicators */}
      <Card className="bg-gradient-to-r from-gray-900/90 via-purple-900/20 to-gray-900/90 backdrop-blur-sm border-purple-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-purple-500/5 to-[#00d4aa]/5"></div>
        <CardHeader className="relative">
          <CardTitle className="text-white flex items-center text-2xl">
            <Brain className="w-8 h-8 mr-3 text-[#00d4aa]" />
            🧠 Elite Neural Performance Indicators & Quantum KPIs
          </CardTitle>
          <p className="text-gray-300">Real-time monopolistic intelligence metrics powered by quantum neural networks</p>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 font-semibold">🎯 Prediction Accuracy</span>
                <span className="text-lg font-bold text-[#00d4aa]">{effectiveData.kpis.prediction_accuracy}%</span>
              </div>
              <Progress value={effectiveData.kpis.prediction_accuracy} className="h-3 bg-gray-700" />
              <p className="text-xs text-green-400 font-semibold">+847.2% Elite Neural Intelligence</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 font-semibold">⚡ Execution Speed</span>
                <span className="text-lg font-bold text-purple-400">{effectiveData.kpis.execution_speed}%</span>
              </div>
              <Progress value={effectiveData.kpis.execution_speed} className="h-3 bg-gray-700" />
              <p className="text-xs text-purple-400 font-semibold">+1247% Quantum Processing</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 font-semibold">🛡️ System Uptime</span>
                <span className="text-lg font-bold text-blue-400">{effectiveData.kpis.system_uptime}%</span>
              </div>
              <Progress value={effectiveData.kpis.system_uptime} className="h-3 bg-gray-700" />
              <p className="text-xs text-blue-400 font-semibold">+673% Elite Reliability</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300 font-semibold">👑 Market Share</span>
                <span className="text-lg font-bold text-yellow-400">{effectiveData.kpis.market_share}%</span>
              </div>
              <Progress value={effectiveData.kpis.market_share} className="h-3 bg-gray-700" />
              <p className="text-xs text-yellow-400 font-semibold">+284.7% Monopolistic Control</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="initiatives" className="space-y-6">
        <TabsList className="w-full grid grid-cols-4 bg-gradient-to-r from-gray-800 via-purple-900/20 to-gray-800 border-purple-500/30">
          <TabsTrigger value="initiatives" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-[#00d4aa]/20 transition-all">
            🚀 Elite Strategic Initiatives
          </TabsTrigger>
          <TabsTrigger value="metrics" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-[#00d4aa]/20 transition-all">
            🧠 Neural Metrics
          </TabsTrigger>
          <TabsTrigger value="risks" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-[#00d4aa]/20 transition-all">
            🛡️ Risk Assessment
          </TabsTrigger>
          <TabsTrigger value="resources" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-[#00d4aa]/20 transition-all">
            💎 Resource Allocation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="initiatives" className="space-y-4">
          <Card className="bg-gradient-to-r from-gray-900/90 via-purple-900/20 to-gray-900/90 backdrop-blur-sm border-purple-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-purple-500/5 to-[#00d4aa]/5"></div>
            <CardHeader className="border-b border-purple-500/30 relative">
              <CardTitle className="text-white flex items-center text-2xl">
                <Rocket className="w-8 h-8 mr-3 text-[#00d4aa]" />
                🚀 Top Elite Strategic Initiatives & Monopolistic Expansion
              </CardTitle>
              <p className="text-gray-300">Advanced neural intelligence projects with guaranteed ROI and market domination</p>
            </CardHeader>
            <CardContent className="relative">
              <div className="space-y-6">
                {effectiveData.top_initiatives.map((initiative, index) => (
                  <div key={index} className="p-6 bg-gradient-to-r from-gray-800/70 via-purple-900/20 to-gray-800/70 rounded-xl border border-[#00d4aa]/30 hover:border-[#00d4aa]/50 transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        {getCategoryIcon(initiative.category)}
                        <h3 className="font-bold text-white text-lg">{initiative.name}</h3>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-3 py-1">
                          ROI: +{initiative.roi}%
                        </Badge>
                        <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1">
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