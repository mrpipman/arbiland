import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calendar, 
  Clock, 
  MapPin,
  Star,
  TrendingUp,
  Filter,
  Search,
  Bell
} from 'lucide-react'

export default function Events() {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [searchTerm, setSearchTerm] = useState('')

  const eventStats = {
    totalEvents: 847,
    todayEvents: 23,
    liveEvents: 7,
    popularEvents: 156
  }

  const upcomingEvents = [
    {
      id: 1,
      title: 'UEFA Champions League Final',
      sport: 'Football',
      teams: 'Real Madrid vs Manchester City',
      date: '2024-02-15',
      time: '20:00',
      venue: 'Wembley Stadium, London',
      popularity: 95,
      odds: {
        home: 2.10,
        draw: 3.40,
        away: 3.60
      },
      markets: 180,
      volume: '€12.5M',
      type: 'Major',
      status: 'Upcoming',
      arbitrageCount: 12
    },
    {
      id: 2,
      title: 'NBA Finals Game 7',
      sport: 'Basketball',
      teams: 'Lakers vs Celtics',
      date: '2024-02-10',
      time: '02:00',
      venue: 'TD Garden, Boston',
      popularity: 88,
      odds: {
        home: 1.85,
        away: 1.95
      },
      markets: 95,
      volume: '€8.2M',
      type: 'Major',
      status: 'Hot',
      arbitrageCount: 8
    },
    {
      id: 3,
      title: 'Wimbledon Mens Final',
      sport: 'Tennis',
      teams: 'Djokovic vs Alcaraz',
      date: '2024-02-08',
      time: '15:00',
      venue: 'All England Club, London',
      popularity: 82,
      odds: {
        player1: 1.70,
        player2: 2.20
      },
      markets: 45,
      volume: '€4.8M',
      type: 'Premium',
      status: 'Upcoming',
      arbitrageCount: 6
    }
  ]

  const liveEvents = [
    {
      id: 4,
      title: 'Premier League Matchday',
      sport: 'Football',
      teams: 'Arsenal vs Liverpool',
      status: 'Live',
      time: '67\'',
      score: '2-1',
      markets: 250,
      volume: '€15.2M',
      arbitrageCount: 15,
      lastUpdate: '30s ago'
    },
    {
      id: 5,
      title: 'ATP Masters 1000',
      sport: 'Tennis',
      teams: 'Nadal vs Federer',
      status: 'Live',
      time: 'Set 2',
      score: '6-4, 3-2',
      markets: 78,
      volume: '€3.1M',
      arbitrageCount: 4,
      lastUpdate: '15s ago'
    }
  ]

  const popularEvents = [
    {
      id: 6,
      title: 'Formula 1 Monaco GP',
      sport: 'Motor Sports',
      date: '2024-03-15',
      popularity: 91,
      expectedVolume: '€20M+',
      markets: 500,
      type: 'Premium'
    },
    {
      id: 7,
      title: 'NFL Super Bowl',
      sport: 'American Football',
      date: '2024-02-11',
      popularity: 98,
      expectedVolume: '€50M+',
      markets: 800,
      type: 'Major'
    },
    {
      id: 8,
      title: 'World Cup Qualifier',
      sport: 'Football',
      date: '2024-02-20',
      popularity: 76,
      expectedVolume: '€8M+',
      markets: 200,
      type: 'Standard'
    }
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Major': return 'bg-red-600'
      case 'Premium': return 'bg-purple-600'
      case 'Standard': return 'bg-blue-600'
      case 'Hot': return 'bg-orange-600'
      default: return 'bg-gray-600'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-red-600 animate-pulse'
      case 'Hot': return 'bg-orange-600'
      case 'Upcoming': return 'bg-green-600'
      default: return 'bg-gray-600'
    }
  }

  const getSportIcon = (sport: string) => {
    const icons = {
      'Football': '⚽',
      'Basketball': '🏀',
      'Tennis': '🎾',
      'Motor Sports': '🏎️',
      'American Football': '🏈'
    }
    return icons[sport as keyof typeof icons] || '🏆'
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
                    <Calendar className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Events Calendar
                    <Badge className="ml-3 bg-blue-600 text-white text-xs">NEW</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Track major sporting events and market opportunities
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">{eventStats.todayEvents}</p>
                    <p className="text-sm text-gray-400">Today's Events</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{eventStats.liveEvents}</p>
                    <p className="text-sm text-gray-400">Live Now</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Event Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Calendar className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{eventStats.totalEvents}</div>
                <div className="text-sm text-gray-400">Total Events</div>
                <div className="text-xs text-gray-500 mt-1">This month</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{eventStats.todayEvents}</div>
                <div className="text-sm text-gray-400">Today's Events</div>
                <div className="text-xs text-gray-500 mt-1">Scheduled</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <div className="relative">
                  <div className="w-8 h-8 bg-red-600 rounded-full mx-auto mb-2 animate-pulse"></div>
                </div>
                <div className="text-2xl font-bold text-white">{eventStats.liveEvents}</div>
                <div className="text-sm text-gray-400">Live Events</div>
                <div className="text-xs text-gray-500 mt-1">Right now</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{eventStats.popularEvents}</div>
                <div className="text-sm text-gray-400">Popular Events</div>
                <div className="text-xs text-gray-500 mt-1">High volume</div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search events, teams, or sports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-gray-800 border-gray-600 text-white"
                  />
                </div>
                <Button variant="outline" className="border-gray-600">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                  <Bell className="h-4 w-4 mr-2" />
                  Set Alerts
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="upcoming" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Calendar className="h-4 w-4 mr-2" />
                Upcoming Events
              </TabsTrigger>
              <TabsTrigger value="live" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                Live Events
              </TabsTrigger>
              <TabsTrigger value="popular" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Star className="h-4 w-4 mr-2" />
                Popular Events
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-6">
              <div className="grid gap-6">
                {upcomingEvents.map((event) => (
                  <Card key={event.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="text-3xl">{getSportIcon(event.sport)}</div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{event.title}</h3>
                            <p className="text-lg text-[#00d4aa]">{event.teams}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
                              <span className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                {event.date}
                              </span>
                              <span className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {event.time}
                              </span>
                              <span className="flex items-center">
                                <MapPin className="h-4 w-4 mr-1" />
                                {event.venue}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <Badge className={`${getTypeColor(event.type)} text-white text-xs`}>
                            {event.type}
                          </Badge>
                          <Badge className={`${getStatusColor(event.status)} text-white text-xs`}>
                            {event.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                        <div>
                          <p className="text-gray-400 text-sm">Popularity</p>
                          <div className="flex items-center space-x-2">
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div 
                                className="bg-[#00d4aa] h-2 rounded-full" 
                                style={{ width: `${event.popularity}%` }}
                              ></div>
                            </div>
                            <span className="text-white text-sm">{event.popularity}%</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Markets</p>
                          <p className="text-white font-semibold">{event.markets}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Volume</p>
                          <p className="text-white font-semibold">{event.volume}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Arbitrage Ops</p>
                          <p className="text-[#00d4aa] font-semibold">{event.arbitrageCount}</p>
                        </div>
                        <div className="flex justify-end">
                          <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                            View Markets
                          </Button>
                        </div>
                      </div>
                      
                      {event.odds && (
                        <div className="bg-gray-800/50 p-3 rounded-lg">
                          <p className="text-gray-400 text-sm mb-2">Current Best Odds:</p>
                          <div className="flex space-x-4">
                            {Object.entries(event.odds).map(([key, value]) => (
                              <div key={key} className="text-center">
                                <p className="text-xs text-gray-400 capitalize">{key}</p>
                                <p className="text-white font-semibold">{value}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="live" className="mt-6">
              <div className="grid gap-6">
                {liveEvents.map((event) => (
                  <Card key={event.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700 border-red-500/30">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="text-3xl">{getSportIcon(event.sport)}</div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{event.title}</h3>
                            <p className="text-lg text-[#00d4aa]">{event.teams}</p>
                            <div className="flex items-center space-x-4 mt-2">
                              <Badge className="bg-red-600 text-white animate-pulse">
                                LIVE - {event.time}
                              </Badge>
                              <span className="text-lg font-bold text-white">{event.score}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm text-gray-400">Last update: {event.lastUpdate}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-gray-400 text-sm">Active Markets</p>
                          <p className="text-white font-semibold">{event.markets}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Live Volume</p>
                          <p className="text-white font-semibold">{event.volume}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Live Arbitrage</p>
                          <p className="text-[#00d4aa] font-semibold">{event.arbitrageCount} ops</p>
                        </div>
                        <div className="flex justify-end">
                          <Button className="bg-red-600 hover:bg-red-700">
                            Watch Live
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="popular" className="mt-6">
              <div className="grid gap-6">
                {popularEvents.map((event) => (
                  <Card key={event.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{getSportIcon(event.sport)}</div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{event.title}</h3>
                            <p className="text-gray-400">{event.sport}</p>
                            <p className="text-sm text-gray-500">{event.date}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <Badge className={`${getTypeColor(event.type)} text-white text-xs`}>
                            {event.type}
                          </Badge>
                          <div className="text-center">
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-500" />
                              <span className="text-white font-semibold">{event.popularity}%</span>
                            </div>
                            <p className="text-xs text-gray-400">Popularity</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-gray-400 text-sm">Expected Volume</p>
                          <p className="text-[#00d4aa] font-semibold">{event.expectedVolume}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Total Markets</p>
                          <p className="text-white font-semibold">{event.markets}</p>
                        </div>
                        <div className="flex justify-end">
                          <Button variant="outline" className="border-gray-600">
                            Set Alert
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}