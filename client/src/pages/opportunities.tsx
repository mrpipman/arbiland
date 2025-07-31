import { useState, useEffect } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Clock, 
  Target, 
  TrendingUp, 
  DollarSign,
  Filter,
  AlertTriangle,
  Zap,
  Calculator,
  BarChart3,
  Activity,
  RefreshCw,
  ArrowUp,
  ArrowDown
} from 'lucide-react'

export default function Opportunities() {
  const [selectedOpportunity, setSelectedOpportunity] = useState<any>(null)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [filterMinProfit, setFilterMinProfit] = useState(2.0)
  const [selectedSport, setSelectedSport] = useState('all')

  // Realistic trading floor data
  const liveOpportunities = [
    {
      id: 1,
      sport: 'Football',
      event: 'Manchester City vs Chelsea',
      league: 'Premier League',
      profit: 2.4,
      stake: 850,
      bookmakers: ['Bet365', 'Pinnacle'],
      odds: [2.15, 1.98],
      countdown: 127, // minutes
      risk: 'low',
      confidence: 94,
      market: 'Match Winner',
      liquidity: 'high'
    },
    {
      id: 2,
      sport: 'Basketball',
      event: 'Boston Celtics vs Miami Heat',
      league: 'NBA',
      profit: 3.8,
      stake: 1200,
      bookmakers: ['FanDuel', 'DraftKings'],
      odds: [1.92, 2.10],
      countdown: 43, // minutes - urgent
      risk: 'medium',
      confidence: 87,
      market: 'Moneyline',
      liquidity: 'medium'
    },
    {
      id: 3,
      sport: 'Tennis',
      event: 'Novak Djokovic vs Carlos Alcaraz',
      league: 'ATP Masters',
      profit: 1.9,
      stake: 950,
      bookmakers: ['William Hill', 'Unibet'],
      odds: [2.25, 1.82],
      countdown: 285, // minutes
      risk: 'low',
      confidence: 96,
      market: 'Match Winner',
      liquidity: 'high'
    },
    {
      id: 4,
      sport: 'Football',
      event: 'Bayern Munich vs PSG',
      league: 'Champions League',
      profit: 4.2,
      stake: 1500,
      bookmakers: ['Betway', '1xBet'],
      odds: [2.05, 2.08],
      countdown: 18, // minutes - very urgent
      risk: 'high',
      confidence: 78,
      market: 'Both Teams to Score',
      liquidity: 'medium'
    },
    {
      id: 5,
      sport: 'Hockey',
      event: 'Toronto Maple Leafs vs Boston Bruins',
      league: 'NHL',
      profit: 2.7,
      stake: 750,
      bookmakers: ['BetMGM', 'Caesars'],
      odds: [1.88, 2.15],
      countdown: 156,
      risk: 'low',
      confidence: 91,
      market: 'Moneyline',
      liquidity: 'high'
    },
    {
      id: 6,
      sport: 'Basketball',
      event: 'Golden State Warriors vs LA Lakers',
      league: 'NBA',
      profit: 5.1,
      stake: 2000,
      bookmakers: ['PointsBet', 'BetRivers'],
      odds: [2.30, 1.75],
      countdown: 8, // minutes - critical
      risk: 'high',
      confidence: 82,
      market: 'Total Points Over/Under',
      liquidity: 'low'
    }
  ]

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-[#00d4aa] text-black'
      case 'medium': return 'bg-yellow-500 text-black'
      case 'high': return 'bg-red-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const getCountdownColor = (minutes: number) => {
    if (minutes < 15) return 'text-red-400'
    if (minutes < 60) return 'text-yellow-400'
    return 'text-[#00d4aa]'
  }

  const formatCountdown = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const handleExecuteTrade = (opportunity: any) => {
    setSelectedOpportunity(opportunity)
    alert(`Executing trade for ${opportunity.event} - Profit: €${(opportunity.stake * opportunity.profit / 100).toFixed(2)}`)
  }

  const filteredOpportunities = liveOpportunities.filter(opp => {
    if (selectedSport !== 'all' && opp.sport.toLowerCase() !== selectedSport) return false
    if (opp.profit < filterMinProfit) return false
    return true
  })

  // Live stats calculation
  const totalActiveOpportunities = filteredOpportunities.length
  const totalProfitAvailable = filteredOpportunities.reduce((sum, opp) => sum + (opp.stake * opp.profit / 100), 0)
  const averageROI = filteredOpportunities.reduce((sum, opp) => sum + opp.profit, 0) / filteredOpportunities.length
  const urgentOpportunities = filteredOpportunities.filter(opp => opp.countdown < 60).length

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Header Card - Dashboard Style */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Zap className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Speed Trading Floor
                    <Badge className="bg-[#00d4aa] text-black ml-3">LIVE</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    High-frequency arbitrage with millisecond execution and guaranteed profits
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00d4aa]">{totalActiveOpportunities}</div>
                    <div className="text-sm text-gray-400">Live Opportunities</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">€{totalProfitAvailable.toFixed(0)}</div>
                    <div className="text-sm text-gray-400">Total Profit Available</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#00d4aa] rounded-full animate-pulse"></div>
                    <span className="text-[#00d4aa] text-sm font-medium">REAL-TIME</span>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Smart Filter Bar */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <select 
                    value={selectedSport} 
                    onChange={(e) => setSelectedSport(e.target.value)}
                    className="bg-[#0B193D] border border-[#00d4aa]/30 text-white rounded-lg px-3 py-2 text-sm focus:border-[#00d4aa] focus:outline-none"
                  >
                    <option value="all" className="bg-[#0B193D] text-white">All Sports</option>
                    <option value="football" className="bg-[#0B193D] text-white">⚽ Football</option>
                    <option value="basketball" className="bg-[#0B193D] text-white">🏀 Basketball</option>
                    <option value="tennis" className="bg-[#0B193D] text-white">🎾 Tennis</option>
                    <option value="hockey" className="bg-[#0B193D] text-white">🏒 Hockey</option>
                  </select>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm">Min Profit %</span>
                    <input 
                      type="number" 
                      value={filterMinProfit} 
                      onChange={(e) => setFilterMinProfit(parseFloat(e.target.value))}
                      className="bg-white/10 border border-white/20 text-white rounded-lg px-3 py-2 w-20 text-sm"
                      step="0.1"
                      min="0"
                    />
                  </div>
                  
                  <Button variant="outline" className="border-white/20 text-white text-sm">
                    <Filter className="h-4 w-4 mr-2" />
                    AI Filter
                  </Button>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <RefreshCw className={`h-4 w-4 ${autoRefresh ? 'animate-spin text-[#00d4aa]' : 'text-gray-400'}`} />
                    <span className="text-sm text-gray-400">Auto-refresh</span>
                    <button 
                      onClick={() => setAutoRefresh(!autoRefresh)}
                      className={`w-10 h-5 rounded-full transition-colors ${autoRefresh ? 'bg-[#00d4aa]' : 'bg-gray-600'} relative`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${autoRefresh ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    </button>
                  </div>
                  
                  <div className="text-sm text-gray-400">
                    Updated: <span className="text-[#00d4aa]">2.3s ago</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Trading Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Trading Opportunities (2/3 width) */}
            <div className="lg:col-span-2 space-y-4">

              {/* Live Trading Opportunities */}
              {filteredOpportunities.map((opp) => (
                <Card key={opp.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:border-[#00d4aa]/60 transition-all cursor-pointer" onClick={() => setSelectedOpportunity(opp)}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <Badge className={`${getRiskColor(opp.risk)} font-medium`}>
                            {opp.risk.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                            {opp.sport}
                          </Badge>
                          <Badge variant="outline" className="border-gray-400 text-gray-300">
                            {opp.market}
                          </Badge>
                          <div className={`flex items-center ${getCountdownColor(opp.countdown)} font-mono font-bold`}>
                            <Clock className="h-4 w-4 mr-1" />
                            {formatCountdown(opp.countdown)}
                          </div>
                        </div>
                        
                        <h3 className="text-lg font-semibold text-white mb-1">{opp.event}</h3>
                        <p className="text-gray-400 text-sm mb-3">{opp.league}</p>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between bg-blue-500/20 px-3 py-2 rounded">
                              <span className="text-blue-300">{opp.bookmakers[0]}:</span>
                              <span className="text-white font-mono font-bold">{opp.odds[0]}</span>
                            </div>
                            <div className="flex items-center justify-between bg-orange-500/20 px-3 py-2 rounded">
                              <span className="text-orange-300">{opp.bookmakers[1]}:</span>
                              <span className="text-white font-mono font-bold">{opp.odds[1]}</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Stake:</span>
                              <span className="text-white font-medium">€{opp.stake}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Confidence:</span>
                              <span className="text-white">{opp.confidence}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Liquidity:</span>
                              <span className={`capitalize ${opp.liquidity === 'high' ? 'text-[#00d4aa]' : opp.liquidity === 'medium' ? 'text-yellow-400' : 'text-red-400'}`}>
                                {opp.liquidity}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="text-center mx-6">
                        <div className="text-3xl font-bold text-[#00d4aa] mb-1">
                          +{opp.profit}%
                        </div>
                        <div className="text-sm text-gray-400 mb-2">Profit Margin</div>
                        <div className="text-xl font-bold text-white">
                          €{(opp.stake * opp.profit / 100).toFixed(0)}
                        </div>
                        <div className="text-sm text-gray-400">Expected Profit</div>
                      </div>

                      <div className="text-right">
                        <Button 
                          className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 font-medium mb-3"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleExecuteTrade(opp)
                          }}
                        >
                          <Target className="h-4 w-4 mr-2" />
                          Execute Trade
                        </Button>
                        
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Risk Level:</span>
                            <span className={`font-medium ${opp.risk === 'low' ? 'text-[#00d4aa]' : opp.risk === 'medium' ? 'text-yellow-400' : 'text-red-400'}`}>
                              {opp.risk}
                            </span>
                          </div>
                          <Progress value={opp.confidence} className="w-24" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Right Column - Calculator & Performance Sidebar */}
            <div className="space-y-6">
              {/* Selected Opportunity Calculator */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-[#00d4aa]" />
                    Stake Calculator
                    {selectedOpportunity && (
                      <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa] ml-2">
                        {selectedOpportunity.sport}
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedOpportunity ? (
                    <div className="space-y-4">
                      <div className="bg-[#00d4aa]/20 p-3 rounded-lg border border-[#00d4aa]/30">
                        <div className="text-[#00d4aa] font-medium text-center text-sm">{selectedOpportunity.event}</div>
                        <div className="text-[#00d4aa]/80 text-xs text-center mt-1">{selectedOpportunity.market}</div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-sm text-gray-400">Total Stake</label>
                          <div className="bg-blue-500 px-3 py-2 rounded text-white font-medium">
                            €{selectedOpportunity.stake}
                          </div>
                        </div>
                        <div>
                          <label className="text-sm text-gray-400">Expected Profit</label>
                          <div className="text-[#00d4aa] font-bold text-lg">
                            €{(selectedOpportunity.stake * selectedOpportunity.profit / 100).toFixed(2)}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm bg-blue-500/20 p-2 rounded">
                          <span className="text-blue-300">{selectedOpportunity.bookmakers[0]}:</span>
                          <span className="text-white">€{(selectedOpportunity.stake * 0.6).toFixed(2)} @ {selectedOpportunity.odds[0]}</span>
                        </div>
                        <div className="flex justify-between text-sm bg-orange-500/20 p-2 rounded">
                          <span className="text-orange-300">{selectedOpportunity.bookmakers[1]}:</span>
                          <span className="text-white">€{(selectedOpportunity.stake * 0.4).toFixed(2)} @ {selectedOpportunity.odds[1]}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Total Return:</span>
                          <span className="text-white font-medium">
                            €{(selectedOpportunity.stake + selectedOpportunity.stake * selectedOpportunity.profit / 100).toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Profit Margin:</span>
                          <span className="text-[#00d4aa] font-bold">{selectedOpportunity.profit}%</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calculator className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                      <p className="text-gray-400 text-sm">Select an opportunity to calculate stakes</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Trading Performance */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-[#00d4aa]" />
                    Trading Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="bg-[#00d4aa]/20 p-3 rounded-lg">
                        <div className="text-2xl font-bold text-[#00d4aa]">{urgentOpportunities}</div>
                        <div className="text-xs text-gray-400">Urgent</div>
                      </div>
                      <div className="bg-blue-500/20 p-3 rounded-lg">
                        <div className="text-2xl font-bold text-blue-400">{totalActiveOpportunities}</div>
                        <div className="text-xs text-gray-400">Total</div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400 text-sm">Avg ROI:</span>
                        <span className="text-[#00d4aa] font-bold">{averageROI.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400 text-sm">Total Profit Available:</span>
                        <span className="text-white">€{totalProfitAvailable.toFixed(0)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400 text-sm">Market Response:</span>
                        <span className="text-[#00d4aa]">127ms</span>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-500/20 to-[#00d4aa]/20 p-3 rounded-lg">
                      <div className="text-white font-medium text-sm mb-1">Market Health</div>
                      <Progress value={96} className="mb-1" />
                      <div className="text-xs text-gray-400">All systems operational</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}