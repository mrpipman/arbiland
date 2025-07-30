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
  Clock,
  Users,
  TrendingUp,
  Play,
  Star,
  Filter,
  Search
} from 'lucide-react'

export default function Events() {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSport, setSelectedSport] = useState('all')

  const mockEvents = [
    {
      id: 1,
      title: 'Champions League Final',
      sport: 'Football',
      date: '2025-06-07',
      time: '20:00',
      teams: 'Man City vs Real Madrid',
      venue: 'Wembley Stadium',
      status: 'upcoming',
      popularity: 95,
      markets: 247
    },
    {
      id: 2,
      title: 'NBA Finals Game 4',
      sport: 'Basketball', 
      date: '2025-06-12',
      time: '21:00',
      teams: 'Lakers vs Celtics',
      venue: 'TD Garden',
      status: 'live',
      popularity: 89,
      markets: 156
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-red-500'
      case 'upcoming': return 'bg-blue-500'
      case 'popular': return 'bg-purple-500'
      default: return 'bg-gray-500'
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
                    <Calendar className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Events Calendar <Badge className="bg-[#00d4aa] text-black ml-2">NEW</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Track major sporting events and betting opportunities worldwide
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">847</p>
                    <p className="text-sm text-gray-400">Total Events</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">23</p>
                    <p className="text-sm text-gray-400">Live Events</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="space-y-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-gray-900/50 border-gray-700">
            <TabsTrigger value="upcoming" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Upcoming</TabsTrigger>
            <TabsTrigger value="live" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Live</TabsTrigger>
            <TabsTrigger value="popular" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Popular</TabsTrigger>
          </TabsList>

          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Total Events</CardTitle>
                <Calendar className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">847</div>
                <p className="text-xs text-gray-300">Next 30 days</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Live Events</CardTitle>
                <Play className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">23</div>
                <p className="text-xs text-gray-300">Currently active</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Major Events</CardTitle>
                <Star className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">12</div>
                <p className="text-xs text-gray-300">High value opportunities</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Sports Coverage</CardTitle>
                <Users className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">25</div>
                <p className="text-xs text-gray-300">Different sports</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/10 border-white/20 text-white"
                  />
                </div>
                
                <Select value={selectedSport} onValueChange={setSelectedSport}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select Sport" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sports</SelectItem>
                    <SelectItem value="football">Football</SelectItem>
                    <SelectItem value="basketball">Basketball</SelectItem>
                    <SelectItem value="tennis">Tennis</SelectItem>
                    <SelectItem value="hockey">Hockey</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="border-white/20 text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          <TabsContent value="upcoming" className="space-y-6">
            <div className="space-y-4">
              {mockEvents.filter(e => e.status === 'upcoming').map((event) => (
                <Card key={event.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          {event.title}
                          <Badge className={getStatusColor(event.status)}>
                            {event.status}
                          </Badge>
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                          {event.sport} • {event.teams}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#00d4aa]">{event.markets}</div>
                        <p className="text-sm text-gray-300">Markets</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Clock className="h-4 w-4" />
                          <span>{event.time}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-300">Venue:</p>
                        <p className="text-white font-medium">{event.venue}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm text-gray-300">Popularity:</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-[#00d4aa] h-2 rounded-full" 
                              style={{ width: `${event.popularity}%` }}
                            />
                          </div>
                          <span className="text-white text-sm">{event.popularity}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                        View Markets
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="live" className="space-y-6">
            <div className="space-y-4">
              {mockEvents.filter(e => e.status === 'live').map((event) => (
                <Card key={event.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm border-red-500/30">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          {event.title}
                          <Badge className="bg-red-500 text-white animate-pulse">
                            LIVE
                          </Badge>
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                          {event.sport} • {event.teams}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-400">{event.markets}</div>
                        <p className="text-sm text-gray-300">Live Markets</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <p className="text-sm text-gray-300 mb-2">Match Details:</p>
                        <p className="text-white font-medium">{event.teams}</p>
                        <p className="text-gray-300">{event.venue}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-300 mb-2">Live Status:</p>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          <span className="text-red-400 font-medium">Currently Playing</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="popular" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Most Popular Events</CardTitle>
                <CardDescription className="text-gray-300">
                  Events with highest betting volume and market activity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockEvents.sort((a, b) => b.popularity - a.popularity).map((event, index) => (
                    <div key={event.id} className="flex items-center justify-between p-4 border border-white/10 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-[#00d4aa] rounded-full flex items-center justify-center text-black font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-medium text-white">{event.title}</h3>
                          <p className="text-sm text-gray-300">{event.teams}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#00d4aa]">{event.popularity}%</div>
                        <p className="text-sm text-gray-300">{event.markets} markets</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    )
}