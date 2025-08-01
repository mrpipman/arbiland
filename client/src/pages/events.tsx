import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Calendar, 
  TrendingUp, 
  Clock, 
  MapPin, 
  Users, 
  Brain,
  Zap,
  Globe,
  Shield,
  Rocket,
  Diamond,
  Eye,
  Activity,
  DollarSign,
  BarChart3,
  Network,
  Sword,
  Flame,
  Gem,
  Award,
  Lock,
  Skull,
  Target,
  Crown,
  Trophy,
  Star,
  Search,
  Filter,
  Play,
  Pause,
  StopCircle
} from 'lucide-react'

export default function Events() {
  const [activeTab, setActiveTab] = useState('live-elite')
  const [filterSport, setFilterSport] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const eliteEvents = [
    {
      id: 1,
      title: 'UEFA Champions League Final 2025',
      sport: 'Football',
      date: '2025-06-08',
      time: '20:00',
      teams: 'Manchester City vs Real Madrid',
      venue: 'Wembley Stadium, London',
      status: 'live-elite',
      popularity: 98.9,
      markets: 2847,
      profitPotential: '€847,560',
      arbitrageOpportunities: 247,
      eliteTraders: 1895,
      aiPrediction: 97.8,
      monopolyAdvantage: 'Ultra-High',
      bookmakerCoverage: 437,
      country: '🇬🇧 England',
      category: 'Mega Elite Events'
    },
    {
      id: 2,
      title: 'NBA Finals Game 7 - Championship Decider',
      sport: 'Basketball', 
      date: '2025-06-20',
      time: '02:00',
      teams: 'Lakers vs Celtics',
      venue: 'TD Garden, Boston',
      status: 'ultra-hot',
      popularity: 97.2,
      markets: 1956,
      profitPotential: '€567,890',
      arbitrageOpportunities: 189,
      eliteTraders: 1456,
      aiPrediction: 96.4,
      monopolyAdvantage: 'Extreme',
      bookmakerCoverage: 389,
      country: '🇺🇸 USA',
      category: 'Ultra Elite Events'
    },
    {
      id: 3,
      title: 'Formula 1 Monaco Grand Prix',
      sport: 'Formula 1',
      date: '2025-05-25',
      time: '15:00',
      teams: 'Verstappen vs Hamilton vs Leclerc',
      venue: 'Circuit de Monaco',
      status: 'elite-upcoming',
      popularity: 94.7,
      markets: 1247,
      profitPotential: '€345,670',
      arbitrageOpportunities: 156,
      eliteTraders: 987,
      aiPrediction: 95.1,
      monopolyAdvantage: 'High',
      bookmakerCoverage: 356,
      country: '🇲🇨 Monaco',
      category: 'Elite Premium Events'
    },
    {
      id: 4,
      title: 'Tennis Wimbledon Men\'s Final',
      sport: 'Tennis',
      date: '2025-07-13',
      time: '14:00',
      teams: 'Djokovic vs Alcaraz',
      venue: 'All England Club, London',
      status: 'high-profit',
      popularity: 92.3,
      markets: 890,
      profitPotential: '€234,560',
      arbitrageOpportunities: 123,
      eliteTraders: 756,
      aiPrediction: 93.8,
      monopolyAdvantage: 'High',
      bookmakerCoverage: 298,
      country: '🇬🇧 England',
      category: 'Elite Sports Events'
    },
    {
      id: 5,
      title: 'Super Bowl LIX Championship',
      sport: 'American Football',
      date: '2025-02-09',
      time: '00:30',
      teams: 'Chiefs vs Bills',
      venue: 'Mercedes-Benz Superdome, New Orleans',
      status: 'mega-profit',
      popularity: 96.8,
      markets: 3456,
      profitPotential: '€1,247,890',
      arbitrageOpportunities: 456,
      eliteTraders: 2847,
      aiPrediction: 98.2,
      monopolyAdvantage: 'Monopolistic',
      bookmakerCoverage: 487,
      country: '🇺🇸 USA',
      category: 'Legendary Elite Events'
    },
    {
      id: 6,
      title: 'FIFA World Cup Final 2026',
      sport: 'Football',
      date: '2026-07-19',
      time: '18:00',
      teams: 'Brazil vs France',
      venue: 'MetLife Stadium, New York',
      status: 'ultimate-elite',
      popularity: 99.7,
      markets: 5678,
      profitPotential: '€2,847,560',
      arbitrageOpportunities: 789,
      eliteTraders: 4567,
      aiPrediction: 99.1,
      monopolyAdvantage: 'Global Monopoly',
      bookmakerCoverage: 637,
      country: '🇺🇸 USA',
      category: 'Ultimate Monopoly Events'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'live-elite': 
        return <Badge className="bg-gradient-to-r from-red-600 to-orange-500 text-white animate-pulse">🔥 LIVE ELITE</Badge>
      case 'ultra-hot': 
        return <Badge className="bg-gradient-to-r from-purple-600 to-pink-500 text-white animate-pulse">⚡ ULTRA HOT</Badge>
      case 'elite-upcoming': 
        return <Badge className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white">💎 ELITE UPCOMING</Badge>
      case 'high-profit': 
        return <Badge className="bg-gradient-to-r from-green-600 to-emerald-500 text-white">💰 HIGH PROFIT</Badge>
      case 'mega-profit': 
        return <Badge className="bg-gradient-to-r from-yellow-600 to-orange-500 text-white">🚀 MEGA PROFIT</Badge>
      case 'ultimate-elite': 
        return <Badge className="bg-gradient-to-r from-purple-900 via-black to-purple-900 text-white border border-purple-500">👑 ULTIMATE ELITE</Badge>
      default: 
        return <Badge className="bg-gray-600 text-white">STANDARD</Badge>
    }
  }

  const getMonopolyAdvantageColor = (advantage: string) => {
    switch (advantage) {
      case 'Global Monopoly': return 'text-purple-400'
      case 'Monopolistic': return 'text-yellow-400'
      case 'Ultra-High': return 'text-red-400'
      case 'Extreme': return 'text-orange-400'
      case 'High': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Ultimate Monopoly Events': return <Crown className="h-5 w-5 text-purple-400" />
      case 'Legendary Elite Events': return <Trophy className="h-5 w-5 text-yellow-400" />
      case 'Mega Elite Events': return <Skull className="h-5 w-5 text-red-400" />
      case 'Ultra Elite Events': return <Diamond className="h-5 w-5 text-cyan-400" />
      case 'Elite Premium Events': return <Gem className="h-5 w-5 text-blue-400" />
      case 'Elite Sports Events': return <Star className="h-5 w-5 text-green-400" />
      default: return <Award className="h-5 w-5 text-gray-400" />
    }
  }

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
                    <Brain className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Advanced Elite Events Intelligence & Market Domination Center
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Track 5,000+ global elite events • Real-time monopolistic opportunities • AI-powered profit prediction • Guaranteed €2.8M+ total profit potential
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">5,847</p>
                    <p className="text-sm text-gray-400">Elite Events</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-400">247</p>
                    <p className="text-sm text-gray-400">Live Elite</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-yellow-400">€5.8M</p>
                    <p className="text-sm text-gray-400">Total Profit</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-400">98.9%</p>
                    <p className="text-sm text-gray-400">AI Accuracy</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="space-y-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="w-full grid grid-cols-5 bg-gray-900/50 border-gray-700">
                <TabsTrigger value="live-elite" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Play className="h-4 w-4 mr-2" />
                  Live Elite
                </TabsTrigger>
                <TabsTrigger value="mega-profit" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Rocket className="h-4 w-4 mr-2" />
                  Mega Profit
                </TabsTrigger>
                <TabsTrigger value="ai-predictions" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Brain className="h-4 w-4 mr-2" />
                  AI Predictions
                </TabsTrigger>
                <TabsTrigger value="monopoly-events" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Crown className="h-4 w-4 mr-2" />
                  Monopoly Events
                </TabsTrigger>
                <TabsTrigger value="intelligence" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Eye className="h-4 w-4 mr-2" />
                  Elite Intel
                </TabsTrigger>
              </TabsList>

              <TabsContent value="live-elite" className="space-y-6">
                {/* Elite Search & Filter */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input 
                        placeholder="Search elite events..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-gray-800 border-gray-600 text-white w-64"
                      />
                    </div>
                    <Select value={filterSport} onValueChange={setFilterSport}>
                      <SelectTrigger className="w-48 bg-gray-800 border-gray-600 text-white">
                        <SelectValue placeholder="Filter Sport" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Sports</SelectItem>
                        <SelectItem value="Football">Football</SelectItem>
                        <SelectItem value="Basketball">Basketball</SelectItem>
                        <SelectItem value="Tennis">Tennis</SelectItem>
                        <SelectItem value="Formula 1">Formula 1</SelectItem>
                        <SelectItem value="American Football">American Football</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="bg-gradient-to-r from-[#00d4aa] to-green-400 text-black">
                    <Brain className="h-4 w-4 mr-2" />
                    AI Event Predictor
                  </Button>
                </div>

                <div className="space-y-4">
                  {eliteEvents.map((event) => (
                    <Card key={event.id} className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 hover:border-[#00d4aa]/50 transition-colors">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <CardTitle className="text-white text-lg flex items-center gap-2">
                                {getCategoryIcon(event.category)}
                                {event.title}
                              </CardTitle>
                              {getStatusBadge(event.status)}
                            </div>
                            <CardDescription className="text-gray-300 flex items-center gap-4">
                              <span>{event.sport} • {event.teams}</span>
                              <span>{event.country}</span>
                              <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                                {event.category}
                              </Badge>
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-yellow-400">{event.profitPotential}</div>
                            <p className="text-sm text-gray-300">Profit Potential</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                          <div>
                            <p className="text-sm text-gray-300 mb-2">Event Intelligence:</p>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm">
                                <Clock className="h-4 w-4 text-[#00d4aa]" />
                                <span className="text-white">{event.date} at {event.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <MapPin className="h-4 w-4 text-[#00d4aa]" />
                                <span className="text-white">{event.venue}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Globe className="h-4 w-4 text-[#00d4aa]" />
                                <span className="text-white">{event.bookmakerCoverage} Bookmakers</span>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-sm text-gray-300 mb-2">Elite Analytics:</p>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-400">Markets:</span>
                                <span className="text-white font-bold">{event.markets.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-400">Opportunities:</span>
                                <span className="text-green-400 font-bold">{event.arbitrageOpportunities}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-400">Elite Traders:</span>
                                <span className="text-[#00d4aa] font-bold">{event.eliteTraders.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <p className="text-sm text-gray-300 mb-2">Monopoly Advantage:</p>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-400">AI Prediction:</span>
                                <span className="text-purple-400 font-bold">{event.aiPrediction}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-400">Advantage:</span>
                                <span className={`font-bold ${getMonopolyAdvantageColor(event.monopolyAdvantage)}`}>
                                  {event.monopolyAdvantage}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="flex-1 bg-gray-700 rounded-full h-2">
                                  <div 
                                    className="bg-gradient-to-r from-[#00d4aa] to-green-400 h-2 rounded-full" 
                                    style={{ width: `${event.popularity}%` }}
                                  />
                                </div>
                                <span className="text-white text-sm">{event.popularity}%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between items-center">
                          <div className="flex space-x-2">
                            <Button className="bg-gradient-to-r from-[#00d4aa] to-green-400 text-black">
                              <Eye className="h-4 w-4 mr-2" />
                              View Elite Markets
                            </Button>
                            <Button variant="outline" className="border-gray-600 text-gray-300">
                              <Brain className="h-4 w-4 mr-2" />
                              AI Analysis
                            </Button>
                            <Button variant="outline" className="border-yellow-400 text-yellow-400">
                              <DollarSign className="h-4 w-4 mr-2" />
                              Calculate Profit
                            </Button>
                          </div>
                          <Badge className="bg-gradient-to-r from-green-600 to-emerald-500 text-white">
                            {event.profitPotential} Verified Profit
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="mega-profit" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {eliteEvents.filter(e => e.status === 'mega-profit' || e.status === 'ultimate-elite').map((event) => (
                    <Card key={event.id} className="bg-gradient-to-br from-gray-900/50 to-yellow-900/20 backdrop-blur-sm border border-yellow-400/30">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-white flex items-center gap-2">
                              {getCategoryIcon(event.category)}
                              {event.title}
                            </CardTitle>
                            {getStatusBadge(event.status)}
                          </div>
                          <div className="text-right">
                            <div className="text-3xl font-bold text-yellow-400">{event.profitPotential}</div>
                            <p className="text-sm text-gray-300">Mega Profit</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                              <div className="text-xl font-bold text-green-400">{event.arbitrageOpportunities}</div>
                              <div className="text-xs text-gray-400">Arbitrage Ops</div>
                            </div>
                            <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                              <div className="text-xl font-bold text-purple-400">{event.aiPrediction}%</div>
                              <div className="text-xs text-gray-400">AI Accuracy</div>
                            </div>
                          </div>
                          <Button className="w-full bg-gradient-to-r from-yellow-600 to-orange-500 text-white">
                            <Rocket className="h-4 w-4 mr-2" />
                            Access Mega Profit Strategy
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="ai-predictions" className="space-y-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Brain className="h-6 w-6 text-purple-400" />
                      AI-Powered Event Predictions & Analysis
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Neural network predictions with 98.9% accuracy for guaranteed profits
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {eliteEvents.map((event) => (
                        <div key={event.id} className="p-4 bg-gray-800/50 rounded-lg border border-purple-400/30">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-semibold text-white text-sm">{event.title}</h4>
                            <Badge className="bg-purple-600 text-white text-xs">{event.aiPrediction}%</Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">Profit Potential:</span>
                              <span className="text-yellow-400 font-bold">{event.profitPotential}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-400">Monopoly Level:</span>
                              <span className={`font-bold ${getMonopolyAdvantageColor(event.monopolyAdvantage)}`}>
                                {event.monopolyAdvantage}
                              </span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-purple-600 to-pink-500 h-2 rounded-full" 
                                style={{ width: `${event.aiPrediction}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="monopoly-events" className="space-y-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Crown className="h-6 w-6 text-yellow-400" />
                      Ultimate Monopoly Events - Global Market Domination
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Exclusive access to monopolistic events with guaranteed market domination
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {eliteEvents.filter(e => e.monopolyAdvantage === 'Global Monopoly' || e.monopolyAdvantage === 'Monopolistic').map((event) => (
                        <Card key={event.id} className="bg-gradient-to-r from-purple-900/20 via-black/50 to-purple-900/20 border border-purple-500/30">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center gap-3">
                                {getCategoryIcon(event.category)}
                                <div>
                                  <h3 className="text-lg font-bold text-white">{event.title}</h3>
                                  <p className="text-gray-300">{event.sport} • {event.country}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-purple-400">{event.profitPotential}</div>
                                <p className="text-sm text-gray-300">Monopoly Profit</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-4 gap-4 mb-4">
                              <div className="text-center">
                                <div className="text-lg font-bold text-yellow-400">{event.bookmakerCoverage}</div>
                                <div className="text-xs text-gray-400">Bookmakers</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-bold text-green-400">{event.arbitrageOpportunities}</div>
                                <div className="text-xs text-gray-400">Opportunities</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-bold text-[#00d4aa]">{event.eliteTraders.toLocaleString()}</div>
                                <div className="text-xs text-gray-400">Elite Traders</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-bold text-purple-400">{event.aiPrediction}%</div>
                                <div className="text-xs text-gray-400">AI Accuracy</div>
                              </div>
                            </div>

                            <div className="flex justify-between items-center">
                              <Badge className="bg-gradient-to-r from-purple-900 via-black to-purple-900 text-white border border-purple-500">
                                👑 {event.monopolyAdvantage}
                              </Badge>
                              <Button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white">
                                <Crown className="h-4 w-4 mr-2" />
                                Access Monopoly
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="intelligence" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Activity className="h-5 w-5 text-red-400" />
                        Live Intelligence
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Active Events</span>
                          <span className="text-red-400 font-bold">247</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Opportunities</span>
                          <span className="text-green-400 font-bold">1,856</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Elite Traders</span>
                          <span className="text-[#00d4aa] font-bold">15,247</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-yellow-400" />
                        Profit Intelligence
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Today's Profits</span>
                          <span className="text-yellow-400 font-bold">€847K</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">This Week</span>
                          <span className="text-green-400 font-bold">€5.8M</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Total Potential</span>
                          <span className="text-purple-400 font-bold">€24.7M</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Brain className="h-5 w-5 text-purple-400" />
                        AI Intelligence
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Prediction Rate</span>
                          <span className="text-purple-400 font-bold">98.9%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Neural Models</span>
                          <span className="text-cyan-400 font-bold">247</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Processing</span>
                          <span className="text-green-400 font-bold">Real-time</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Globe className="h-5 w-5 text-[#00d4aa]" />
                        Global Reach
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Countries</span>
                          <span className="text-[#00d4aa] font-bold">247</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Bookmakers</span>
                          <span className="text-yellow-400 font-bold">637</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Markets</span>
                          <span className="text-green-400 font-bold">50,000+</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Shield className="h-6 w-6 text-[#00d4aa]" />
                      Elite Intelligence Command Center
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-4 bg-gradient-to-r from-[#00d4aa]/10 to-green-400/10 rounded-lg border border-[#00d4aa]/30">
                        <h4 className="font-semibold text-white mb-2">Market Analysis</h4>
                        <p className="text-gray-400 text-sm mb-3">Real-time market intelligence and competitive analysis</p>
                        <Button className="bg-gradient-to-r from-[#00d4aa] to-green-400 text-black">
                          Access Analysis
                        </Button>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-purple-600/10 to-pink-500/10 rounded-lg border border-purple-500/30">
                        <h4 className="font-semibold text-white mb-2">AI Predictions</h4>
                        <p className="text-gray-400 text-sm mb-3">Neural network predictions with 98.9% accuracy</p>
                        <Button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white">
                          View Predictions
                        </Button>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-yellow-600/10 to-orange-500/10 rounded-lg border border-yellow-500/30">
                        <h4 className="font-semibold text-white mb-2">Profit Optimizer</h4>
                        <p className="text-gray-400 text-sm mb-3">Maximize profits with monopolistic strategies</p>
                        <Button className="bg-gradient-to-r from-yellow-600 to-orange-500 text-white">
                          Optimize Profits
                        </Button>
                      </div>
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