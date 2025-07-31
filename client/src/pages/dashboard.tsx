import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { ROICalculator } from '@/components/ROICalculator'
import { LiveOpportunities } from '@/components/LiveOpportunities'
import { useAuth } from '@/hooks/useAuth'
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Activity,
  ArrowUp,
  ArrowDown,
  Zap,
  Shield,
  BarChart3,
  Calculator,
  Timer,
  Percent
} from 'lucide-react'

export default function Dashboard() {
  const { user, plan, isAdmin } = useAuth()
  
  const { data: userData } = useQuery<any>({
    queryKey: ['/api/auth/user'],
    enabled: true
  })

  const { data: stats } = useQuery<any>({
    queryKey: ['/api/dashboard/stats'],
    enabled: !!user
  })

  const mockStats = {
    totalProfit: 12750.50,
    profitChange: 8.2,
    activeOpportunities: 23,
    opportunitiesChange: -12,
    successRate: 94.2,
    rateChange: 2.1,
    todayBets: 18,
    betsChange: 15,
    weeklyROI: 4.7,
    monthlyROI: 18.3,
    bestSport: 'Tennis',
    avgStake: 950,
    totalStaked: 45600,
    profitToday: 287.50
  }

  const mockOpportunities = [
    {
      id: 1,
      sport: 'Football',
      match: 'Liverpool vs Arsenal',
      profit: 3.2,
      stake: 1000,
      bookmakers: ['Bet365', 'Pinnacle'],
      expiry: '2h 15m'
    },
    {
      id: 2,
      sport: 'Basketball',
      match: 'Lakers vs Warriors',
      profit: 2.8,
      stake: 800,
      bookmakers: ['Betfair', '1xBet'],
      expiry: '45m'
    },
    {
      id: 3,
      sport: 'Tennis',
      match: 'Djokovic vs Nadal',
      profit: 4.1,
      stake: 1200,
      bookmakers: ['William Hill', 'Unibet'],
      expiry: '1h 30m'
    }
  ]

  const actualStats = stats || mockStats

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Header Card */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Target className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Profit Optimization Center
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Real-time ROI maximization and intelligent arbitrage trading
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-[#00d4aa]">€{actualStats.profitToday}</div>
                    <div className="text-xs text-gray-400">Today's Profit</div>
                  </div>
                  <Badge className="bg-[#00d4aa] text-black px-3 py-1">
                    {user?.plan?.toUpperCase() || 'PREMIUM'} PLAN
                  </Badge>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Enhanced Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Total Profit</CardTitle>
                <DollarSign className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">
                  €{actualStats.totalProfit.toLocaleString()}
                </div>
                <p className="text-sm text-[#00d4aa] flex items-center">
                  <ArrowUp className="h-4 w-4 mr-1" />
                  +{actualStats.profitChange}% this month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Weekly ROI</CardTitle>
                <Percent className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{actualStats.weeklyROI}%</div>
                <p className="text-sm text-[#00d4aa] flex items-center">
                  <ArrowUp className="h-4 w-4 mr-1" />
                  vs {actualStats.monthlyROI}% monthly
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Live Opportunities</CardTitle>
                <Zap className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{actualStats.activeOpportunities}</div>
                <p className={`text-sm flex items-center ${actualStats.opportunitiesChange > 0 ? 'text-[#00d4aa]' : 'text-red-400'}`}>
                  {actualStats.opportunitiesChange > 0 ? 
                    <ArrowUp className="h-4 w-4 mr-1" /> : 
                    <ArrowDown className="h-4 w-4 mr-1" />
                  }
                  {Math.abs(actualStats.opportunitiesChange)}% vs yesterday
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Success Rate</CardTitle>
                <Shield className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{actualStats.successRate}%</div>
                <Progress value={actualStats.successRate} className="mt-2" />
                <p className="text-sm text-[#00d4aa] flex items-center mt-2">
                  <ArrowUp className="h-4 w-4 mr-1" />
                  +{actualStats.rateChange}% improvement
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Best Sport</CardTitle>
                <Activity className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{actualStats.bestSport}</div>
                <p className="text-sm text-[#00d4aa] flex items-center">
                  <Target className="h-4 w-4 mr-1" />
                  Highest ROI sport
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Dashboard Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/5 border-white/10">
              <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <BarChart3 className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="calculator" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Calculator className="h-4 w-4 mr-2" />
                ROI Calculator
              </TabsTrigger>
              <TabsTrigger value="opportunities" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Timer className="h-4 w-4 mr-2" />
                Live Opportunities
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <TrendingUp className="h-4 w-4 mr-2" />
                Performance
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Quick ROI Calculator */}
                <ROICalculator />
                
                {/* Performance Summary */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-[#00d4aa]" />
                      Performance Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="text-sm text-gray-400">Total Staked</div>
                        <div className="text-xl font-bold text-white">€{actualStats.totalStaked.toLocaleString()}</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm text-gray-400">Avg Stake</div>
                        <div className="text-xl font-bold text-white">€{actualStats.avgStake}</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="text-sm text-gray-400">Monthly ROI Progress</div>
                      <Progress value={(actualStats.monthlyROI / 25) * 100} className="h-3" />
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>0%</span>
                        <span>{actualStats.monthlyROI}%</span>
                        <span>25% (Target)</span>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 flex-1">
                        View Detailed Analytics
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="calculator" className="space-y-6">
              <ROICalculator />
            </TabsContent>

            <TabsContent value="opportunities" className="space-y-6">
              <LiveOpportunities />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">ROI Trend Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center py-8">
                        <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-400">Advanced analytics chart coming soon</p>
                        <p className="text-sm text-gray-500">Historical ROI performance and predictions</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Sport Performance Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {['Tennis', 'Football', 'Basketball', 'Hockey'].map((sport, index) => {
                        const performance = [4.2, 3.8, 3.1, 2.9][index]
                        return (
                          <div key={sport} className="flex items-center justify-between">
                            <span className="text-white">{sport}</span>
                            <div className="flex items-center gap-3">
                              <Progress value={performance * 20} className="h-2 w-24" />
                              <span className="text-[#00d4aa] font-medium w-12">{performance}%</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}