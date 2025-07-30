import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Search, 
  Clock, 
  Target, 
  TrendingUp, 
  DollarSign,
  Calendar,
  Filter,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'

export default function Opportunities() {
  const [activeTab, setActiveTab] = useState('live')

  const mockOpportunities = [
    {
      id: 1,
      sport: 'Football',
      event: 'Liverpool vs Arsenal',
      league: 'Premier League',
      profit: 3.2,
      roi: 5.8,
      stake: 1000,
      bookmakers: ['Bet365', 'Pinnacle'],
      odds: [2.15, 1.89],
      expiry: '2h 15m',
      status: 'active',
      type: 'Back/Lay'
    },
    {
      id: 2,
      sport: 'Basketball',
      event: 'Lakers vs Warriors',
      league: 'NBA',
      profit: 2.8,
      roi: 4.2,
      stake: 800,
      bookmakers: ['Betfair', '1xBet'],
      odds: [1.95, 2.05],
      expiry: '45m',
      status: 'urgent',
      type: 'Arbitrage'
    },
    {
      id: 3,
      sport: 'Tennis',
      event: 'Djokovic vs Nadal',
      league: 'French Open',
      profit: 4.1,
      roi: 6.7,
      stake: 1200,
      bookmakers: ['William Hill', 'Unibet'],
      odds: [2.30, 1.75],
      expiry: '1h 30m',
      status: 'active',
      type: 'Sure Bet'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'urgent': return 'bg-red-600'
      case 'active': return 'bg-[#00d4aa]'
      case 'expired': return 'bg-gray-600'
      default: return 'bg-blue-600'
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
                    <Target className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Live Opportunities
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Real-time arbitrage opportunities with guaranteed profits
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">47</p>
                    <p className="text-sm text-gray-400">Active</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">€12,750</p>
                    <p className="text-sm text-gray-400">Total Profit</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Tabs Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="live" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Clock className="h-4 w-4 mr-2" />
                Live Feed
              </TabsTrigger>
              <TabsTrigger value="upcoming" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Calendar className="h-4 w-4 mr-2" />
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <TrendingUp className="h-4 w-4 mr-2" />
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="live" className="mt-6">
              <div className="grid gap-4">
                {mockOpportunities.map((opp) => (
                  <Card key={opp.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-[#00d4aa]/50 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Badge className={`${getStatusColor(opp.status)} text-white`}>
                              {opp.status.toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className="border-gray-600 text-gray-300">
                              {opp.sport}
                            </Badge>
                            <Badge variant="outline" className="border-gray-600 text-gray-300">
                              {opp.type}
                            </Badge>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-white mb-1">{opp.event}</h3>
                          <p className="text-gray-400 text-sm">{opp.league}</p>
                          
                          <div className="flex items-center space-x-4 mt-3 text-sm">
                            <div className="flex items-center text-gray-300">
                              <DollarSign className="h-4 w-4 mr-1" />
                              Stake: €{opp.stake}
                            </div>
                            <div className="flex items-center text-gray-300">
                              <Clock className="h-4 w-4 mr-1" />
                              Expires: {opp.expiry}
                            </div>
                          </div>
                        </div>

                        <div className="text-center mx-6">
                          <div className="text-2xl font-bold text-[#00d4aa]">€{opp.profit}</div>
                          <div className="text-sm text-gray-400">Profit</div>
                          <div className="text-lg font-semibold text-white">{opp.roi}%</div>
                          <div className="text-sm text-gray-400">ROI</div>
                        </div>

                        <div className="text-right">
                          <div className="mb-3">
                            <p className="text-sm text-gray-400 mb-1">Bookmakers</p>
                            <div className="space-y-1">
                              {opp.bookmakers.map((bm, idx) => (
                                <div key={idx} className="flex items-center justify-between bg-gray-800 px-3 py-1 rounded text-sm">
                                  <span className="text-white">{bm}</span>
                                  <span className="text-[#00d4aa] font-mono">{opp.odds[idx]}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                            Execute Trade
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="upcoming" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardContent className="p-12 text-center">
                  <Calendar className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">Upcoming Opportunities</h3>
                  <p className="text-gray-400">Pre-match arbitrage opportunities will appear here</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardContent className="p-12 text-center">
                  <TrendingUp className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">Trading History</h3>
                  <p className="text-gray-400">Your completed arbitrage trades and performance metrics</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">47</div>
                <div className="text-sm text-gray-400">Active Opportunities</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">€12,750</div>
                <div className="text-sm text-gray-400">Total Profit Available</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">5.2%</div>
                <div className="text-sm text-gray-400">Average ROI</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">12</div>
                <div className="text-sm text-gray-400">Urgent (less than 1h)</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}