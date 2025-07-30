import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { useAuth } from '@/hooks/useAuth'
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Activity,
  ArrowUp,
  ArrowDown,
  Zap,
  Shield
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
    betsChange: 15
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
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Target className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Strategic Command Center
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Real-time portfolio intelligence and executive analytics
                  </p>
                </div>
                <Badge className="bg-[#00d4aa] text-black px-3 py-1">
                  {user?.plan?.toUpperCase() || 'PREMIUM'} PLAN
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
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

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Active Opportunities</CardTitle>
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

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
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

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Today's Bets</CardTitle>
                <Activity className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{actualStats.todayBets}</div>
                <p className="text-sm text-[#00d4aa] flex items-center">
                  <ArrowUp className="h-4 w-4 mr-1" />
                  +{actualStats.betsChange}% vs avg
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Live Opportunities */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-white flex items-center">
                <TrendingUp className="h-6 w-6 text-[#00d4aa] mr-2" />
                Live Arbitrage Opportunities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOpportunities.map((opp) => (
                  <div key={opp.id} className="flex items-center justify-between p-4 bg-black/20 rounded-lg border border-gray-700">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                          {opp.sport}
                        </Badge>
                        <h3 className="font-semibold text-white">{opp.match}</h3>
                      </div>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
                        <span>{opp.bookmakers.join(' vs ')}</span>
                        <span>Expires in {opp.expiry}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-[#00d4aa]">
                        +{opp.profit}%
                      </div>
                      <div className="text-sm text-gray-400">
                        €{opp.stake} stake
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}