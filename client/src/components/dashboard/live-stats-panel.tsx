import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, 
  Play, 
  Pause, 
  Users, 
  TrendingUp, 
  Target, 
  Clock, 
  Video,
  ExternalLink,
  Zap,
  Eye
} from "lucide-react";

interface LiveStatistic {
  id: number;
  marketId: number;
  eventName: string;
  sport: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo: string;
  awayTeamLogo: string;
  status: string;
  startTime: string;
  currentMinute: number | null;
  period: string;
  homeScore: number;
  awayScore: number;
  statistics: Record<string, any>;
  recentEvents: Array<{
    time: string;
    type: string;
    team: string | null;
    player: string | null;
  }>;
  liveOdds: Record<string, any>;
  lastUpdated: string;
}

interface LiveStream {
  id: number;
  marketId: number;
  streamTitle: string;
  streamUrl: string;
  streamType: string;
  quality: string;
  isOfficial: boolean;
  viewerCount: number;
  providerName: string;
  isActive: boolean;
}

function LiveVideoPlayer({ streams }: { streams: LiveStream[] }) {
  const [selectedStream, setSelectedStream] = useState<LiveStream | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const officialStreams = streams.filter(s => s.isOfficial);
  const alternativeStreams = streams.filter(s => !s.isOfficial);

  if (streams.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5 text-red-500" />
            Live Stream
          </CardTitle>
          <CardDescription>No live streams available for this event</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="w-5 h-5 text-red-500" />
          Live Stream
          {selectedStream && (
            <Badge variant="outline" className="ml-auto">
              <Eye className="w-3 h-3 mr-1" />
              {selectedStream.viewerCount.toLocaleString()}
            </Badge>
          )}
        </CardTitle>
        <CardDescription>
          {streams.length} stream{streams.length > 1 ? 's' : ''} available
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Video Player */}
        {selectedStream ? (
          <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
            {selectedStream.streamType === 'youtube' ? (
              <iframe
                src={selectedStream.streamUrl.replace('watch?v=', 'embed/')}
                className="w-full h-full"
                allowFullScreen
                title={selectedStream.streamTitle}
              />
            ) : selectedStream.streamType === 'hls' ? (
              <div className="w-full h-full flex items-center justify-center text-white">
                <div className="text-center">
                  <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm opacity-75">HLS Stream Player</p>
                  <p className="text-xs opacity-50">{selectedStream.quality} • {selectedStream.providerName}</p>
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white">
                <div className="text-center">
                  <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm opacity-75">External Stream</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={() => window.open(selectedStream.streamUrl, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open Stream
                  </Button>
                </div>
              </div>
            )}
            
            {/* Stream Controls Overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <span className="text-white text-sm font-medium">
                  {selectedStream.providerName}
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {selectedStream.quality}
                </Badge>
                {selectedStream.isOfficial && (
                  <Badge variant="default" className="text-xs">
                    Official
                  </Badge>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Select a stream to start watching</p>
            </div>
          </div>
        )}

        {/* Stream Selection */}
        <div className="space-y-3">
          {officialStreams.length > 0 && (
            <div>
              <h4 className="font-medium text-sm mb-2 text-green-600 dark:text-green-400">
                Official Streams
              </h4>
              <div className="space-y-2">
                {officialStreams.map((stream) => (
                  <motion.div
                    key={stream.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant={selectedStream?.id === stream.id ? "default" : "outline"}
                      className="w-full justify-between h-auto py-3"
                      onClick={() => setSelectedStream(stream)}
                    >
                      <div className="text-left">
                        <div className="font-medium">{stream.providerName}</div>
                        <div className="text-sm opacity-75">{stream.quality} • {stream.viewerCount.toLocaleString()} viewers</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-green-500" />
                        <Badge variant="secondary" className="text-xs">Live</Badge>
                      </div>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {alternativeStreams.length > 0 && (
            <div>
              <h4 className="font-medium text-sm mb-2 text-blue-600 dark:text-blue-400">
                Alternative Streams
              </h4>
              <div className="space-y-2">
                {alternativeStreams.map((stream) => (
                  <motion.div
                    key={stream.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant={selectedStream?.id === stream.id ? "default" : "outline"}
                      className="w-full justify-between h-auto py-3"
                      onClick={() => setSelectedStream(stream)}
                    >
                      <div className="text-left">
                        <div className="font-medium">{stream.providerName}</div>
                        <div className="text-sm opacity-75">{stream.quality} • {stream.viewerCount.toLocaleString()} viewers</div>
                      </div>
                      <Badge variant="outline" className="text-xs">Community</Badge>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function LiveStatisticsCard({ stat }: { stat: LiveStatistic }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-red-500 text-white';
      case 'halftime': return 'bg-orange-500 text-white';
      case 'finished': return 'bg-gray-500 text-white';
      case 'scheduled': return 'bg-blue-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const formatStatistic = (key: string, value: any) => {
    if (Array.isArray(value) && value.length === 2) {
      return `${value[0]} - ${value[1]}`;
    }
    return value;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {stat.homeTeamLogo && (
                <img src={stat.homeTeamLogo} alt={stat.homeTeam} className="w-6 h-6" />
              )}
              <span className="font-medium">{stat.homeTeam}</span>
            </div>
            
            <div className="text-center px-4">
              <div className="text-2xl font-bold">
                {stat.homeScore} - {stat.awayScore}
              </div>
              {stat.currentMinute && (
                <div className="text-sm text-gray-500">
                  {stat.currentMinute}' • {stat.period}
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <span className="font-medium">{stat.awayTeam}</span>
              {stat.awayTeamLogo && (
                <img src={stat.awayTeamLogo} alt={stat.awayTeam} className="w-6 h-6" />
              )}
            </div>
          </div>
          
          <Badge className={getStatusColor(stat.status)}>
            {stat.status === 'live' && <Activity className="w-3 h-3 mr-1" />}
            {stat.status.charAt(0).toUpperCase() + stat.status.slice(1)}
          </Badge>
        </div>
        
        <CardDescription>
          {stat.league} • {new Date(stat.startTime).toLocaleDateString()}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="stats" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="stats">Statistics</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="odds">Live Odds</TabsTrigger>
          </TabsList>
          
          <TabsContent value="stats" className="space-y-3">
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(stat.statistics).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-sm capitalize font-medium">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-sm font-mono">
                    {formatStatistic(key, value)}
                  </span>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="events" className="space-y-2">
            <AnimatePresence>
              {stat.recentEvents.slice(0, 5).map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 py-2 border-b border-gray-100 dark:border-gray-800"
                >
                  <div className="w-12 text-xs font-mono text-gray-500">
                    {event.time}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium capitalize">
                      {event.type.replace('_', ' ')}
                    </div>
                    {event.player && (
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        {event.player}
                      </div>
                    )}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {event.team === 'home' ? stat.homeTeam.split(' ').slice(-1)[0] : 
                     event.team === 'away' ? stat.awayTeam.split(' ').slice(-1)[0] : ''}
                  </Badge>
                </motion.div>
              ))}
            </AnimatePresence>
          </TabsContent>
          
          <TabsContent value="odds" className="space-y-2">
            {Object.entries(stat.liveOdds).map(([market, odds]) => (
              <div key={market} className="border rounded-lg p-3">
                <h4 className="font-medium text-sm mb-2 capitalize">
                  {market.replace('_', ' ')}
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {Object.entries(odds as Record<string, number>).map(([outcome, odd]) => (
                    <div key={outcome} className="text-center p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                        {outcome}
                      </div>
                      <div className="font-bold text-green-600 dark:text-green-400">
                        {(odd as number).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

export default function LiveStatsPanel() {
  const [refreshInterval, setRefreshInterval] = useState(30000); // 30 seconds
  const [selectedSport, setSelectedSport] = useState<string>('');

  // Fetch live statistics
  const { data: statisticsData, isLoading: statsLoading, refetch: refetchStats } = useQuery({
    queryKey: ["/api/statistics", selectedSport],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedSport) params.append('sport', selectedSport);
      params.append('status', 'live');
      params.append('limit', '5');
      
      const response = await fetch(`/api/statistics?${params}`);
      if (!response.ok) throw new Error("Failed to fetch statistics");
      return response.json();
    },
    refetchInterval: refreshInterval,
  });

  // Fetch live streams for all events
  const { data: streamsData, isLoading: streamsLoading } = useQuery({
    queryKey: ["/api/streams"],
    queryFn: async () => {
      const response = await fetch("/api/streams?limit=20");
      if (!response.ok) throw new Error("Failed to fetch streams");
      return response.json();
    },
    refetchInterval: refreshInterval,
  });

  const statistics = statisticsData?.statistics || [];
  const streams = streamsData?.streams || [];

  // Auto-refresh effect
  useEffect(() => {
    const interval = setInterval(() => {
      refetchStats();
    }, refreshInterval);
    
    return () => clearInterval(interval);
  }, [refreshInterval, refetchStats]);

  if (statsLoading && statistics.length === 0) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-32 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
            <Activity className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h3 className="text-xl font-semibold">Live Statistics & Streams</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Real-time match data and live streaming
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            <Clock className="w-3 h-3 mr-1" />
            Updates every {refreshInterval / 1000}s
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetchStats()}
            disabled={statsLoading}
          >
            {statsLoading ? (
              <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
            ) : (
              <TrendingUp className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Sport Filter */}
      <div className="flex gap-2">
        <Button
          variant={selectedSport === '' ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedSport('')}
        >
          All Sports
        </Button>
        <Button
          variant={selectedSport === 'football' ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedSport('football')}
        >
          Football
        </Button>
        <Button
          variant={selectedSport === 'basketball' ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedSport('basketball')}
        >
          Basketball
        </Button>
      </div>

      {/* Live Events */}
      {statistics.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <Activity className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
              No Live Events
            </h3>
            <p className="text-gray-500">
              There are currently no live matches for the selected sport.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {statistics.map((stat: LiveStatistic) => (
            <div key={stat.id} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <LiveStatisticsCard stat={stat} />
              </div>
              <div className="lg:col-span-1">
                <LiveVideoPlayer 
                  streams={streams.filter((stream: LiveStream) => stream.marketId === stat.marketId)} 
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}