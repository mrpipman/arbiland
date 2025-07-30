import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Target,
  Calendar,
  Activity,
  ArrowUp,
  ArrowDown,
  PieChart
} from 'lucide-react'

export default function Analytics() {
  const mockStats = {
    totalProfit: 12750.50,
    profitChange: 8.2,
    totalBets: 342,
    betsChange: 15,
    successRate: 94.2,
    rateChange: 2.1,
    avgROI: 5.8,
    roiChange: -0.3
  }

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
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <BarChart3 className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Analytics Dashboard
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Comprehensive performance analytics and trading insights
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">€{mockStats.totalProfit}</p>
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
                    <p className="text-2xl font-bold text-white">€{mockStats.totalProfit}</p>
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
                  <TrendingUp className="h-8 w-8 text-[#00d4aa]" />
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

          {/* Main Analytics Tabs */}
          <Tabs defaultValue="overview" className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <BarChart3 className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="sports" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <PieChart className="h-4 w-4 mr-2" />
                Sports Analysis
              </TabsTrigger>
              <TabsTrigger value="trends" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <TrendingUp className="h-4 w-4 mr-2" />
                Performance Trends
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Performance Trends Chart */}
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Performance Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center">
                      <div className="text-center">
                        <BarChart3 className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-400">Monthly performance chart</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* ROI Heatmap */}
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">ROI Heatmap</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center">
                      <div className="text-center">
                        <Target className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                        <p className="text-gray-400">ROI distribution heatmap</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="sports" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Sports Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {mockSportsData.map((sport, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{ backgroundColor: sport.color }}
                          ></div>
                          <div>
                            <h3 className="font-semibold text-white">{sport.sport}</h3>
                            <p className="text-sm text-gray-400">{sport.bets} bets placed</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-8">
                          <div className="text-center">
                            <p className="text-lg font-bold text-[#00d4aa]">€{sport.profit}</p>
                            <p className="text-xs text-gray-400">Profit</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-bold text-white">{sport.roi}%</p>
                            <p className="text-xs text-gray-400">ROI</p>
                          </div>
                          <div className="w-32">
                            <Progress 
                              value={(sport.profit / mockStats.totalProfit) * 100} 
                              className="h-2"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trends" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Monthly Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockPerformanceTrends.map((month, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Calendar className="h-5 w-5 text-[#00d4aa]" />
                          <div>
                            <h3 className="font-semibold text-white">{month.month} 2024</h3>
                            <p className="text-sm text-gray-400">{month.bets} trades executed</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-8">
                          <div className="text-center">
                            <p className="text-lg font-bold text-[#00d4aa]">€{month.profit}</p>
                            <p className="text-xs text-gray-400">Profit</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-bold text-white">{month.roi}%</p>
                            <p className="text-xs text-gray-400">ROI</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}