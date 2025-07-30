import { useState, useEffect } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Radar, 
  Play, 
  Pause,
  Settings,
  Filter,
  TrendingUp,
  Clock,
  Target,
  Zap,
  Users,
  BarChart3
} from 'lucide-react'

export default function Scanner() {
  const [isScanning, setIsScanning] = useState(true)
  const [scanInterval, setScanInterval] = useState(5)
  const [selectedSport, setSelectedSport] = useState('all')
  const [minProfit, setMinProfit] = useState('2.0')

  const mockOpportunities = [
    {
      id: 1,
      sport: 'Football',
      match: 'Manchester United vs Liverpool',
      type: 'Pre-match',
      profit: 4.2,
      stake: 1000,
      bookmaker1: 'Bet365',
      odds1: 1.90,
      bookmaker2: 'Pinnacle',
      odds2: 2.15,
      timeLeft: '2h 15m',
      confidence: 98
    },
    {
      id: 2,
      sport: 'Basketball',
      match: 'Lakers vs Warriors',
      type: 'Live',
      profit: 3.8,
      stake: 1500,
      bookmaker1: 'FanDuel',
      odds1: 1.90,
      bookmaker2: 'FanDuel',
      odds2: 2.20,
      timeLeft: '4h 30m',
      confidence: 92
    }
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
                    <Radar className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Opportunity Scanner <Badge className="bg-[#00d4aa] text-black ml-2">NEW</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Real-time arbitrage opportunity detection across 400+ bookmakers
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">47</p>
                    <p className="text-sm text-gray-400">Active Opportunities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">2,847</p>
                    <p className="text-sm text-gray-400">Markets Scanned</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="space-y-8">
            <Tabs defaultValue="live" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-gray-900/50 border-gray-700">
                <TabsTrigger value="live" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Live Scanner</TabsTrigger>
                <TabsTrigger value="opportunities" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Opportunities</TabsTrigger>
                <TabsTrigger value="settings" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Settings</TabsTrigger>
                <TabsTrigger value="history" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">History</TabsTrigger>
              </TabsList>

              <TabsContent value="live" className="space-y-6">
                {/* Scanner Status Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-white">Active Opportunities</CardTitle>
                      <Target className="h-4 w-4 text-[#00d4aa]" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-white">47</div>
                      <p className="text-xs text-gray-300">+12 from last hour</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-white">Markets Scanned</CardTitle>
                      <Radar className="h-4 w-4 text-[#00d4aa]" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-white">2,847</div>
                      <p className="text-xs text-gray-300">Last 5 minutes</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-white">Avg Profit</CardTitle>
                      <TrendingUp className="h-4 w-4 text-[#00d4aa]" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-white">3.2%</div>
                      <p className="text-xs text-gray-300">Per opportunity</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-white">Scanner Status</CardTitle>
                      <Zap className="h-4 w-4 text-[#00d4aa]" />
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2">
                        <div className="text-2xl font-bold text-[#00d4aa]">LIVE</div>
                        <div className="h-2 w-2 bg-[#00d4aa] rounded-full animate-pulse"></div>
                      </div>
                      <p className="text-xs text-gray-300">Running continuously</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Live Opportunities List */}
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Live Opportunities</CardTitle>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsScanning(!isScanning)}
                          className="border-[#00d4aa] text-[#00d4aa] hover:bg-[#00d4aa] hover:text-black"
                        >
                          {isScanning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                          {isScanning ? 'Pause' : 'Start'}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockOpportunities.map((opp) => (
                        <div key={opp.id} className="p-4 border border-gray-700 rounded-lg bg-gray-800/50">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <Badge className="bg-[#00d4aa] text-black">
                                {opp.profit}% Profit
                              </Badge>
                              <Badge variant="outline" className="border-gray-600 text-gray-300">
                                {opp.type}
                              </Badge>
                              <Badge variant="outline" className="border-gray-600 text-gray-300">
                                {opp.sport}
                              </Badge>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-400">{opp.timeLeft} left</p>
                              <p className="text-xs text-gray-500">Confidence: {opp.confidence}%</p>
                            </div>
                          </div>
                          
                          <h3 className="font-medium text-white mb-2">{opp.match}</h3>
                          
                          <div className="grid md:grid-cols-2 gap-4 text-sm">
                            <div className="flex justify-between items-center p-2 bg-gray-700/50 rounded">
                              <span className="text-gray-300">{opp.bookmaker1}</span>
                              <span className="font-bold text-white">{opp.odds1}</span>
                            </div>
                            <div className="flex justify-between items-center p-2 bg-gray-700/50 rounded">
                              <span className="text-gray-300">{opp.bookmaker2}</span>
                              <span className="font-bold text-white">{opp.odds2}</span>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-700">
                            <div>
                              <p className="text-sm text-gray-400">Recommended Stake</p>
                              <p className="font-bold text-white">€{opp.stake}</p>
                            </div>
                            <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                              Execute Trade
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="opportunities" className="space-y-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">All Opportunities</CardTitle>
                    <CardDescription className="text-gray-300">
                      Complete list of detected arbitrage opportunities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-400">47 opportunities found</p>
                      <p className="text-sm text-gray-500">Use filters to refine results</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="space-y-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Scanner Settings</CardTitle>
                    <CardDescription className="text-gray-300">
                      Configure your scanning preferences and filters
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label className="text-white">Scan Interval (seconds)</Label>
                        <Select value={scanInterval.toString()} onValueChange={(value) => setScanInterval(parseInt(value))}>
                          <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 second</SelectItem>
                            <SelectItem value="5">5 seconds</SelectItem>
                            <SelectItem value="10">10 seconds</SelectItem>
                            <SelectItem value="30">30 seconds</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-white">Sport Filter</Label>
                        <Select value={selectedSport} onValueChange={setSelectedSport}>
                          <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Sports</SelectItem>
                            <SelectItem value="football">Football</SelectItem>
                            <SelectItem value="basketball">Basketball</SelectItem>
                            <SelectItem value="tennis">Tennis</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-white">Min Profit (%)</Label>
                        <Input 
                          className="bg-gray-800 border-gray-700 text-white" 
                          value={minProfit}
                          onChange={(e) => setMinProfit(e.target.value)}
                          placeholder="2.0" 
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-white">Max Stake (€)</Label>
                        <Input className="bg-gray-800 border-gray-700 text-white" placeholder="1000" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history" className="space-y-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Scanner History</CardTitle>
                    <CardDescription className="text-gray-300">
                      Historical performance and opportunity analytics
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-400">Scanner history will appear here</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}