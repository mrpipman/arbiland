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
  Bell,
  ChevronLeft,
  ChevronRight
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
      case 'live': return 'bg-red-400/20 text-red-400 border-red-400/30';
      case 'upcoming': return 'bg-blue-400/20 text-blue-400 border-blue-400/30';
      case 'finished': return 'bg-gray-400/20 text-gray-400 border-gray-400/30';
      default: return 'bg-gray-400/20 text-gray-400 border-gray-400/30';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-400/20 text-red-400 border-red-400/30';
      case 'medium': return 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30';
      case 'low': return 'bg-green-400/20 text-green-400 border-green-400/30';
      default: return 'bg-gray-400/20 text-gray-400 border-gray-400/30';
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
    <div className="pl-6 pt-6 space-y-6">
      {/* Header - OddsJam Style with White Border */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Events Calendar</h1>
          <p className="text-gray-300">
            Track important sporting events and market updates that affect arbitrage opportunities
          </p>
        </CardContent>
      </Card>

      {/* Quick Stats - OddsJam Style */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Live Events</p>
                <p className="text-2xl font-bold text-[#00d4aa]">{liveEvents.length}</p>
                <p className="text-xs text-gray-300">active now</p>
              </div>
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full animate-pulse" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Today's Events</p>
                <p className="text-2xl font-bold text-[#00d4aa]">{todayEvents.length}</p>
                <p className="text-xs text-gray-300">scheduled</p>
              </div>
              <CalendarIcon className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Upcoming</p>
                <p className="text-2xl font-bold text-[#00d4aa]">{upcomingEvents.length}</p>
                <p className="text-xs text-gray-300">next 24h</p>
              </div>
              <Clock className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">High Value</p>
                <p className="text-2xl font-bold text-[#00d4aa]">
                  {eventsData?.events?.filter(e => e.isHighValue).length || 0}
                </p>
                <p className="text-xs text-gray-300">premium</p>
              </div>
              <Star className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="calendar" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white/10 p-1 rounded-lg backdrop-blur-sm">
          <TabsTrigger value="calendar" className="text-gray-300 data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">Calendar View</TabsTrigger>
          <TabsTrigger value="list" className="text-gray-300 data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">Event List</TabsTrigger>
          <TabsTrigger value="market" className="text-gray-300 data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">Market Events</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-6">
          {/* Triple Calendar - OddsJam Style (sopra) */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Select Date</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="relative">
                {/* Navigation Arrows */}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20 h-8 w-8 p-0"
                  onClick={() => {
                    const newDate = new Date(selectedDate);
                    newDate.setMonth(newDate.getMonth() - 1);
                    setSelectedDate(newDate);
                  }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 text-white hover:bg-white/20 h-8 w-8 p-0"
                  onClick={() => {
                    const newDate = new Date(selectedDate);
                    newDate.setMonth(newDate.getMonth() + 1);
                    setSelectedDate(newDate);
                  }}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>

                {/* Three Month Calendar Layout */}
                <div className="grid grid-cols-3 gap-6 px-12">
                  {/* Previous Month */}
                  <div className="text-center">
                    <div className="relative">
                      <h3 className="text-sm font-medium text-gray-400 mb-3">
                        {new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </h3>
                      {/* Profit/Loss Tab - always visible for past months */}
                      {new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1) < new Date() && (
                        <div className="absolute -top-1 right-0 flex gap-1">
                          <div className="bg-[#00d4aa]/20 text-[#00d4aa] px-2 py-1 rounded text-xs font-medium">
                            +$2.4K
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="grid grid-cols-7 gap-1 text-xs">
                        <div className="text-gray-400 font-medium py-1">S</div>
                        <div className="text-gray-400 font-medium py-1">M</div>
                        <div className="text-gray-400 font-medium py-1">T</div>
                        <div className="text-gray-400 font-medium py-1">W</div>
                        <div className="text-gray-400 font-medium py-1">T</div>
                        <div className="text-gray-400 font-medium py-1">F</div>
                        <div className="text-gray-400 font-medium py-1">S</div>
                        
                        {/* Previous Month Days with P&L micro tabs - always visible */}
                        <div className="relative py-1 cursor-pointer hover:bg-white/10 rounded" 
                             onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))}>
                          <div className="text-gray-500">1</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1 cursor-pointer hover:bg-white/10 rounded" 
                             onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 2))}>
                          <div className="text-gray-500">2</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1 cursor-pointer hover:bg-white/10 rounded" 
                             onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 3))}>
                          <div className="text-gray-500">3</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1 cursor-pointer hover:bg-white/10 rounded" 
                             onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 4))}>
                          <div className="text-gray-500">4</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1 cursor-pointer hover:bg-white/10 rounded" 
                             onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 5))}>
                          <div className="text-gray-500">5</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">6</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">7</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">8</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">9</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">10</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">11</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">12</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">13</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">14</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">15</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">16</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">17</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">18</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">19</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">20</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">21</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">22</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">23</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">24</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">25</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">26</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">27</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">28</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">29</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-full"></div>
                        </div>
                        <div className="relative py-1">
                          <div className="text-gray-500">30</div>
                          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00d4aa] rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Current Month - Main Calendar */}
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-white mb-3">
                      {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </h3>
                    <div className="bg-white/10 border border-white/20 rounded-lg p-4">
                      <div className="grid grid-cols-7 gap-1 text-sm">
                        <div className="text-gray-300 font-medium py-2">S</div>
                        <div className="text-gray-300 font-medium py-2">M</div>
                        <div className="text-gray-300 font-medium py-2">T</div>
                        <div className="text-gray-300 font-medium py-2">W</div>
                        <div className="text-gray-300 font-medium py-2">T</div>
                        <div className="text-gray-300 font-medium py-2">F</div>
                        <div className="text-gray-300 font-medium py-2">S</div>
                        
                        {/* Current Month Days */}
                        <div className="text-gray-500 py-2"></div>
                        <div className="text-gray-500 py-2"></div>
                        <div 
                          className="relative text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1))}
                        >
                          1
                          {/* Show P&L only for past months when they're central */}
                          {selectedDate.getMonth() < new Date().getMonth() && (
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#00d4aa] text-white text-xs px-1 rounded">
                              +$24
                            </div>
                          )}
                        </div>
                        <div 
                          className="relative text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 2))}
                        >
                          2
                          {selectedDate.getMonth() < new Date().getMonth() && (
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-red-400 text-white text-xs px-1 rounded">
                              -$15
                            </div>
                          )}
                        </div>
                        <div 
                          className="relative text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 3))}
                        >
                          3
                          {selectedDate.getMonth() < new Date().getMonth() && (
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#00d4aa] text-white text-xs px-1 rounded">
                              +$67
                            </div>
                          )}
                        </div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 4))}
                        >4</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 5))}
                        >5</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 6))}
                        >6</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 7))}
                        >7</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 8))}
                        >8</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 9))}
                        >9</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 10))}
                        >10</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 11))}
                        >11</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 12))}
                        >12</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 13))}
                        >13</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 14))}
                        >14</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 15))}
                        >15</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 16))}
                        >16</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 17))}
                        >17</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 18))}
                        >18</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 19))}
                        >19</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 20))}
                        >20</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 21))}
                        >21</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 22))}
                        >22</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 23))}
                        >23</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 24))}
                        >24</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 25))}
                        >25</div>
                        <div 
                          className={`py-2 rounded cursor-pointer transition-all ${
                            selectedDate.getDate() === 26 && selectedDate.getMonth() === 6 
                              ? 'bg-[#00d4aa] text-white' 
                              : 'text-white hover:bg-white/20'
                          }`}
                          onClick={() => setSelectedDate(new Date(2025, 6, 26))}
                        >26</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 27))}
                        >27</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 28))}
                        >28</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 29))}
                        >29</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 30))}
                        >30</div>
                        <div 
                          className="text-white py-2 hover:bg-white/20 rounded cursor-pointer transition-all" 
                          onClick={() => setSelectedDate(new Date(2025, 6, 31))}
                        >31</div>
                      </div>
                    </div>
                  </div>

                  {/* Next Month */}
                  <div className="text-center">
                    <h3 className="text-sm font-medium text-gray-400 mb-3">
                      {new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </h3>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3">
                      <div className="grid grid-cols-7 gap-1 text-xs">
                        <div className="text-gray-400 font-medium py-1">S</div>
                        <div className="text-gray-400 font-medium py-1">M</div>
                        <div className="text-gray-400 font-medium py-1">T</div>
                        <div className="text-gray-400 font-medium py-1">W</div>
                        <div className="text-gray-400 font-medium py-1">T</div>
                        <div className="text-gray-400 font-medium py-1">F</div>
                        <div className="text-gray-400 font-medium py-1">S</div>
                        
                        {/* August 2025 Days */}
                        <div className="text-gray-500 py-1"></div>
                        <div className="text-gray-500 py-1"></div>
                        <div className="text-gray-500 py-1"></div>
                        <div className="text-gray-500 py-1"></div>
                        <div className="text-gray-500 py-1"></div>
                        <div className="text-gray-500 py-1">1</div>
                        <div className="text-gray-500 py-1">2</div>
                        <div className="text-gray-500 py-1">3</div>
                        <div className="text-gray-500 py-1">4</div>
                        <div className="text-gray-500 py-1">5</div>
                        <div className="text-gray-500 py-1">6</div>
                        <div className="text-gray-500 py-1">7</div>
                        <div className="text-gray-500 py-1">8</div>
                        <div className="text-gray-500 py-1">9</div>
                        <div className="text-gray-500 py-1">10</div>
                        <div className="text-gray-500 py-1">11</div>
                        <div className="text-gray-500 py-1">12</div>
                        <div className="text-gray-500 py-1">13</div>
                        <div className="text-gray-500 py-1">14</div>
                        <div className="text-gray-500 py-1">15</div>
                        <div className="text-gray-500 py-1">16</div>
                        <div className="text-gray-500 py-1">17</div>
                        <div className="text-gray-500 py-1">18</div>
                        <div className="text-gray-500 py-1">19</div>
                        <div className="text-gray-500 py-1">20</div>
                        <div className="text-gray-500 py-1">21</div>
                        <div className="text-gray-500 py-1">22</div>
                        <div className="text-gray-500 py-1">23</div>
                        <div className="text-gray-500 py-1">24</div>
                        <div className="text-gray-500 py-1">25</div>
                        <div className="text-gray-500 py-1">26</div>
                        <div className="text-gray-500 py-1">27</div>
                        <div className="text-gray-500 py-1">28</div>
                        <div className="text-gray-500 py-1">29</div>
                        <div className="text-gray-500 py-1">30</div>
                        <div className="text-gray-500 py-1">31</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Events for Selected Date - OddsJam Style (sotto) */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">
                {selectedDate.getMonth() < new Date().getMonth() ? 
                  `Bets for ${selectedDate.toLocaleDateString()}` : 
                  `Events for ${selectedDate.toLocaleDateString()}`
                }
              </CardTitle>
              <CardDescription className="text-gray-300">
                {selectedDate.getMonth() < new Date().getMonth() ? 
                  `${3} bets placed - Daily P&L: +$147` : 
                  `${todayEvents.length} events scheduled`
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedDate.getMonth() < new Date().getMonth() ? (
                  // Past month - show bets with P&L
                  [
                    {
                      id: '1',
                      homeTeam: 'Manchester City',
                      awayTeam: 'Arsenal',
                      league: 'Premier League',
                      sport: 'Football',
                      betType: 'Over 2.5 Goals',
                      stake: '$50',
                      odds: '1.85',
                      pnl: '+$42.50',
                      status: 'won',
                      bookmaker: 'Bet365'
                    },
                    {
                      id: '2',
                      homeTeam: 'Lakers',
                      awayTeam: 'Warriors',
                      league: 'NBA',
                      sport: 'Basketball',
                      betType: 'Lakers ML',
                      stake: '$75',
                      odds: '2.10',
                      pnl: '+$82.50',
                      status: 'won',
                      bookmaker: 'DraftKings'
                    },
                    {
                      id: '3',
                      homeTeam: 'Inter',
                      awayTeam: 'Juventus',
                      league: 'Serie A',
                      sport: 'Football',
                      betType: 'Draw',
                      stake: '$30',
                      odds: '3.20',
                      pnl: '-$30.00',
                      status: 'lost',
                      bookmaker: 'William Hill'
                    }
                  ].map(bet => (
                    <div key={bet.id} className="flex items-center justify-between p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center">
                          <div className="text-sm font-medium text-white">
                            {bet.bookmaker}
                          </div>
                          <Badge className={`${bet.status === 'won' ? 'bg-[#00d4aa]/20 text-[#00d4aa] border-[#00d4aa]/30' : 
                            'bg-red-400/20 text-red-400 border-red-400/30'}`}>
                            {bet.status}
                          </Badge>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-white">
                              {bet.homeTeam} vs {bet.awayTeam}
                            </h4>
                            <Badge variant="outline" className="text-xs text-gray-300 border-gray-500">
                              {bet.betType}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-300">{bet.league} • {bet.sport}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-400 mt-1">
                            <span>Stake: {bet.stake}</span>
                            <span>Odds: {bet.odds}</span>
                            <span className={bet.status === 'won' ? 'text-[#00d4aa]' : 'text-red-400'}>
                              {bet.pnl}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className={`text-lg font-semibold ${bet.status === 'won' ? 'text-[#00d4aa]' : 'text-red-400'}`}>
                        {bet.pnl}
                      </div>
                    </div>
                  ))
                ) : todayEvents.length > 0 ? (
                  // Future/current date - show scheduled events
                  todayEvents.map(event => (
                    <div key={event.id} className="flex items-center justify-between p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center">
                          <div className="text-sm font-medium text-white">
                            {new Date(event.startTime).toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </div>
                          <Badge className={`${event.status === 'live' ? 'bg-red-400/20 text-red-400 border-red-400/30' : 
                            event.status === 'upcoming' ? 'bg-blue-400/20 text-blue-400 border-blue-400/30' : 
                            'bg-gray-400/20 text-gray-400 border-gray-400/30'}`}>
                            {event.status}
                          </Badge>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-white">
                              {event.homeTeam} vs {event.awayTeam}
                            </h4>
                            {event.isHighValue && <Star className="w-4 h-4 text-yellow-400" />}
                            {event.isPopular && <Trophy className="w-4 h-4 text-orange-400" />}
                          </div>
                          <p className="text-sm text-gray-300">{event.league} • {event.sport}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-400 mt-1">
                            <span>{event.opportunities} opportunities</span>
                            <span>Max profit: {event.maxProfit}%</span>
                            <span>{event.bookmakers} bookmakers</span>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" className="bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white border-none">
                        View Opportunities
                      </Button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <CalendarIcon className="w-12 h-12 mx-auto mb-3 text-gray-500" />
                    <p>{selectedDate.getMonth() < new Date().getMonth() ? 'No bets placed on this date' : 'No events scheduled for this date'}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="space-y-6">
          {/* Live Events - OddsJam Style */}
          {liveEvents.length > 0 && (
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                  Live Events ({liveEvents.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {liveEvents.map(event => (
                    <Card key={event.id} className="bg-red-500/10 border border-red-400/30 rounded-xl backdrop-blur-sm">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Badge className="bg-red-400/20 text-red-400 border-red-400/30">LIVE</Badge>
                            <div className="flex items-center gap-1">
                              {event.isHighValue && <Star className="w-4 h-4 text-yellow-400" />}
                              {event.isPopular && <Trophy className="w-4 h-4 text-orange-400" />}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium text-white">{event.homeTeam} vs {event.awayTeam}</h4>
                            <p className="text-sm text-gray-300">{event.league}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-400">Opportunities: </span>
                              <span className="font-medium text-white">{event.opportunities}</span>
                            </div>
                            <div>
                              <span className="text-gray-400">Max Profit: </span>
                              <span className="font-medium text-[#00d4aa]">{event.maxProfit}%</span>
                            </div>
                          </div>
                          <Button size="sm" className="w-full bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white">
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

          {/* Upcoming Events - OddsJam Style */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Upcoming Events ({upcomingEvents.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents.map(event => (
                  <div key={event.id} className="flex items-center justify-between p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm">
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-0">
                        <div className="text-sm font-medium text-white">
                          {new Date(event.startTime).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-400">
                          {new Date(event.startTime).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-white">{event.homeTeam} vs {event.awayTeam}</h4>
                          {event.isHighValue && <Star className="w-4 h-4 text-yellow-400" />}
                          {event.isPopular && <Trophy className="w-4 h-4 text-orange-400" />}
                        </div>
                        <p className="text-sm text-gray-300 mb-2">{event.league} • {event.sport}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                          <span>{event.opportunities} opportunities expected</span>
                          <span>{event.bookmakers} bookmakers</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" className="bg-white/10 text-gray-300 border-white/20 hover:bg-white/20">
                        <Bell className="w-4 h-4 mr-1" />
                        Set Alert
                      </Button>
                      <Button size="sm" className="bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white">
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
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Market Events & Updates</CardTitle>
              <CardDescription className="text-gray-300">
                Important updates that may affect arbitrage opportunities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {marketEvents?.events?.map(event => (
                  <div key={event.id} className="flex items-start gap-4 p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm">
                    <div className={`p-2 rounded-lg ${
                      event.impact === 'high' ? 'bg-red-400/20 border border-red-400/30' :
                      event.impact === 'medium' ? 'bg-yellow-400/20 border border-yellow-400/30' :
                      'bg-green-400/20 border border-green-400/30'
                    }`}>
                      <div className={
                        event.impact === 'high' ? 'text-red-400' :
                        event.impact === 'medium' ? 'text-yellow-400' :
                        'text-green-400'
                      }>
                        {getEventTypeIcon(event.type)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium text-white">{event.title}</h4>
                        <Badge className={`${
                          event.impact === 'high' ? 'bg-red-400/20 text-red-400 border-red-400/30' :
                          event.impact === 'medium' ? 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30' :
                          'bg-green-400/20 text-green-400 border-green-400/30'
                        }`}>
                          {event.impact} impact
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-300 mb-3">{event.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-400">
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