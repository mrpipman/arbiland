import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  Shield, 
  Users, 
  DollarSign,
  Clock,
  BarChart3,
  ExternalLink,
  Activity,
  Zap,
  AlertTriangle
} from 'lucide-react';

interface CompetitorData {
  id: string;
  name: string;
  domain: string;
  marketShare: number;
  avgOddsMargin: number;
  responseTime: number;
  features: string[];
  strengthScore: number;
  weaknesses: string[];
  pricingModel: 'freemium' | 'subscription' | 'commission';
  userBase: string;
  lastUpdated: string;
}

interface MarketIntelligence {
  totalMarketSize: string;
  growthRate: number;
  topTrends: string[];
  opportunityGaps: string[];
  threatLevel: 'low' | 'medium' | 'high';
}

export default function CompetitiveIntelligencePage() {
  const [selectedCompetitor, setSelectedCompetitor] = useState<string>('oddsjam');
  const [timeRange, setTimeRange] = useState('30d');

  const { data: competitors } = useQuery({
    queryKey: ['/api/competitive/analysis'],
    queryFn: () => ([
      {
        id: 'oddsjam',
        name: 'OddsJam',
        domain: 'oddsjam.com',
        marketShare: 35.2,
        avgOddsMargin: 2.8,
        responseTime: 340,
        features: ['Positive EV', 'Arbitrage', 'Line Shopping', 'Live Odds', 'Mobile App'],
        strengthScore: 92,
        weaknesses: ['High pricing', 'Complex UI for beginners', 'Limited European coverage'],
        pricingModel: 'subscription' as const,
        userBase: '25,000+ active',
        lastUpdated: '2025-01-26T10:30:00Z'
      },
      {
        id: 'rebelbetting',
        name: 'RebelBetting',
        domain: 'rebelbetting.com',
        marketShare: 28.7,
        avgOddsMargin: 3.1,
        responseTime: 420,
        features: ['Sure Betting', 'Value Betting', 'Matched Betting', 'Statistics'],
        strengthScore: 87,
        weaknesses: ['Outdated interface', 'Slow updates', 'Limited bookmaker coverage'],
        pricingModel: 'subscription' as const,
        userBase: '18,000+ active',
        lastUpdated: '2025-01-26T09:15:00Z'
      },
      {
        id: 'betburger',
        name: 'BetBurger',
        domain: 'betburger.com',
        marketShare: 22.4,
        avgOddsMargin: 2.9,
        responseTime: 280,
        features: ['Arbitrage', 'Live Scanner', 'Mobile App', 'API Access'],
        strengthScore: 84,
        weaknesses: ['Limited analytics', 'Basic UI', 'No ML predictions'],
        pricingModel: 'freemium' as const,
        userBase: '12,000+ active',
        lastUpdated: '2025-01-26T08:45:00Z'
      }
    ] as CompetitorData[])
  });

  const { data: marketIntel } = useQuery({
    queryKey: ['/api/competitive/market-intelligence'],
    queryFn: () => ({
      totalMarketSize: '€420M annually',
      growthRate: 23.8,
      topTrends: [
        'AI-powered prediction models',
        'Real-time arbitrage detection',
        'Mobile-first platforms',
        'Regulatory compliance automation',
        'Social trading features'
      ],
      opportunityGaps: [
        'Advanced ML model transparency',
        'Beginner-friendly onboarding',
        'European regulatory compliance',
        'Multi-language support',
        'Commission-based pricing model'
      ],
      threatLevel: 'medium' as const
    } as MarketIntelligence)
  });

  const { data: performanceComparison } = useQuery({
    queryKey: ['/api/competitive/performance', timeRange],
    queryFn: () => ({
      arbiboard: {
        opportunities: 15420,
        avgProfit: 3.8,
        accuracy: 94.2,
        uptime: 99.9,
        userSatisfaction: 4.7
      },
      competitors: {
        oddsjam: {
          opportunities: 12890,
          avgProfit: 3.2,
          accuracy: 91.5,
          uptime: 98.7,
          userSatisfaction: 4.3
        },
        rebelbetting: {
          opportunities: 9640,
          avgProfit: 2.9,
          accuracy: 88.1,
          uptime: 97.8,
          userSatisfaction: 3.9
        },
        betburger: {
          opportunities: 7320,
          avgProfit: 2.7,
          accuracy: 86.4,
          uptime: 99.1,
          userSatisfaction: 4.1
        }
      }
    })
  });

  const getCompetitorById = (id: string) => competitors?.find(c => c.id === id);
  const selectedComp = getCompetitorById(selectedCompetitor);

  const getThreatColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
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
            <Target className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Competitive Intelligence</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Monitor competitors, analyze market trends, and identify strategic opportunities to maintain market leadership.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/10 border-white/20">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Market Overview</TabsTrigger>
            <TabsTrigger value="competitors" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Competitor Analysis</TabsTrigger>
            <TabsTrigger value="performance" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Performance</TabsTrigger>
            <TabsTrigger value="intelligence" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Strategic Intel</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Market Intelligence Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">Market Size</p>
                      <p className="text-2xl font-bold text-white">
                        {marketIntel?.totalMarketSize}
                      </p>
                    </div>
                    <DollarSign className="w-8 h-8 text-[#00d4aa]" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">Growth Rate</p>
                      <p className="text-2xl font-bold text-green-400">
                        +{marketIntel?.growthRate}%
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">Threat Level</p>
                      <Badge className={getThreatColor(marketIntel?.threatLevel || 'medium')}>
                        {marketIntel?.threatLevel?.toUpperCase()}
                      </Badge>
                    </div>
                    <Shield className="w-8 h-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">Active Competitors</p>
                      <p className="text-2xl font-bold text-white">
                        {competitors?.length || 0}
                      </p>
                    </div>
                    <Users className="w-8 h-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Market Trends & Opportunities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Market Trends</CardTitle>
                  <CardDescription className="text-gray-300">
                    Top industry trends driving market evolution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {marketIntel?.topTrends?.map((trend, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-[#00d4aa] rounded-full" />
                        <span className="text-white">{trend}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Opportunity Gaps</CardTitle>
                  <CardDescription className="text-gray-300">
                    Strategic opportunities for market capture
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {marketIntel?.opportunityGaps?.map((gap, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                        <span className="text-white">{gap}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="competitors" className="space-y-6">
            {/* Competitor Selection */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Eye className="w-5 h-5 text-white" />
                  <span className="text-white font-medium">Analyze Competitor:</span>
                  <div className="flex gap-2">
                    {competitors?.map((comp) => (
                      <Button
                        key={comp.id}
                        variant={selectedCompetitor === comp.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCompetitor(comp.id)}
                        className={selectedCompetitor === comp.id 
                          ? "bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90" 
                          : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                        }
                      >
                        {comp.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Competitor Analysis */}
            {selectedComp && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      {selectedComp.name}
                      <ExternalLink className="w-4 h-4" />
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      {selectedComp.domain} • {selectedComp.userBase}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-300">Market Share</span>
                          <span className="text-white">{selectedComp.marketShare}%</span>
                        </div>
                        <Progress value={selectedComp.marketShare} className="h-2" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-300">Strength Score</span>
                          <span className="text-white">{selectedComp.strengthScore}/100</span>
                        </div>
                        <Progress value={selectedComp.strengthScore} className="h-2" />
                      </div>

                      <div className="pt-4 space-y-2">
                        <p className="text-sm font-medium text-gray-300">Key Metrics:</p>
                        <div className="text-sm text-white space-y-1">
                          <div className="flex justify-between">
                            <span>Avg Odds Margin:</span>
                            <span>{selectedComp.avgOddsMargin}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Response Time:</span>
                            <span>{selectedComp.responseTime}ms</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Pricing Model:</span>
                            <span className="capitalize">{selectedComp.pricingModel}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Features & Strengths</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-gray-300 mb-2">Core Features:</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedComp.features.map((feature, index) => (
                            <Badge key={index} variant="secondary" className="bg-white/10 text-white border-white/20">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Weaknesses & Gaps</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedComp.weaknesses.map((weakness, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <AlertTriangle className="w-4 h-4 text-orange-400 mt-0.5" />
                          <span className="text-white text-sm">{weakness}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            {/* Performance Comparison */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Performance Comparison - ArbiBoard vs Competitors</CardTitle>
                <CardDescription className="text-gray-300">
                  Last {timeRange} performance metrics comparison
                </CardDescription>
              </CardHeader>
              <CardContent>
                {performanceComparison && (
                  <div className="space-y-6">
                    {/* ArbiBoard Performance */}
                    <div className="bg-[#00d4aa]/10 border border-[#00d4aa]/20 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-[#00d4aa] mb-3">ArbiBoard (Our Platform)</h3>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-white">{performanceComparison.arbiboard.opportunities.toLocaleString()}</p>
                          <p className="text-sm text-gray-300">Opportunities</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-white">{performanceComparison.arbiboard.avgProfit}%</p>
                          <p className="text-sm text-gray-300">Avg Profit</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-white">{performanceComparison.arbiboard.accuracy}%</p>
                          <p className="text-sm text-gray-300">Accuracy</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-white">{performanceComparison.arbiboard.uptime}%</p>
                          <p className="text-sm text-gray-300">Uptime</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-white">{performanceComparison.arbiboard.userSatisfaction}/5</p>
                          <p className="text-sm text-gray-300">Satisfaction</p>
                        </div>
                      </div>
                    </div>

                    {/* Competitors Performance */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-white">Competitors</h3>
                      {Object.entries(performanceComparison.competitors).map(([name, metrics]) => (
                        <div key={name} className="bg-white/5 border border-white/10 rounded-lg p-4">
                          <h4 className="font-medium text-white mb-3 capitalize">{name}</h4>
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            <div className="text-center">
                              <p className="text-xl font-bold text-gray-300">{metrics.opportunities.toLocaleString()}</p>
                              <p className="text-sm text-gray-400">Opportunities</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xl font-bold text-gray-300">{metrics.avgProfit}%</p>
                              <p className="text-sm text-gray-400">Avg Profit</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xl font-bold text-gray-300">{metrics.accuracy}%</p>
                              <p className="text-sm text-gray-400">Accuracy</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xl font-bold text-gray-300">{metrics.uptime}%</p>
                              <p className="text-sm text-gray-400">Uptime</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xl font-bold text-gray-300">{metrics.userSatisfaction}/5</p>
                              <p className="text-sm text-gray-400">Satisfaction</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="intelligence" className="space-y-6">
            {/* Strategic Intelligence */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Competitive Advantages</CardTitle>
                  <CardDescription className="text-gray-300">Our unique value propositions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: 'Advanced ML Predictions', desc: 'Proprietary models with 94.2% accuracy' },
                      { title: 'Real-time Processing', desc: 'Sub-second arbitrage detection' },
                      { title: 'European Focus', desc: 'Specialized in EU regulatory compliance' },
                      { title: 'Multi-language Support', desc: '7 languages with RTL support' },
                      { title: 'Commission Model', desc: 'Performance-based pricing structure' }
                    ].map((advantage, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Zap className="w-5 h-5 text-[#00d4aa] mt-0.5" />
                        <div>
                          <p className="font-medium text-white">{advantage.title}</p>
                          <p className="text-sm text-gray-300">{advantage.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Strategic Recommendations</CardTitle>
                  <CardDescription className="text-gray-300">Actions to maintain competitive edge</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { priority: 'High', action: 'Expand bookmaker coverage to 500+', impact: 'Market share growth' },
                      { priority: 'High', action: 'Launch mobile PWA', impact: 'User acquisition' },
                      { priority: 'Medium', action: 'Implement social trading features', impact: 'User engagement' },
                      { priority: 'Medium', action: 'Develop beginner-friendly onboarding', impact: 'Market expansion' },
                      { priority: 'Low', action: 'Add cryptocurrency betting', impact: 'Niche coverage' }
                    ].map((rec, index) => (
                      <div key={index} className="bg-white/5 border border-white/10 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge className={
                            rec.priority === 'High' ? 'bg-red-100 text-red-800' :
                            rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }>
                            {rec.priority} Priority
                          </Badge>
                        </div>
                        <p className="font-medium text-white text-sm">{rec.action}</p>
                        <p className="text-xs text-gray-300">Impact: {rec.impact}</p>
                      </div>
                    ))}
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