import { useState, useEffect } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TierRestrictedCard } from '@/components/TierRestrictedCard'
import { PlanUpgradeModal } from '@/components/PlanUpgradeModal'
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Target,
  Calendar,
  Activity,
  ArrowUp,
  ArrowDown,
  PieChart,
  Brain,
  Shield,
  Download,
  Filter,
  Zap,
  Lock,
  Crown,
  Diamond
} from 'lucide-react'

export default function Analytics() {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [targetPlan, setTargetPlan] = useState<'standard' | 'premium'>('standard')
  const [timeRange, setTimeRange] = useState('7d')
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem('currentUser')
    if (userData) {
      setCurrentUser(JSON.parse(userData))
    }
  }, [])

  // Plan access control
  const planFeatures = {
    basics: {
      dataRetention: 7,
      sportsAccess: 1,
      exportLimit: 100,
      mlAccess: false,
      advancedCharts: false,
      timeRanges: ['7d']
    },
    standard: {
      dataRetention: 30,
      sportsAccess: 'unlimited',
      exportLimit: 1000,
      mlAccess: 'basic',
      advancedCharts: true,
      timeRanges: ['7d', '30d']
    },
    premium: {
      dataRetention: 'unlimited',
      sportsAccess: 'unlimited',
      exportLimit: 'unlimited',
      mlAccess: 'advanced',
      advancedCharts: true,
      timeRanges: ['7d', '30d', '90d', '1y', 'all']
    }
  }

  const userPlan = currentUser?.plan?.toLowerCase() || 'basics'
  const features = planFeatures[userPlan as keyof typeof planFeatures] || planFeatures.basics

  const handleUpgrade = (plan: string) => {
    const newUser = { ...currentUser, plan: plan }
    localStorage.setItem('currentUser', JSON.stringify(newUser))
    setCurrentUser(newUser)
    setShowUpgradeModal(false)
    window.location.reload()
  }

  const openUpgradeModal = (plan: 'standard' | 'premium') => {
    setTargetPlan(plan)
    setShowUpgradeModal(true)
  }

  const availableTimeRanges = features.timeRanges
  
  const getDataForTimeRange = (range: string) => {
    const baseStats = {
      totalProfit: 12750.50,
      profitChange: 8.2,
      totalBets: 342,
      betsChange: 15,
      successRate: 94.2,
      rateChange: 2.1,
      avgROI: 5.8,
      roiChange: -0.3
    }

    if (userPlan === 'basics') {
      return {
        ...baseStats,
        totalProfit: 1250.50,
        totalBets: 24,
        successRate: 89.2
      }
    }

    return baseStats
  }

  const mockStats = getDataForTimeRange(timeRange)

  const mockSportsData = [
    { sport: 'Football', profit: 4250, bets: 128, roi: 6.2, color: '#00d4aa' },
    { sport: 'Basketball', profit: 3180, bets: 89, roi: 5.8, color: '#3b82f6' },
    { sport: 'Tennis', profit: 2890, bets: 67, roi: 7.1, color: '#8b5cf6' },
    { sport: 'Baseball', profit: 1640, bets: 34, roi: 4.9, color: '#f59e0b' },
    { sport: 'Hockey', profit: 790, bets: 24, roi: 3.8, color: '#ef4444' }
  ]

  const mockPerformanceTrends = [
    { month: 'Jan', profit: 2100, bets: 45, roi: 5.2 },
    { month: 'Feb', profit: 2350, bets: 52, roi: 5.8 },
    { month: 'Mar', profit: 1980, bets: 41, roi: 4.9 },
    { month: 'Apr', profit: 2780, bets: 58, roi: 6.4 },
    { month: 'May', profit: 3540, bets: 73, roi: 6.1 }
  ]

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Header Card */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <CardTitle className="text-2xl font-bold text-white flex items-center">
                      <BarChart3 className="h-8 w-8 text-[#00d4aa] mr-3" />
                      Analytics Dashboard
                    </CardTitle>
                    <Badge className="ml-4 bg-gray-700 text-white">
                      {userPlan.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-gray-400">
                    {userPlan === 'basics' 
                      ? 'Basic performance analytics (7 days)' 
                      : userPlan === 'standard'
                      ? 'Advanced analytics with ML predictions (30 days)'
                      : 'Complete analytics suite with AI intelligence (unlimited)'
                    }
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <Select value={timeRange} onValueChange={setTimeRange}>
                    <SelectTrigger className="w-32 bg-gray-800 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-600">
                      {availableTimeRanges.map((range) => (
                        <SelectItem key={range} value={range} className="text-white">
                          {range === '7d' ? 'Last 7 days' :
                           range === '30d' ? 'Last 30 days' :
                           range === '90d' ? 'Last 90 days' :
                           range === '1y' ? 'Last year' : 'All time'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">€{mockStats.totalProfit.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">Total Profit</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{mockStats.successRate}%</p>
                    <p className="text-sm text-gray-400">Success Rate</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Total Profit</p>
                    <p className="text-2xl font-bold text-white">€{mockStats.totalProfit.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center text-green-500">
                    <ArrowUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">{mockStats.profitChange}%</span>
                  </div>
                </div>
                <div className="mt-2">
                  <DollarSign className="h-8 w-8 text-[#00d4aa]" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Total Bets</p>
                    <p className="text-2xl font-bold text-white">{mockStats.totalBets}</p>
                  </div>
                  <div className="flex items-center text-green-500">
                    <ArrowUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">{mockStats.betsChange}%</span>
                  </div>
                </div>
                <div className="mt-2">
                  <Target className="h-8 w-8 text-[#00d4aa]" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Success Rate</p>
                    <p className="text-2xl font-bold text-white">{mockStats.successRate}%</p>
                  </div>
                  <div className="flex items-center text-green-500">
                    <ArrowUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">{mockStats.rateChange}%</span>
                  </div>
                </div>
                <div className="mt-2">
                  <PieChart className="h-8 w-8 text-[#00d4aa]" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Average ROI</p>
                    <p className="text-2xl font-bold text-white">{mockStats.avgROI}%</p>
                  </div>
                  <div className="flex items-center text-red-500">
                    <ArrowDown className="h-4 w-4 mr-1" />
                    <span className="text-sm">{Math.abs(mockStats.roiChange)}%</span>
                  </div>
                </div>
                <div className="mt-2">
                  <Activity className="h-8 w-8 text-[#00d4aa]" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Analytics Tabs with Tier Restrictions */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-gray-900/50 backdrop-blur-sm border-gray-700 p-1 rounded-lg">
              <TabsTrigger 
                value="overview" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black text-white hover:text-gray-300 transition-colors"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="performance" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black text-white hover:text-gray-300 transition-colors"
              >
                Performance
              </TabsTrigger>
              <TabsTrigger 
                value="predictions" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black text-white hover:text-gray-300 transition-colors relative"
                disabled={!features.mlAccess}
              >
                ML Predictions 
                {!features.mlAccess && <Lock className="h-4 w-4 ml-1" />}
              </TabsTrigger>
              <TabsTrigger 
                value="advanced" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black text-white hover:text-gray-300 transition-colors relative"
                disabled={userPlan === 'basics'}
              >
                Advanced Analytics
                {userPlan === 'basics' && <Lock className="h-4 w-4 ml-1" />}
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center">
                      <TrendingUp className="h-5 w-5 text-[#00d4aa] mr-2" />
                      Sports Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockSportsData.slice(0, userPlan === 'basics' ? 2 : 4).map((sport, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                          <div className="flex items-center">
                            <div 
                              className="w-3 h-3 rounded-full mr-3"
                              style={{ backgroundColor: sport.color }}
                            ></div>
                            <div>
                              <p className="font-medium text-white text-sm">{sport.sport}</p>
                              <p className="text-xs text-gray-400">{sport.bets} bets</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-[#00d4aa] text-sm">€{sport.profit.toLocaleString()}</p>
                            <p className="text-xs text-gray-400">{sport.roi}%</p>
                          </div>
                        </div>
                      ))}
                      {userPlan === 'basics' && (
                        <div className="text-center p-3 border-2 border-dashed border-gray-600 rounded-lg">
                          <p className="text-gray-400 text-sm mb-2">View all sports</p>
                          <Button 
                            size="sm" 
                            onClick={() => openUpgradeModal('standard')}
                            className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 text-xs"
                          >
                            Upgrade
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center">
                      <Calendar className="h-5 w-5 text-[#00d4aa] mr-2" />
                      Monthly Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockPerformanceTrends.slice(-3).map((month, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                          <div>
                            <p className="font-medium text-white text-sm">{month.month} 2024</p>
                            <p className="text-xs text-gray-400">{month.bets} trades</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-[#00d4aa] text-sm">€{month.profit}</p>
                            <p className="text-xs text-gray-400">{month.roi}% ROI</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center">
                      <Target className="h-5 w-5 text-[#00d4aa] mr-2" />
                      Top Bookmakers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                        <div>
                          <p className="font-medium text-white text-sm">Pinnacle</p>
                          <p className="text-xs text-gray-400">47 bets</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#00d4aa] text-sm">€2,340</p>
                          <p className="text-xs text-gray-400">7.2% ROI</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                        <div>
                          <p className="font-medium text-white text-sm">Bet365</p>
                          <p className="text-xs text-gray-400">38 bets</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#00d4aa] text-sm">€1,890</p>
                          <p className="text-xs text-gray-400">6.8% ROI</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                        <div>
                          <p className="font-medium text-white text-sm">William Hill</p>
                          <p className="text-xs text-gray-400">29 bets</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#00d4aa] text-sm">€1,520</p>
                          <p className="text-xs text-gray-400">6.1% ROI</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center">
                      <Brain className="h-5 w-5 text-[#00d4aa] mr-2" />
                      AI Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-green-900/20 border border-green-600/30 rounded-lg">
                      <div className="flex items-center mb-2">
                        <ArrowUp className="h-4 w-4 text-green-400 mr-2" />
                        <span className="text-green-400 font-medium">Opportunity Detected</span>
                      </div>
                      <p className="text-sm text-gray-300">Football arbitrage opportunities increased by 23% this week. Consider increasing allocation.</p>
                    </div>
                    <div className="p-4 bg-blue-900/20 border border-blue-600/30 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Target className="h-4 w-4 text-blue-400 mr-2" />
                        <span className="text-blue-400 font-medium">Performance Alert</span>
                      </div>
                      <p className="text-sm text-gray-300">Your success rate is 4.2% above average. Current strategy is performing excellently.</p>
                    </div>
                    <div className="p-4 bg-yellow-900/20 border border-yellow-600/30 rounded-lg">
                      <div className="flex items-center mb-2">
                        <Shield className="h-4 w-4 text-yellow-400 mr-2" />
                        <span className="text-yellow-400 font-medium">Risk Management</span>
                      </div>
                      <p className="text-sm text-gray-300">Consider diversifying into tennis markets to reduce portfolio concentration risk.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center justify-between">
                      <div className="flex items-center">
                        <Download className="h-5 w-5 text-[#00d4aa] mr-2" />
                        Data Export & Tools
                      </div>
                      <Badge className="bg-gray-700 text-white text-xs">
                        {features.exportLimit === 'unlimited' ? 'Unlimited' : `${features.exportLimit} rows`}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <Button 
                        className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 text-sm"
                        size="sm"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-gray-600 text-white hover:bg-gray-800 text-sm"
                        size="sm"
                      >
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Report
                      </Button>
                    </div>
                    <div className="pt-2 border-t border-gray-700">
                      <p className="text-sm text-gray-400 mb-3">Quick Actions</p>
                      <div className="space-y-2">
                        <button className="w-full text-left p-2 bg-gray-800/30 rounded-lg hover:bg-gray-700/30 transition-colors">
                          <div className="flex items-center text-xs">
                            <Activity className="h-3 w-3 text-[#00d4aa] mr-2" />
                            <span className="text-white">Set profit targets</span>
                          </div>
                        </button>
                        <button className="w-full text-left p-2 bg-gray-800/30 rounded-lg hover:bg-gray-700/30 transition-colors">
                          <div className="flex items-center text-xs">
                            <Filter className="h-3 w-3 text-[#00d4aa] mr-2" />
                            <span className="text-white">Configure alerts</span>
                          </div>
                        </button>
                        <button className="w-full text-left p-2 bg-gray-800/30 rounded-lg hover:bg-gray-700/30 transition-colors">
                          <div className="flex items-center text-xs">
                            <Calendar className="h-3 w-3 text-[#00d4aa] mr-2" />
                            <span className="text-white">Schedule reports</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-400">Sharpe Ratio</p>
                        <p className="text-xl font-bold text-[#00d4aa]">2.34</p>
                      </div>
                      <ArrowUp className="h-4 w-4 text-green-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-400">Max Drawdown</p>
                        <p className="text-xl font-bold text-red-400">-5.2%</p>
                      </div>
                      <ArrowDown className="h-4 w-4 text-red-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-400">Profit Factor</p>
                        <p className="text-xl font-bold text-[#00d4aa]">1.87</p>
                      </div>
                      <ArrowUp className="h-4 w-4 text-green-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-400">Win Rate</p>
                        <p className="text-xl font-bold text-white">{mockStats.successRate}%</p>
                      </div>
                      <ArrowUp className="h-4 w-4 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center">
                      <BarChart3 className="h-5 w-5 text-[#00d4aa] mr-2" />
                      Profit Trend Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gray-800/30 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <TrendingUp className="h-12 w-12 text-[#00d4aa] mx-auto mb-3" />
                        <p className="text-gray-400 text-sm mb-2">Interactive Performance Chart</p>
                        <p className="text-xs text-gray-500">Monthly profit progression with trend analysis</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white">Risk Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-400">Volatility</span>
                        <span className="text-sm text-yellow-400">Medium</span>
                      </div>
                      <Progress value={45} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-400">Consistency</span>
                        <span className="text-sm text-green-400">High</span>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-400">Diversification</span>
                        <span className="text-sm text-[#00d4aa]">Excellent</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>
                    <div className="pt-2 border-t border-gray-700">
                      <p className="text-xs text-gray-400 mb-2">Risk Score</p>
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-green-400">7.8</span>
                        <span className="text-sm text-gray-400 ml-2">/10</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* ML Predictions Tab */}
            <TabsContent value="predictions" className="space-y-6">
              <TierRestrictedCard
                title="ML Predictions"
                requiredPlan="standard"
                currentPlan={userPlan}
                isLocked={!features.mlAccess}
                onUpgrade={() => openUpgradeModal('standard')}
              >
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center">
                    <Brain className="h-6 w-6 text-[#00d4aa] mr-3" />
                    AI-Powered Predictions
                  </CardTitle>
                  <p className="text-gray-400">
                    Advanced machine learning models for market prediction
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white font-medium text-sm">Football Neural Network</span>
                          <Badge className="bg-green-600 text-white text-xs">94.2%</Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">7-Day Forecast</span>
                            <span className="text-[#00d4aa] font-bold text-sm">+3.4% ROI</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">Confidence Level</span>
                            <span className="text-white text-sm">87.5%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">Model Status</span>
                            <span className="text-green-400 text-xs">Active</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white font-medium text-sm">Tennis AI Engine</span>
                          <Badge className="bg-blue-600 text-white text-xs">91.8%</Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">7-Day Forecast</span>
                            <span className="text-[#00d4aa] font-bold text-sm">+4.1% ROI</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">Confidence Level</span>
                            <span className="text-white text-sm">92.1%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">Model Status</span>
                            <span className="text-green-400 text-xs">Active</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white font-medium text-sm">Basketball ML</span>
                          <Badge className="bg-purple-600 text-white text-xs">89.3%</Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">7-Day Forecast</span>
                            <span className="text-[#00d4aa] font-bold text-sm">+2.8% ROI</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">Confidence Level</span>
                            <span className="text-white text-sm">84.2%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-xs">Model Status</span>
                            <span className="text-green-400 text-xs">Active</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </TierRestrictedCard>
            </TabsContent>

            {/* Advanced Analytics Tab */}
            <TabsContent value="advanced" className="space-y-6">
              <TierRestrictedCard
                title="Advanced Analytics Suite"
                requiredPlan="premium"
                currentPlan={userPlan}
                isLocked={userPlan === 'basics'}
                onUpgrade={() => openUpgradeModal(userPlan === 'standard' ? 'premium' : 'standard')}
              >
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center">
                    <Shield className="h-6 w-6 text-[#00d4aa] mr-3" />
                    Advanced Portfolio Intelligence
                  </CardTitle>
                  <p className="text-gray-400">
                    Professional-grade analytics and risk management tools
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4 text-center">
                        <div className="mb-2">
                          <Shield className="h-6 w-6 text-red-400 mx-auto" />
                        </div>
                        <p className="text-xs text-gray-400 mb-1">Value at Risk (95%)</p>
                        <p className="text-lg font-bold text-red-400">€247.50</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4 text-center">
                        <div className="mb-2">
                          <TrendingUp className="h-6 w-6 text-[#00d4aa] mx-auto" />
                        </div>
                        <p className="text-xs text-gray-400 mb-1">Portfolio Beta</p>
                        <p className="text-lg font-bold text-[#00d4aa]">0.87</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4 text-center">
                        <div className="mb-2">
                          <Activity className="h-6 w-6 text-blue-400 mx-auto" />
                        </div>
                        <p className="text-xs text-gray-400 mb-1">Correlation Score</p>
                        <p className="text-lg font-bold text-blue-400">0.23</p>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4 text-center">
                        <div className="mb-2">
                          <Crown className="h-6 w-6 text-yellow-400 mx-auto" />
                        </div>
                        <p className="text-xs text-gray-400 mb-1">Alpha Score</p>
                        <p className="text-lg font-bold text-yellow-400">1.34</p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </TierRestrictedCard>
            </TabsContent>
          </Tabs>

          {/* Upgrade Modal */}
          <PlanUpgradeModal
            isOpen={showUpgradeModal}
            onClose={() => setShowUpgradeModal(false)}
            currentPlan={userPlan}
            targetPlan={targetPlan}
            onUpgrade={handleUpgrade}
          />
        </div>
      </div>
    </div>
  )
}