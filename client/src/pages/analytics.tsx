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
  Crown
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
    // Simulate upgrade - in real app, this would integrate with payment system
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

  // Filter time ranges based on plan
  const availableTimeRanges = features.timeRanges
  
  // Data based on plan and time range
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

    // Basics users only see limited data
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
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                Overview
              </TabsTrigger>
              <TabsTrigger value="performance" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                Performance
              </TabsTrigger>
              <TabsTrigger 
                value="predictions" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black relative"
                disabled={!features.mlAccess}
              >
                ML Predictions 
                {!features.mlAccess && <Lock className="h-4 w-4 ml-1" />}
              </TabsTrigger>
              <TabsTrigger 
                value="advanced" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black relative"
                disabled={userPlan === 'basics'}
              >
                Advanced Analytics
                {userPlan === 'basics' && <Lock className="h-4 w-4 ml-1" />}
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center">
                      <TrendingUp className="h-5 w-5 text-[#00d4aa] mr-2" />
                      Sports Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockSportsData.slice(0, userPlan === 'basics' ? 1 : mockSportsData.length).map((sport, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                          <div>
                            <p className="font-medium text-white">{sport.sport}</p>
                            <p className="text-sm text-gray-400">{sport.bets} bets</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-[#00d4aa]">€{sport.profit.toLocaleString()}</p>
                            <p className="text-sm text-gray-400">{sport.roi}% ROI</p>
                          </div>
                        </div>
                      ))}
                      {userPlan === 'basics' && (
                        <div className="text-center p-4 border-2 border-dashed border-gray-600 rounded-lg">
                          <p className="text-gray-400 mb-2">View all sports analytics</p>
                          <Button 
                            size="sm" 
                            onClick={() => openUpgradeModal('standard')}
                            className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90"
                          >
                            Upgrade to Standard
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
                      Monthly Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockPerformanceTrends.map((month, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-gray-300">{month.month}</span>
                          <div className="flex items-center space-x-4">
                            <span className="text-[#00d4aa] font-medium">€{month.profit}</span>
                            <span className="text-gray-400">{month.roi}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Export Section */}
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg text-white flex items-center justify-between">
                    <div className="flex items-center">
                      <Download className="h-5 w-5 text-[#00d4aa] mr-2" />
                      Data Export
                    </div>
                    <Badge className="bg-gray-700 text-white">
                      Limit: {features.exportLimit === 'unlimited' ? 'Unlimited' : `${features.exportLimit} rows`}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-300">Export your analytics data for external analysis</p>
                    <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                      <Download className="h-4 w-4 mr-2" />
                      Export CSV
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-lg text-white flex items-center">
                      <BarChart3 className="h-5 w-5 text-[#00d4aa] mr-2" />
                      Performance Chart
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center bg-gray-800/30 rounded-lg">
                      <p className="text-gray-400">Interactive performance chart would be here</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg text-white">Key Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-400">Sharpe Ratio</p>
                      <p className="text-xl font-bold text-[#00d4aa]">2.34</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Max Drawdown</p>
                      <p className="text-xl font-bold text-red-400">-5.2%</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Profit Factor</p>
                      <p className="text-xl font-bold text-[#00d4aa]">1.87</p>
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white font-medium">Football ML Model</span>
                          <Badge className="bg-green-600 text-white">94.2% Accuracy</Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Next Week Prediction</span>
                            <span className="text-[#00d4aa]">+3.4% ROI</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Confidence</span>
                            <span className="text-white">87.5%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white font-medium">Tennis ML Model</span>
                          <Badge className="bg-blue-600 text-white">91.8% Accuracy</Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Next Week Prediction</span>
                            <span className="text-[#00d4aa]">+4.1% ROI</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Confidence</span>
                            <span className="text-white">92.1%</span>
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
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardHeader>
                        <CardTitle className="text-lg text-white">Risk Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400">Value at Risk (95%)</span>
                            <span className="text-red-400 font-bold">€247.50</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400">Portfolio Beta</span>
                            <span className="text-[#00d4aa] font-bold">0.87</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400">Correlation Score</span>
                            <span className="text-blue-400 font-bold">0.23</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800/50 border-gray-600">
                      <CardHeader>
                        <CardTitle className="text-lg text-white">Optimization Insights</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="p-3 bg-green-900/20 border border-green-600/30 rounded-lg">
                            <p className="text-green-400 font-medium">Opportunity Detected</p>
                            <p className="text-sm text-gray-300">Increase Football allocation by 15%</p>
                          </div>
                          <div className="p-3 bg-yellow-900/20 border border-yellow-600/30 rounded-lg">
                            <p className="text-yellow-400 font-medium">Risk Warning</p>
                            <p className="text-sm text-gray-300">Tennis exposure above optimal range</p>
                          </div>
                        </div>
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