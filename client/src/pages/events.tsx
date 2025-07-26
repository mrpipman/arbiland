import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  TrendingUp, 
  Users, 
  Star,
  AlertCircle,
  Target,
  Zap,
  Trophy,
  Bell
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SportEvent {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  sport: string;
  startTime: string;
  status: 'upcoming' | 'live' | 'finished';
  opportunities: number;
  maxProfit: number;
  avgOdds: {
    home: number;
    away: number;
    draw?: number;
  };
  bookmakers: number;
  isHighValue?: boolean;
  isPopular?: boolean;
}

interface MarketEvent {
  id: string;
  title: string;
  description: string;
  type: 'odds_boost' | 'new_market' | 'api_update' | 'maintenance';
  startTime: string;
  endTime?: string;
  impact: 'low' | 'medium' | 'high';
  affectedBookmakers?: string[];
}

export default function EventsPage() {
  const { t } = useTranslation();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('day');

  // Fetch events data
  const { data: eventsData } = useQuery({
    queryKey: ['/api/events', selectedDate.toISOString()],
    queryFn: () => ({
      events: [
        {
          id: '1',
          homeTeam: 'Manchester City',
          awayTeam: 'Arsenal',
          league: 'Premier League',
          sport: 'Football',
          startTime: '2025-01-26T15:00:00Z',
          status: 'upcoming' as const,
          opportunities: 12,
          maxProfit: 4.2,
          avgOdds: { home: 1.85, away: 3.20, draw: 4.10 },
          bookmakers: 23,
          isHighValue: true,
          isPopular: true
        },
        {
          id: '2',
          homeTeam: 'Los Angeles Lakers',
          awayTeam: 'Boston Celtics',
          league: 'NBA',
          sport: 'Basketball',
          startTime: '2025-01-26T20:30:00Z',
          status: 'upcoming' as const,
          opportunities: 8,
          maxProfit: 2.8,
          avgOdds: { home: 2.10, away: 1.75 },
          bookmakers: 18,
          isHighValue: true
        },
        {
          id: '3',
          homeTeam: 'Novak Djokovic',
          awayTeam: 'Carlos Alcaraz',
          league: 'Australian Open',
          sport: 'Tennis',
          startTime: '2025-01-26T09:00:00Z',
          status: 'live' as const,
          opportunities: 15,
          maxProfit: 6.5,
          avgOdds: { home: 2.45, away: 1.52 },
          bookmakers: 31,
          isHighValue: true,
          isPopular: true
        },
        {
          id: '4',
          homeTeam: 'Real Madrid',
          awayTeam: 'Barcelona',
          league: 'La Liga',
          sport: 'Football',
          startTime: '2025-01-26T21:00:00Z',
          status: 'upcoming' as const,
          opportunities: 18,
          maxProfit: 5.1,
          avgOdds: { home: 2.30, away: 2.80, draw: 3.40 },
          bookmakers: 28,
          isHighValue: true,
          isPopular: true
        },
        {
          id: '5',
          homeTeam: 'Golden State Warriors',
          awayTeam: 'Phoenix Suns',
          league: 'NBA',
          sport: 'Basketball',
          startTime: '2025-01-27T02:00:00Z',
          status: 'upcoming' as const,
          opportunities: 6,
          maxProfit: 2.1,
          avgOdds: { home: 1.95, away: 1.85 },
          bookmakers: 15
        }
      ] as SportEvent[]
    })
  });

  // Fetch market events
  const { data: marketEvents } = useQuery({
    queryKey: ['/api/market-events'],
    queryFn: () => ({
      events: [
        {
          id: '1',
          title: 'Bet365 Odds Boost',
          description: 'Enhanced odds on Premier League matches',
          type: 'odds_boost' as const,
          startTime: '2025-01-26T12:00:00Z',
          endTime: '2025-01-26T23:59:00Z',
          impact: 'medium' as const,
          affectedBookmakers: ['Bet365']
        },
        {
          id: '2',
          title: 'New Live Betting Markets',
          description: 'William Hill added player props for NBA games',
          type: 'new_market' as const,
          startTime: '2025-01-26T18:00:00Z',
          impact: 'low' as const,
          affectedBookmakers: ['William Hill']
        },
        {
          id: '3',
          title: 'API Rate Limit Update',
          description: 'Pinnacle increased API limits for premium users',
          type: 'api_update' as const,
          startTime: '2025-01-26T14:30:00Z',
          impact: 'high' as const,
          affectedBookmakers: ['Pinnacle']
        },
        {
          id: '4',
          title: 'Scheduled Maintenance',
          description: 'FanDuel system maintenance window',
          type: 'maintenance' as const,
          startTime: '2025-01-27T03:00:00Z',
          endTime: '2025-01-27T05:00:00Z',
          impact: 'high' as const,
          affectedBookmakers: ['FanDuel']
        }
      ] as MarketEvent[]
    })
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-red-100 text-red-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'finished': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'odds_boost': return <TrendingUp className="w-4 h-4" />;
      case 'new_market': return <Target className="w-4 h-4" />;
      case 'api_update': return <Zap className="w-4 h-4" />;
      case 'maintenance': return <AlertCircle className="w-4 h-4" />;
      default: return <CalendarIcon className="w-4 h-4" />;
    }
  };

  const todayEvents = eventsData?.events?.filter(event => 
    new Date(event.startTime).toDateString() === selectedDate.toDateString()
  ) || [];

  const liveEvents = eventsData?.events?.filter(event => event.status === 'live') || [];
  const upcomingEvents = eventsData?.events?.filter(event => event.status === 'upcoming') || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Events Calendar</h1>
        <p className="text-gray-600">
          Track important sporting events and market updates that affect arbitrage opportunities
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Live Events</p>
                <p className="text-2xl font-bold text-red-600">{liveEvents.length}</p>
              </div>
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full animate-pulse" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Events</p>
                <p className="text-2xl font-bold text-blue-600">{todayEvents.length}</p>
              </div>
              <CalendarIcon className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Upcoming</p>
                <p className="text-2xl font-bold text-green-600">{upcomingEvents.length}</p>
              </div>
              <Clock className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">High Value</p>
                <p className="text-2xl font-bold text-purple-600">
                  {eventsData?.events?.filter(e => e.isHighValue).length || 0}
                </p>
              </div>
              <Star className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="calendar" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="list">Event List</TabsTrigger>
          <TabsTrigger value="market">Market Events</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Calendar */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Events for Selected Date */}
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>
                  Events for {selectedDate.toLocaleDateString()}
                </CardTitle>
                <CardDescription>
                  {todayEvents.length} events scheduled
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todayEvents.length > 0 ? (
                    todayEvents.map(event => (
                      <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-center gap-4">
                          <div className="flex flex-col items-center">
                            <div className="text-sm font-medium">
                              {new Date(event.startTime).toLocaleTimeString([], { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </div>
                            <Badge className={getStatusColor(event.status)}>
                              {event.status}
                            </Badge>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium">
                                {event.homeTeam} vs {event.awayTeam}
                              </h4>
                              {event.isHighValue && <Star className="w-4 h-4 text-yellow-500" />}
                              {event.isPopular && <Trophy className="w-4 h-4 text-orange-500" />}
                            </div>
                            <p className="text-sm text-gray-600">{event.league} • {event.sport}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                              <span>{event.opportunities} opportunities</span>
                              <span>Max profit: {event.maxProfit}%</span>
                              <span>{event.bookmakers} bookmakers</span>
                            </div>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">
                          View Opportunities
                        </Button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <CalendarIcon className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                      <p>No events scheduled for this date</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-6">
          {/* Live Events */}
          {liveEvents.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  Live Events ({liveEvents.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {liveEvents.map(event => (
                    <Card key={event.id} className="border-red-200 bg-red-50">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Badge className="bg-red-100 text-red-800">LIVE</Badge>
                            <div className="flex items-center gap-1">
                              {event.isHighValue && <Star className="w-4 h-4 text-yellow-500" />}
                              {event.isPopular && <Trophy className="w-4 h-4 text-orange-500" />}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium">{event.homeTeam} vs {event.awayTeam}</h4>
                            <p className="text-sm text-gray-600">{event.league}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">Opportunities: </span>
                              <span className="font-medium">{event.opportunities}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">Max Profit: </span>
                              <span className="font-medium text-green-600">{event.maxProfit}%</span>
                            </div>
                          </div>
                          <Button size="sm" className="w-full">
                            View Live Opportunities
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events ({upcomingEvents.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents.map(event => (
                  <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-0">
                        <div className="text-sm font-medium">
                          {new Date(event.startTime).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(event.startTime).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{event.homeTeam} vs {event.awayTeam}</h4>
                          {event.isHighValue && <Star className="w-4 h-4 text-yellow-500" />}
                          {event.isPopular && <Trophy className="w-4 h-4 text-orange-500" />}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{event.league} • {event.sport}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{event.opportunities} opportunities expected</span>
                          <span>{event.bookmakers} bookmakers</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline">
                        <Bell className="w-4 h-4 mr-1" />
                        Set Alert
                      </Button>
                      <Button size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Market Events & Updates</CardTitle>
              <CardDescription>
                Important updates that may affect arbitrage opportunities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {marketEvents?.events?.map(event => (
                  <div key={event.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className={`p-2 rounded-lg ${
                      event.impact === 'high' ? 'bg-red-100' :
                      event.impact === 'medium' ? 'bg-yellow-100' :
                      'bg-green-100'
                    }`}>
                      {getEventTypeIcon(event.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{event.title}</h4>
                        <Badge className={getImpactColor(event.impact)}>
                          {event.impact} impact
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{event.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-4">
                          <span>
                            Start: {new Date(event.startTime).toLocaleString()}
                          </span>
                          {event.endTime && (
                            <span>
                              End: {new Date(event.endTime).toLocaleString()}
                            </span>
                          )}
                        </div>
                        {event.affectedBookmakers && (
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span>{event.affectedBookmakers.join(', ')}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}