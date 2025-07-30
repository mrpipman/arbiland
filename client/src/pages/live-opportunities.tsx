import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Zap, Clock, TrendingUp, Target } from 'lucide-react'

const mockOpportunities = [
  {
    id: 1,
    sport: 'Football',
    match: 'Liverpool vs Arsenal',
    profit: 3.2,
    stake: 1000,
    bookmakers: ['Bet365', 'Pinnacle'],
    expiry: '2h 15m',
    odds: [2.10, 1.95]
  },
  {
    id: 2,
    sport: 'Basketball', 
    match: 'Lakers vs Warriors',
    profit: 2.8,
    stake: 800,
    bookmakers: ['Betfair', '1xBet'],
    expiry: '45m',
    odds: [1.85, 2.15]
  }
]

export default function LiveOpportunities() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Zap className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Speed Trading Floor
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    High-frequency arbitrage with millisecond execution
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#00d4aa] rounded-full animate-pulse"></div>
                  <span className="text-[#00d4aa] text-sm">LIVE</span>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="space-y-4">
            {mockOpportunities.map((opp) => (
              <Card key={opp.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-[#00d4aa]/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                          {opp.sport}
                        </Badge>
                        <h3 className="text-lg font-semibold text-white">{opp.match}</h3>
                        <div className="flex items-center text-red-400">
                          <Clock className="h-4 w-4 mr-1" />
                          <span className="text-sm">{opp.expiry}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6 text-sm text-gray-400">
                        <span>{opp.bookmakers[0]}: {opp.odds[0]}</span>
                        <span>{opp.bookmakers[1]}: {opp.odds[1]}</span>
                        <span>Stake: €{opp.stake}</span>
                      </div>
                    </div>
                    <div className="text-right mr-6">
                      <div className="text-2xl font-bold text-[#00d4aa] mb-1">
                        +{opp.profit}%
                      </div>
                      <div className="text-sm text-gray-400">
                        €{Math.round(opp.stake * opp.profit / 100)} profit
                      </div>
                    </div>
                    <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                      <Target className="h-4 w-4 mr-2" />
                      Execute
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">23</div>
                <div className="text-sm text-gray-400">Live Opportunities</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-white">2.8%</div>
                <div className="text-sm text-gray-400">Avg Profit</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-white">127ms</div>
                <div className="text-sm text-gray-400">Avg Response</div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-[#00d4aa]">94.2%</div>
                <div className="text-sm text-gray-400">Success Rate</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}