import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  PieChart, 
  TrendingUp, 
  DollarSign,
  Calendar,
  Target,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Filter
} from 'lucide-react'

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('overview')

  const portfolioStats = {
    totalBalance: 47850.00,
    totalProfit: 12750.50,
    totalBets: 847,
    winRate: 94.2,
    avgReturn: 3.8,
    monthlyGrowth: 18.5
  }

  const recentTrades = [
    {
      id: 1,
      date: '2024-01-30',
      time: '14:30',
      sport: 'Football',
      event: 'Real Madrid vs Barcelona',
      type: 'Pre-match',
      stake: 1500.00,
      profit: 85.50,
      roi: 5.7,
      status: 'Won',
      bookmakers: ['Bet365', 'Pinnacle']
    },
    {
      id: 2,
      date: '2024-01-30',
      time: '12:15',
      sport: 'Basketball',
      event: 'Lakers vs Warriors',
      type: 'Live',
      stake: 2200.00,
      profit: 132.00,
      roi: 6.0,
      status: 'Won',
      bookmakers: ['Betfair', 'William Hill']
    },
    {
      id: 3,
      date: '2024-01-29',
      time: '19:45',
      sport: 'Tennis',
      event: 'Djokovic vs Nadal',
      type: 'Pre-match',
      stake: 850.00,
      profit: -25.50,
      roi: -3.0,
      status: 'Lost',
      bookmakers: ['Betway', 'Unibet']
    }
  ]

  const monthlyPerformance = [
    { month: 'Jan', profit: 3250, bets: 127 },
    { month: 'Feb', profit: 2890, bets: 95 },
    { month: 'Mar', profit: 4150, bets: 156 },
    { month: 'Apr', profit: 2460, bets: 89 }
  ]

  const sportBreakdown = [
    { sport: 'Football', profit: 4580, percentage: 36, bets: 312 },
    { sport: 'Basketball', profit: 3240, percentage: 25, bets: 198 },
    { sport: 'Tennis', profit: 2890, percentage: 23, bets: 156 },
    { sport: 'Hockey', profit: 1340, percentage: 11, bets: 89 },
    { sport: 'Baseball', profit: 700, percentage: 5, bets: 92 }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Won': return 'bg-green-600'
      case 'Lost': return 'bg-red-600'
      case 'Pending': return 'bg-yellow-600'
      default: return 'bg-gray-600'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Live': return 'bg-orange-600'
      case 'Pre-match': return 'bg-blue-600'
      default: return 'bg-gray-600'
    }
  }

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
                    <PieChart className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Portfolio Tracker
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Track your betting performance, analyze profits, and optimize your trading strategy
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">€{portfolioStats.totalBalance.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">Total Balance</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">€{portfolioStats.totalProfit.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">Total Profit</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Portfolio Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">€{portfolioStats.totalProfit.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Total Profit</div>
                <div className="flex items-center justify-center mt-1">
                  <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-green-500 text-xs">+{portfolioStats.monthlyGrowth}% this month</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{portfolioStats.totalBets}</div>
                <div className="text-sm text-gray-400">Total Bets</div>
                <div className="text-xs text-gray-500 mt-1">{portfolioStats.winRate}% Win Rate</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{portfolioStats.avgReturn}%</div>
                <div className="text-sm text-gray-400">Avg Return</div>
                <div className="text-xs text-gray-500 mt-1">Per trade</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Activity className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{portfolioStats.winRate}%</div>
                <div className="text-sm text-gray-400">Win Rate</div>
                <div className="text-xs text-gray-500 mt-1">Success ratio</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <PieChart className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="trades" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Activity className="h-4 w-4 mr-2" />
                Recent Trades
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <TrendingUp className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Monthly Performance */}
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Monthly Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {monthlyPerformance.map((month, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="bg-[#00d4aa] p-2 rounded-full">
                              <Calendar className="h-4 w-4 text-black" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-white">{month.month} 2024</h3>
                              <p className="text-sm text-gray-400">{month.bets} trades executed</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-[#00d4aa]">
                              €{month.profit.toLocaleString()}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-green-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Sport Breakdown */}
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Profit by Sport</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {sportBreakdown.map((sport, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <span className="font-semibold text-white">{sport.sport}</span>
                              <span className="text-sm text-gray-400">({sport.bets} bets)</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-semibold text-[#00d4aa]">
                                €{sport.profit.toLocaleString()}
                              </span>
                              <span className="text-xs text-gray-400">
                                {sport.percentage}%
                              </span>
                            </div>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-[#00d4aa] h-2 rounded-full" 
                              style={{ width: `${sport.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trades" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold text-white">Recent Trades</CardTitle>
                    <Button variant="outline" className="border-gray-600">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentTrades.map((trade) => (
                      <div key={trade.id} className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-4">
                            <div className="flex flex-col">
                              <h3 className="font-semibold text-white">{trade.event}</h3>
                              <div className="flex items-center space-x-2 text-sm text-gray-400">
                                <span>{trade.sport}</span>
                                <span>•</span>
                                <span>{trade.date} at {trade.time}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Badge className={`${getTypeColor(trade.type)} text-white text-xs`}>
                              {trade.type}
                            </Badge>
                            <Badge className={`${getStatusColor(trade.status)} text-white text-xs`}>
                              {trade.status}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-400">Stake</p>
                            <p className="text-white font-semibold">€{trade.stake.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Profit</p>
                            <p className={`font-semibold ${
                              trade.profit > 0 ? 'text-green-500' : 'text-red-500'
                            }`}>
                              {trade.profit > 0 ? '+' : ''}€{Math.abs(trade.profit).toFixed(2)}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400">ROI</p>
                            <p className={`font-semibold ${
                              trade.roi > 0 ? 'text-green-500' : 'text-red-500'
                            }`}>
                              {trade.roi > 0 ? '+' : ''}{trade.roi}%
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400">Bookmakers</p>
                            <p className="text-white text-xs">{trade.bookmakers.join(', ')}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-300">Best Month</span>
                        <span className="text-[#00d4aa] font-semibold">March (+€4,150)</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-300">Largest Win</span>
                        <span className="text-green-500 font-semibold">+€285.50</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-300">Win Streak</span>
                        <span className="text-white font-semibold">23 trades</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-300">Avg Trade Size</span>
                        <span className="text-white font-semibold">€1,247</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Risk Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-300">Sharpe Ratio</span>
                        <span className="text-[#00d4aa] font-semibold">2.47</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-300">Max Drawdown</span>
                        <span className="text-yellow-500 font-semibold">-€485.20</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-300">Volatility</span>
                        <span className="text-white font-semibold">12.3%</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-300">Risk Score</span>
                        <span className="text-green-500 font-semibold">Low</span>
                      </div>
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