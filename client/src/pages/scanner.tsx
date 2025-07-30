import { useState, useEffect } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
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
  Zap
} from 'lucide-react'

export default function Scanner() {
  const [isScanning, setIsScanning] = useState(true)
  const [scanInterval, setScanInterval] = useState(5)
  const [selectedSport, setSelectedSport] = useState('all')
  const [minProfit, setMinProfit] = useState('2.0')

  const scannerStats = {
    totalScanned: 1247,
    opportunitiesFound: 47,
    avgProfit: 3.8,
    lastScan: '2 seconds ago'
  }

  const recentOpportunities = [
    {
      id: 1,
      sport: 'Football',
      event: 'Real Madrid vs Barcelona',
      type: 'Pre-match',
      profit: 5.7,
      roi: 185.50,
      bookmakers: ['Bet365', 'Pinnacle'],
      detected: '3s ago',
      status: 'Active'
    },
    {
      id: 2,
      sport: 'Basketball',
      event: 'Lakers vs Warriors',
      type: 'Live',
      profit: 4.2,
      roi: 132.80,
      bookmakers: ['Betfair', 'William Hill'],
      detected: '8s ago',
      status: 'Active'
    },
    {
      id: 3,
      sport: 'Tennis',
      event: 'Djokovic vs Nadal',
      type: 'Pre-match',
      profit: 3.1,
      roi: 89.40,
      bookmakers: ['Betway', 'Unibet'],
      detected: '12s ago',
      status: 'Expired'
    }
  ]

  const scannerConfig = {
    sports: ['Football', 'Basketball', 'Tennis', 'Hockey', 'Baseball'],
    intervals: [2, 5, 10, 30],
    minProfits: ['1.0', '2.0', '3.0', '5.0']
  }

  const toggleScanning = () => {
    setIsScanning(!isScanning)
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
                    <Radar className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Opportunity Scanner
                    <Badge className="ml-3 bg-[#00d4aa] text-black text-xs">NEW</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Real-time arbitrage opportunity detection across 400+ bookmakers
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">{scannerStats.opportunitiesFound}</p>
                    <p className="text-sm text-gray-400">Opportunities Found</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{scannerStats.avgProfit}%</p>
                    <p className="text-sm text-gray-400">Avg Profit</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Scanner Controls */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white flex items-center">
                <Settings className="h-5 w-5 text-[#00d4aa] mr-2" />
                Scanner Controls
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Scanner Status</label>
                  <Button 
                    onClick={toggleScanning}
                    className={`w-full ${isScanning ? 'bg-red-600 hover:bg-red-700' : 'bg-[#00d4aa] hover:bg-[#00d4aa]/90 text-black'}`}
                  >
                    {isScanning ? (
                      <>
                        <Pause className="h-4 w-4 mr-2" />
                        Stop Scanning
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Start Scanning
                      </>
                    )}
                  </Button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Sport Filter</label>
                  <Select value={selectedSport} onValueChange={setSelectedSport}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sports</SelectItem>
                      {scannerConfig.sports.map((sport) => (
                        <SelectItem key={sport} value={sport.toLowerCase()}>{sport}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Scan Interval (s)</label>
                  <Select value={scanInterval.toString()} onValueChange={(value) => setScanInterval(Number(value))}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {scannerConfig.intervals.map((interval) => (
                        <SelectItem key={interval} value={interval.toString()}>{interval}s</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Min Profit (%)</label>
                  <Select value={minProfit} onValueChange={setMinProfit}>
                    <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {scannerConfig.minProfits.map((profit) => (
                        <SelectItem key={profit} value={profit}>{profit}%</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Button variant="outline" className="w-full border-gray-600">
                    <Filter className="h-4 w-4 mr-2" />
                    Advanced
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Scanner Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{scannerStats.totalScanned}</div>
                <div className="text-sm text-gray-400">Markets Scanned</div>
                <div className="text-xs text-gray-500 mt-1">Last 24h</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{scannerStats.opportunitiesFound}</div>
                <div className="text-sm text-gray-400">Opportunities Found</div>
                <div className="text-xs text-gray-500 mt-1">Active now</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Zap className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{scannerStats.avgProfit}%</div>
                <div className="text-sm text-gray-400">Average Profit</div>
                <div className="text-xs text-gray-500 mt-1">Per opportunity</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">
                  {isScanning ? (
                    <span className="text-[#00d4aa]">Live</span>
                  ) : (
                    <span className="text-red-500">Stopped</span>
                  )}
                </div>
                <div className="text-sm text-gray-400">Scanner Status</div>
                <div className="text-xs text-gray-500 mt-1">{scannerStats.lastScan}</div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Opportunities */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-white">Recent Opportunities</CardTitle>
                <Badge className="bg-[#00d4aa] text-black text-xs">
                  {recentOpportunities.filter(opp => opp.status === 'Active').length} Active
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOpportunities.map((opportunity) => (
                  <div key={opportunity.id} className="p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4">
                        <div className="flex flex-col">
                          <h3 className="font-semibold text-white">{opportunity.event}</h3>
                          <div className="flex items-center space-x-2 text-sm text-gray-400">
                            <span>{opportunity.sport}</span>
                            <span>•</span>
                            <span>{opportunity.type}</span>
                            <span>•</span>
                            <span>Detected {opportunity.detected}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Badge className={`${
                          opportunity.type === 'Live' ? 'bg-orange-600' : 'bg-blue-600'
                        } text-white text-xs`}>
                          {opportunity.type}
                        </Badge>
                        <Badge className={`${
                          opportunity.status === 'Active' ? 'bg-green-600' : 'bg-gray-600'
                        } text-white text-xs`}>
                          {opportunity.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400">Profit Margin</p>
                        <p className="text-[#00d4aa] font-semibold">{opportunity.profit}%</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Expected ROI</p>
                        <p className="text-white font-semibold">€{opportunity.roi}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Bookmakers</p>
                        <p className="text-white text-xs">{opportunity.bookmakers.join(' vs ')}</p>
                      </div>
                      <div className="flex justify-end">
                        <Button 
                          size="sm" 
                          className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90"
                          disabled={opportunity.status === 'Expired'}
                        >
                          {opportunity.status === 'Active' ? 'Execute' : 'Expired'}
                        </Button>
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