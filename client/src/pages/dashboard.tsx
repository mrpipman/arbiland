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
  Percent,
  Clock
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

          {/* Betting Sections with Integrated Calculators */}
          <div className="space-y-8">
            
            {/* Pre-Match Opportunities */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-[#00d4aa]" />
                    Pre-Match Opportunities
                    <Badge className="bg-blue-500 text-white">12 Available</Badge>
                  </div>
                  <Button variant="outline" className="border-white/20 text-white text-sm">
                    <Calculator className="h-4 w-4 mr-2" />
                    Open Calculator
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                  {/* Pre-match opportunities */}
                  {[
                    { match: 'Liverpool vs Arsenal', sport: 'Football', profit: 3.2, stake: 1000, bookmakers: ['Bet365', 'Pinnacle'], expiry: '2h 15m' },
                    { match: 'Milan vs Inter', sport: 'Football', profit: 2.8, stake: 800, bookmakers: ['Betfair', 'William Hill'], expiry: '4h 30m' },
                    { match: 'Barcelona vs Real Madrid', sport: 'Football', profit: 4.1, stake: 1200, bookmakers: ['1xBet', 'Unibet'], expiry: '6h 45m' }
                  ].map((opp, index) => (
                    <div key={index} className="p-4 bg-gray-900/30 rounded-lg border border-white/10 hover:border-[#00d4aa]/50 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="border-blue-500 text-blue-400">
                          {opp.sport}
                        </Badge>
                        <div className="text-[#00d4aa] font-bold">+{opp.profit}%</div>
                      </div>
                      <h3 className="font-medium text-white mb-2">{opp.match}</h3>
                      <div className="text-sm text-gray-400 mb-3">
                        <div>Stake: €{opp.stake}</div>
                        <div>{opp.bookmakers.join(' vs ')}</div>
                        <div>Expires: {opp.expiry}</div>
                      </div>
                      <Button className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90" size="sm">
                        <Calculator className="h-4 w-4 mr-2" />
                        Calculate
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Live In-Play Opportunities */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-red-500" />
                    Live In-Play Opportunities
                    <Badge className="bg-red-500 text-white animate-pulse">LIVE</Badge>
                  </div>
                  <Button variant="outline" className="border-white/20 text-white text-sm">
                    <Calculator className="h-4 w-4 mr-2" />
                    Open Calculator
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                  {/* Live opportunities */}
                  {[
                    { match: 'Lakers vs Warriors', sport: 'Basketball', profit: 5.2, stake: 600, bookmakers: ['Betfair', '1xBet'], expiry: '15m', live: true },
                    { match: 'Rangers vs Bruins', sport: 'Hockey', profit: 6.1, stake: 900, bookmakers: ['Betway', 'Pinnacle'], expiry: '8m', live: true },
                    { match: 'Djokovic vs Nadal', sport: 'Tennis', profit: 4.8, stake: 1100, bookmakers: ['William Hill', 'Unibet'], expiry: '25m', live: true }
                  ].map((opp, index) => (
                    <div key={index} className="p-4 bg-red-500/10 rounded-lg border border-red-500/30 hover:border-red-500/60 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="border-red-500 text-red-400">
                          {opp.sport} LIVE
                        </Badge>
                        <div className="text-red-400 font-bold">+{opp.profit}%</div>
                      </div>
                      <h3 className="font-medium text-white mb-2">{opp.match}</h3>
                      <div className="text-sm text-gray-400 mb-3">
                        <div>Stake: €{opp.stake}</div>
                        <div>{opp.bookmakers.join(' vs ')}</div>
                        <div className="text-red-400 font-medium">Expires: {opp.expiry}</div>
                      </div>
                      <Button className="w-full bg-red-500 text-white hover:bg-red-600" size="sm">
                        <Zap className="h-4 w-4 mr-2" />
                        Calculate Now
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Hidden Bets (Value Opportunities) */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-yellow-500" />
                    Hidden Bets (Value Opportunities)
                    <Badge className="bg-yellow-500 text-black">8 Hidden</Badge>
                  </div>
                  <Button variant="outline" className="border-white/20 text-white text-sm">
                    <Calculator className="h-4 w-4 mr-2" />
                    Open Calculator
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                  {/* Hidden value bets */}
                  {[
                    { match: 'Chelsea vs Manchester City', sport: 'Football', profit: 7.3, stake: 500, bookmakers: ['Bet365', 'Betfair'], expiry: '1h 20m', value: 'Over 2.5 Goals' },
                    { match: 'Warriors vs Celtics', sport: 'Basketball', profit: 8.1, stake: 750, bookmakers: ['1xBet', 'William Hill'], expiry: '3h 45m', value: 'Total Points Over' },
                    { match: 'Federer vs Murray', sport: 'Tennis', profit: 6.9, stake: 650, bookmakers: ['Pinnacle', 'Unibet'], expiry: '2h 10m', value: 'Set Handicap' }
                  ].map((opp, index) => (
                    <div key={index} className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/30 hover:border-yellow-500/60 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="border-yellow-500 text-yellow-400">
                          {opp.sport} VALUE
                        </Badge>
                        <div className="text-yellow-400 font-bold">+{opp.profit}%</div>
                      </div>
                      <h3 className="font-medium text-white mb-1">{opp.match}</h3>
                      <div className="text-sm text-yellow-400 mb-2">{opp.value}</div>
                      <div className="text-sm text-gray-400 mb-3">
                        <div>Stake: €{opp.stake}</div>
                        <div>{opp.bookmakers.join(' vs ')}</div>
                        <div>Expires: {opp.expiry}</div>
                      </div>
                      <Button className="w-full bg-yellow-500 text-black hover:bg-yellow-600" size="sm">
                        <Shield className="h-4 w-4 mr-2" />
                        Calculate Value
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Summary Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ROICalculator />
              
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-[#00d4aa]" />
                    Today's Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-400">12</div>
                      <div className="text-xs text-gray-400">Pre-Match</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-400">3</div>
                      <div className="text-xs text-gray-400">Live</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-yellow-400">8</div>
                      <div className="text-xs text-gray-400">Hidden</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Today's Profit:</span>
                      <span className="text-[#00d4aa] font-bold">€{actualStats.profitToday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Opportunities Taken:</span>
                      <span className="text-white">{actualStats.todayBets}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Success Rate:</span>
                      <span className="text-white">{actualStats.successRate}%</span>
                    </div>
                  </div>

                  <Button className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    View Full Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}