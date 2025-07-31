import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar, TrendingUp, Clock, MapPin, Users } from 'lucide-react'

export default function Events() {
  const [activeTab, setActiveTab] = useState('upcoming')

  const mockEvents = [
    {
      id: 1,
      title: 'Champions League Final',
      sport: 'Football',
      date: '2025-06-08',
      time: '20:00',
      teams: 'Manchester City vs Real Madrid',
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

              <TabsContent value="upcoming" className="space-y-6">
                <div className="space-y-4">
                  {mockEvents.filter(e => e.status === 'upcoming').map((event) => (
                    <Card key={event.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-white flex items-center gap-2">
                              {event.title}
                              <Badge className={`${getStatusColor(event.status)} text-white`}>
                                {event.status.toUpperCase()}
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
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <p className="text-sm text-gray-300 mb-2">Event Details:</p>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-sm">
                                <Clock className="h-4 w-4 text-[#00d4aa]" />
                                <span className="text-white">{event.date} at {event.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <MapPin className="h-4 w-4 text-[#00d4aa]" />
                                <span className="text-white">{event.venue}</span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-300 mb-2">Popularity:</p>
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
                    <CardTitle className="text-white flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Most Popular Events
                    </CardTitle>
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
    </div>
  )
}