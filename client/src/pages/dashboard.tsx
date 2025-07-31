import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
  Shield,
  BarChart3,
  Calculator,
  Timer,
  Percent,
  Clock,
  Filter
} from 'lucide-react'

export default function Dashboard() {
  const { user, plan, isAdmin } = useAuth()
  const [activeSection, setActiveSection] = useState<'pre-match' | 'live' | 'hidden'>('pre-match')
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  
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

  const toggleCalculator = (index: number) => {
    setExpandedEvent(expandedEvent === index ? null : index)
  }

  const handlePlaceAllBets = () => {
    alert(`Placing all bets for ${activeSection} section!`)
  }

  const handlePlaceBet = (event: any) => {
    alert(`Placing bet for ${event.match}!`)
  }

  const handleAIFilter = () => {
    alert('AI Filter activated! Showing high-confidence opportunities only.')
  }

  const handleOpenCalculator = () => {
    alert('Opening advanced calculator with risk management tools.')
  }

  const handleViewFullAnalytics = () => {
    alert('Opening full analytics dashboard with detailed performance metrics.')
  }

  const handleEventClick = (event: any) => {
    setSelectedEvent(event)
    // Auto-expand calculator for selected event
    if (expandedEvent !== null) {
      setExpandedEvent(null)
    }
  }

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

          {/* Three-Section Betting Dashboard */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="h-5 w-5 text-[#00d4aa]" />
                Profit Opportunities Center
                <Badge className="bg-[#00d4aa] text-black ml-2">LIVE</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Three-Section Bar - Increased Height by 25% */}
              <div className="grid grid-cols-3 gap-0 mb-4">
                <button 
                  className={`py-2 px-4 text-center transition-all border-b-2 ${
                    activeSection === 'pre-match' 
                      ? 'bg-[#00d4aa]/20 border-[#00d4aa] text-[#00d4aa]' 
                      : 'bg-gray-900/30 border-gray-600 text-gray-400 hover:bg-gray-800/50'
                  }`}
                  onClick={() => setActiveSection('pre-match')}
                >
                  <div className="font-medium">Pre-match</div>
                </button>
                <button 
                  className={`py-2 px-4 text-center transition-all border-b-2 ${
                    activeSection === 'live' 
                      ? 'bg-[#00d4aa]/20 border-[#00d4aa] text-[#00d4aa]' 
                      : 'bg-gray-900/30 border-gray-600 text-gray-400 hover:bg-gray-800/50'
                  }`}
                  onClick={() => setActiveSection('live')}
                >
                  <div className="font-medium">Live (in-play)</div>
                </button>
                <button 
                  className={`py-2 px-4 text-center transition-all border-b-2 ${
                    activeSection === 'hidden' 
                      ? 'bg-[#00d4aa]/20 border-[#00d4aa] text-[#00d4aa]' 
                      : 'bg-gray-900/30 border-gray-600 text-gray-400 hover:bg-gray-800/50'
                  }`}
                  onClick={() => setActiveSection('hidden')}
                >
                  <div className="font-medium">Hidden Bets</div>
                </button>
              </div>

              {/* Filters Row */}
              <div className="flex items-center gap-4 mb-6">
                <select className="bg-[#0B193D] border border-[#00d4aa]/30 text-white rounded-lg px-3 py-2 text-sm focus:border-[#00d4aa] focus:outline-none">
                  <option className="bg-[#0B193D] text-white">All Sports</option>
                  <option className="bg-[#0B193D] text-white">⚽ Football</option>
                  <option className="bg-[#0B193D] text-white">🏀 Basketball</option>
                  <option className="bg-[#0B193D] text-white">🎾 Tennis</option>
                  <option className="bg-[#0B193D] text-white">🏒 Hockey</option>
                  <option className="bg-[#0B193D] text-white">⚾ Baseball</option>
                  <option className="bg-[#0B193D] text-white">🏈 American Football</option>
                </select>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-sm">Min EV %</span>
                  <input 
                    type="number" 
                    defaultValue="70" 
                    className="bg-white/10 border border-white/20 text-white rounded-lg px-3 py-2 w-20 text-sm"
                  />
                </div>
                <Button variant="outline" className="border-white/20 text-white text-sm" onClick={handleAIFilter}>
                  <Filter className="h-4 w-4 mr-2" />
                  AI Filter
                </Button>
                <Button 
                  className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 text-sm"
                  onClick={handlePlaceAllBets}
                >
                  Place all bets
                </Button>
                <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 text-sm ml-auto" onClick={handleOpenCalculator}>
                  <Calculator className="h-4 w-4 mr-2" />
                  Open Calculator
                </Button>
              </div>

              {/* Dynamic Content Based on Active Section */}
              <div className="space-y-4">
                {activeSection === 'pre-match' && (
                  <>
                    {[
                      { match: 'Liverpool vs Arsenal', sport: 'Football', profit: 3.2, stake: 1000, bookmakers: ['Bet365', 'Pinnacle'], expiry: '2h 15m', odds: '2.10 vs 2.05' },
                      { match: 'Milan vs Inter', sport: 'Football', profit: 2.8, stake: 800, bookmakers: ['Betfair', 'William Hill'], expiry: '4h 30m', odds: '1.95 vs 2.15' },
                      { match: 'Barcelona vs Real Madrid', sport: 'Football', profit: 4.1, stake: 1200, bookmakers: ['1xBet', 'Unibet'], expiry: '6h 45m', odds: '2.25 vs 1.98' },
                      { match: 'Bayern vs Dortmund', sport: 'Football', profit: 3.7, stake: 950, bookmakers: ['Bet365', 'Betway'], expiry: '8h 15m', odds: '2.05 vs 2.08' }
                    ].map((opp, index) => (
                      <div key={index} className="p-4 bg-[#00d4aa]/10 rounded-lg border border-[#00d4aa]/30 hover:border-[#00d4aa]/60 transition-all cursor-pointer" onClick={() => handleEventClick(opp)}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                              {opp.sport}
                            </Badge>
                            <h3 className="font-medium text-white">{opp.match}</h3>
                            <div className="text-[#00d4aa] font-bold">+{opp.profit}%</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="bg-blue-500 px-3 py-1 rounded text-white text-sm font-medium">
                              {opp.bookmakers[0]}: {opp.odds.split(' vs ')[0]}
                            </div>
                            <div className="bg-orange-500 px-3 py-1 rounded text-white text-sm font-medium">
                              {opp.bookmakers[1]}: {opp.odds.split(' vs ')[1]}
                            </div>
                            <Button 
                              className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 text-sm px-3 py-1 h-auto"
                              onClick={() => handlePlaceBet(opp)}
                            >
                              Place bet
                            </Button>
                            <div 
                              className="bg-[#00d4aa] px-3 py-1 rounded text-black text-sm font-medium cursor-pointer hover:bg-[#00d4aa]/90 transition-colors"
                              onClick={() => toggleCalculator(index)}
                            >
                              Calculator
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-400 grid grid-cols-4 gap-4">
                          <div>Stake: €{opp.stake}</div>
                          <div>{opp.bookmakers.join(' vs ')}</div>
                          <div>Expires: {opp.expiry}</div>
                          <div>ROI: {opp.profit}%</div>
                        </div>
                        
                        {/* Expanded Calculator Section */}
                        {expandedEvent === index && (
                          <div className="mt-4 pt-4 border-t border-[#00d4aa]/30">
                            <div className="grid grid-cols-2 gap-6">
                              {/* Stake Calculator */}
                              <div className="bg-[#00d4aa]/20 p-4 rounded-lg border border-[#00d4aa]/40">
                                <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                                  <Calculator className="h-4 w-4" />
                                  Stake Calculator
                                </h4>
                                <div className="space-y-3">
                                  <div>
                                    <label className="text-sm text-gray-400">Total Stake</label>
                                    <div className="text-[#00d4aa] font-bold text-lg">€{opp.stake}</div>
                                  </div>
                                  <div className="space-y-2">
                                    {opp.bookmakers.map((bookmaker: string, bmIndex: number) => {
                                      const stakes = [opp.stake * 0.65, opp.stake * 0.35]
                                      const odds = opp.odds.split(' vs ')
                                      return (
                                        <div key={bmIndex} className="flex justify-between text-sm bg-[#00d4aa]/20 p-2 rounded">
                                          <span className="text-white">{bookmaker}:</span>
                                          <span className="text-[#00d4aa]">€{stakes[bmIndex].toFixed(2)}</span>
                                        </div>
                                      )
                                    })}
                                  </div>
                                </div>
                              </div>

                              {/* Profit Summary */}
                              <div className="bg-[#00d4aa]/20 p-4 rounded-lg border border-[#00d4aa]/40">
                                <h4 className="text-white font-medium mb-3">Profit Summary</h4>
                                <div className="space-y-3">
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Total Stake:</span>
                                      <span className="text-white">€{opp.stake}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Expected Profit:</span>
                                      <span className="text-[#00d4aa] font-bold">€{(opp.stake * opp.profit / 100).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Total Return:</span>
                                      <span className="text-white font-medium">€{(opp.stake + opp.stake * opp.profit / 100).toFixed(2)}</span>
                                    </div>
                                  </div>
                                  <div className="bg-[#00d4aa]/30 p-2 rounded text-center">
                                    <div className="text-[#00d4aa] font-medium text-sm">GUARANTEED PROFIT</div>
                                  </div>
                                  <Button 
                                    className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 mt-3"
                                    onClick={() => handlePlaceBet(opp)}
                                  >
                                    Place all bets
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </>
                )}

                {activeSection === 'live' && (
                  <>
                    {[
                      { match: 'Lakers vs Warriors', sport: 'Basketball', profit: 5.2, stake: 600, bookmakers: ['Betfair', '1xBet'], expiry: '15m', odds: '1.85 vs 2.45', status: 'Q2 12:34' },
                      { match: 'Rangers vs Bruins', sport: 'Hockey', profit: 6.1, stake: 900, bookmakers: ['Betway', 'Pinnacle'], expiry: '8m', odds: '2.10 vs 1.95', status: 'P2 18:45' },
                      { match: 'Djokovic vs Nadal', sport: 'Tennis', profit: 4.8, stake: 1100, bookmakers: ['William Hill', 'Unibet'], expiry: '25m', odds: '1.78 vs 2.25', status: 'Set 1 4-3' }
                    ].map((opp, index) => (
                      <div key={index} className="p-4 bg-[#00d4aa]/10 rounded-lg border border-[#00d4aa]/30 hover:border-[#00d4aa]/60 transition-all">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                              {opp.sport} LIVE
                            </Badge>
                            <h3 className="font-medium text-white">{opp.match}</h3>
                            <div className="text-[#00d4aa] font-bold">+{opp.profit}%</div>
                            <div className="text-[#00d4aa] text-sm animate-pulse">{opp.status}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="bg-blue-500 px-3 py-1 rounded text-white text-sm font-medium">
                              {opp.bookmakers[0]}: {opp.odds.split(' vs ')[0]}
                            </div>
                            <div className="bg-orange-500 px-3 py-1 rounded text-white text-sm font-medium">
                              {opp.bookmakers[1]}: {opp.odds.split(' vs ')[1]}
                            </div>
                            <Button 
                              className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 text-sm px-3 py-1 h-auto"
                              onClick={() => handlePlaceBet(opp)}
                            >
                              Place bet
                            </Button>
                            <div 
                              className="bg-[#00d4aa] px-3 py-1 rounded text-black text-sm font-medium cursor-pointer hover:bg-[#00d4aa]/90 transition-colors animate-pulse"
                              onClick={() => toggleCalculator(index)}
                            >
                              Calculator
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-400 grid grid-cols-4 gap-4">
                          <div>Stake: €{opp.stake}</div>
                          <div>{opp.bookmakers.join(' vs ')}</div>
                          <div className="text-red-400 font-medium">Expires: {opp.expiry}</div>
                          <div>Live ROI: {opp.profit}%</div>
                        </div>
                        
                        {/* Expanded Calculator Section */}
                        {expandedEvent === index && (
                          <div className="mt-4 pt-4 border-t border-[#00d4aa]/30">
                            <div className="grid grid-cols-2 gap-6">
                              {/* Stake Calculator */}
                              <div className="bg-[#00d4aa]/20 p-4 rounded-lg border border-[#00d4aa]/40">
                                <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                                  <Zap className="h-4 w-4" />
                                  Live Calculator
                                </h4>
                                <div className="space-y-3">
                                  <div>
                                    <label className="text-sm text-gray-400">Total Stake</label>
                                    <div className="text-[#00d4aa] font-bold text-lg">€{opp.stake}</div>
                                  </div>
                                  <div className="space-y-2">
                                    {opp.bookmakers.map((bookmaker: string, bmIndex: number) => {
                                      const stakes = [opp.stake * 0.65, opp.stake * 0.35]
                                      const odds = opp.odds.split(' vs ')
                                      return (
                                        <div key={bmIndex} className="flex justify-between text-sm bg-[#00d4aa]/20 p-2 rounded">
                                          <span className="text-white">{bookmaker}:</span>
                                          <span className="text-[#00d4aa]">€{stakes[bmIndex].toFixed(2)}</span>
                                        </div>
                                      )
                                    })}
                                  </div>
                                  <div className="text-[#00d4aa] text-xs animate-pulse">Live: {opp.status}</div>
                                </div>
                              </div>

                              {/* Profit Summary */}
                              <div className="bg-[#00d4aa]/20 p-4 rounded-lg border border-[#00d4aa]/40">
                                <h4 className="text-white font-medium mb-3">Live Profit Summary</h4>
                                <div className="space-y-3">
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Total Stake:</span>
                                      <span className="text-white">€{opp.stake}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Expected Profit:</span>
                                      <span className="text-[#00d4aa] font-bold">€{(opp.stake * opp.profit / 100).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Total Return:</span>
                                      <span className="text-white font-medium">€{(opp.stake + opp.stake * opp.profit / 100).toFixed(2)}</span>
                                    </div>
                                  </div>
                                  <div className="bg-[#00d4aa]/30 p-2 rounded text-center">
                                    <div className="text-[#00d4aa] font-medium text-sm">LIVE OPPORTUNITY</div>
                                    <div className="text-[#00d4aa] text-xs animate-pulse">Expires: {opp.expiry}</div>
                                  </div>
                                  <Button 
                                    className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 mt-3"
                                    onClick={() => handlePlaceBet(opp)}
                                  >
                                    Place all bets
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </>
                )}

                {activeSection === 'hidden' && (
                  <>
                    {[
                      { match: 'Chelsea vs Manchester City', sport: 'Football', profit: 7.3, stake: 500, bookmakers: ['Bet365', 'Betfair'], expiry: '1h 20m', value: 'Over 2.5 Goals', confidence: 94 },
                      { match: 'Warriors vs Celtics', sport: 'Basketball', profit: 8.1, stake: 750, bookmakers: ['1xBet', 'William Hill'], expiry: '3h 45m', value: 'Total Points Over', confidence: 87 },
                      { match: 'Federer vs Murray', sport: 'Tennis', profit: 6.9, stake: 650, bookmakers: ['Pinnacle', 'Unibet'], expiry: '2h 10m', value: 'Set Handicap', confidence: 91 },
                      { match: 'Real Madrid vs PSG', sport: 'Football', profit: 9.2, stake: 1100, bookmakers: ['Betway', 'Bet365'], expiry: '5h 30m', value: 'Both Teams Score', confidence: 96 }
                    ].map((opp, index) => (
                      <div key={index} className="p-4 bg-[#00d4aa]/10 rounded-lg border border-[#00d4aa]/30 hover:border-[#00d4aa]/60 transition-all">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                              {opp.sport} ML
                            </Badge>
                            <h3 className="font-medium text-white">{opp.match}</h3>
                            <div className="text-[#00d4aa] font-bold">+{opp.profit}%</div>
                            <div className="text-[#00d4aa] text-sm">{opp.confidence}% confidence</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="bg-blue-500 px-3 py-1 rounded text-white text-sm font-medium">
                              {opp.bookmakers[0]}: 2.10
                            </div>
                            <div className="bg-orange-500 px-3 py-1 rounded text-white text-sm font-medium">
                              {opp.bookmakers[1]}: 1.85
                            </div>
                            <Button 
                              className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 text-sm px-3 py-1 h-auto"
                              onClick={() => handlePlaceBet(opp)}
                            >
                              Place bet
                            </Button>
                            <div 
                              className="bg-[#00d4aa] px-3 py-1 rounded text-black text-sm font-medium cursor-pointer hover:bg-[#00d4aa]/90 transition-colors"
                              onClick={() => toggleCalculator(index)}
                            >
                              Calculator
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-[#00d4aa] mb-2">{opp.value}</div>
                        <div className="text-sm text-gray-400 grid grid-cols-4 gap-4">
                          <div>Stake: €{opp.stake}</div>
                          <div>{opp.bookmakers.join(' vs ')}</div>
                          <div>Expires: {opp.expiry}</div>
                          <div>ML Value: {opp.profit}%</div>
                        </div>
                        
                        {/* Expanded Calculator Section */}
                        {expandedEvent === index && (
                          <div className="mt-4 pt-4 border-t border-[#00d4aa]/30">
                            <div className="grid grid-cols-2 gap-6">
                              {/* Stake Calculator */}
                              <div className="bg-[#00d4aa]/20 p-4 rounded-lg border border-[#00d4aa]/40">
                                <h4 className="text-white font-medium mb-3 flex items-center gap-2">
                                  <Shield className="h-4 w-4" />
                                  ML Calculator
                                </h4>
                                <div className="space-y-3">
                                  <div>
                                    <label className="text-sm text-gray-400">Total Stake</label>
                                    <div className="text-[#00d4aa] font-bold text-lg">€{opp.stake}</div>
                                  </div>
                                  <div className="space-y-2">
                                    {opp.bookmakers.map((bookmaker: string, bmIndex: number) => {
                                      const stakes = [opp.stake * 0.65, opp.stake * 0.35]
                                      return (
                                        <div key={bmIndex} className="flex justify-between text-sm bg-[#00d4aa]/20 p-2 rounded">
                                          <span className="text-white">{bookmaker}:</span>
                                          <span className="text-[#00d4aa]">€{stakes[bmIndex].toFixed(2)}</span>
                                        </div>
                                      )
                                    })}
                                  </div>
                                  <div className="text-[#00d4aa] text-xs">ML Confidence: {opp.confidence}%</div>
                                </div>
                              </div>

                              {/* Profit Summary */}
                              <div className="bg-[#00d4aa]/20 p-4 rounded-lg border border-[#00d4aa]/40">
                                <h4 className="text-white font-medium mb-3">ML Profit Summary</h4>
                                <div className="space-y-3">
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Total Stake:</span>
                                      <span className="text-white">€{opp.stake}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Expected Profit:</span>
                                      <span className="text-[#00d4aa] font-bold">€{(opp.stake * opp.profit / 100).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-gray-400">Total Return:</span>
                                      <span className="text-white font-medium">€{(opp.stake + opp.stake * opp.profit / 100).toFixed(2)}</span>
                                    </div>
                                  </div>
                                  <div className="bg-[#00d4aa]/30 p-2 rounded text-center">
                                    <div className="text-[#00d4aa] font-medium text-sm">ML VALUE BET</div>
                                    <div className="text-[#00d4aa] text-xs">{opp.value}</div>
                                  </div>
                                  <Button 
                                    className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 mt-3"
                                    onClick={() => handlePlaceBet(opp)}
                                  >
                                    Place all bets
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Calculator and Analytics Section - Vertical Stack Layout */}
          <div className="grid grid-cols-2 gap-6 mt-8">
            {/* Left Column - Vertical Stacked Calculators */}
            <div className="space-y-6">
              {/* Stake Calculator */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-[#00d4aa]" />
                    Stake Calculator
                    {selectedEvent && (
                      <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa] ml-2">
                        {selectedEvent.sport}
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-400">Total Stake</label>
                        <div className="bg-blue-500 px-3 py-2 rounded text-white font-medium">
                          €{selectedEvent?.stake || '100'}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-gray-400">Expected Profit</label>  
                        <div className="text-[#00d4aa] font-bold text-lg">
                          €{selectedEvent ? (selectedEvent.stake * selectedEvent.profit / 100).toFixed(2) : '2.80'}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">{selectedEvent?.bookmakers[0] || 'Bet365'}:</span>
                        <span className="text-white">€{selectedEvent ? (selectedEvent.stake * 0.65).toFixed(2) : '65.32'} @ 2.10</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">{selectedEvent?.bookmakers[1] || 'Pinnacle'}:</span>
                        <span className="text-white">€{selectedEvent ? (selectedEvent.stake * 0.35).toFixed(2) : '34.68'} @ 2.05</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Total Return:</span>
                        <span className="text-white font-medium">
                          €{selectedEvent ? (selectedEvent.stake + selectedEvent.stake * selectedEvent.profit / 100).toFixed(2) : '102.80'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Profit Margin:</span>
                        <span className="text-[#00d4aa] font-bold">{selectedEvent?.profit || '2.80'}%</span>
                      </div>
                    </div>
                    
                    <div className="bg-[#00d4aa]/20 p-3 rounded-lg border border-[#00d4aa]/30">
                      <div className="text-[#00d4aa] font-medium text-center">GUARANTEED PROFIT</div>
                      {selectedEvent && (
                        <div className="text-[#00d4aa]/80 text-xs text-center mt-1">{selectedEvent.match}</div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Today's Performance */}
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
                      <div className="text-2xl font-bold text-[#00d4aa]">8</div>
                      <div className="text-xs text-gray-400">ML Hidden</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Today's Profit:</span>
                      <span className="text-[#00d4aa] font-bold">€287.5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Opportunities Taken:</span>
                      <span className="text-white">18</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Success Rate:</span>
                      <span className="text-white">94.2%</span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90"
                    onClick={handleViewFullAnalytics}
                  >
                    View Full Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Live Market Data */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="h-5 w-5 text-[#00d4aa]" />
                  Live Market Data
                  <Badge className="bg-[#00d4aa] text-black ml-2">REAL-TIME</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-500/20 rounded-lg">
                      <div className="text-2xl font-bold text-blue-400">2.3s</div>
                      <div className="text-sm text-gray-400">Avg Response</div>
                    </div>
                    <div className="text-center p-4 bg-[#00d4aa]/20 rounded-lg">
                      <div className="text-2xl font-bold text-[#00d4aa]">99.8%</div>
                      <div className="text-sm text-gray-400">Uptime</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Markets Monitored:</span>
                      <span className="text-white font-medium">2,847</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Active Bookmakers:</span>
                      <span className="text-white font-medium">42</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Odds Updates/Min:</span>
                      <span className="text-[#00d4aa] font-bold">1,283</span>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-blue-500/20 to-[#00d4aa]/20 p-4 rounded-lg">
                    <div className="text-white font-medium mb-2">Market Health</div>
                    <Progress value={98} className="mb-2" />
                    <div className="text-sm text-gray-400">All systems operational</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}