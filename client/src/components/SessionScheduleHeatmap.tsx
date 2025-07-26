import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  Clock, 
  Sun, 
  Moon, 
  Calendar,
  MapPin,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  Target,
  BarChart3
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface BettingSession {
  id: string;
  startTime: string;
  endTime: string;
  estimatedBets: number;
  intensity: 'low' | 'medium' | 'high';
  sessionType: 'morning_rush' | 'lunch_break' | 'evening_prime' | 'night_calm' | 'weekend_leisure';
  motivation: string;
  expectedProfitMargin: number;
  recommendedStake: number;
}

interface DailySchedule {
  date: string;
  timezone: string;
  sunrise: string;
  sunset: string;
  businessHours: {
    start: string;
    end: string;
  };
  sessions: BettingSession[];
  totalEstimatedBets: number;
  peakHours: string[];
  avoidHours: string[];
}

interface AlternativeSlot {
  startTime: string;
  endTime: string;
  reason: string;
  expectedQuality: 'high' | 'medium' | 'low';
  marketActivity: string[];
}

const INTENSITY_COLORS = {
  low: 'bg-green-200 border-green-300 text-green-800',
  medium: 'bg-yellow-200 border-yellow-300 text-yellow-800',
  high: 'bg-red-200 border-red-300 text-red-800'
};

const SESSION_TYPE_ICONS = {
  morning_rush: Sun,
  lunch_break: Clock,
  evening_prime: TrendingUp,
  night_calm: Moon,
  weekend_leisure: Calendar
};

export function SessionScheduleHeatmap() {
  const [schedule, setSchedule] = useState<DailySchedule | null>(null);
  const [alternatives, setAlternatives] = useState<{
    alternatives: AlternativeSlot[];
    reasons: string[];
  } | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [userCountry, setUserCountry] = useState<string>('IT');
  const [birthDate, setBirthDate] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadSchedule();
  }, [selectedDate, userCountry, birthDate]);

  const loadSchedule = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        date: selectedDate,
        country: userCountry
      });
      
      if (birthDate) {
        params.append('birthDate', birthDate);
      }

      const response = await fetch(`/api/user-schedule?${params}`);
      if (response.ok) {
        const data = await response.json();
        setSchedule(data.data);
      } else {
        throw new Error('Failed to load schedule');
      }
    } catch (error) {
      console.error('Error loading schedule:', error);
      toast({
        title: "Errore nel caricamento",
        description: "Impossibile caricare il programma giornaliero",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadAlternatives = async () => {
    try {
      const response = await fetch('/api/user-schedule/alternatives');
      if (response.ok) {
        const data = await response.json();
        setAlternatives(data.data);
        setShowAlternatives(true);
      }
    } catch (error) {
      console.error('Error loading alternatives:', error);
      toast({
        title: "Errore",
        description: "Impossibile caricare alternative",
        variant: "destructive"
      });
    }
  };

  const updateUserPattern = async (sessionData: {
    actualBettingTime: string;
    sessionDuration: number;
    betCount: number;
  }) => {
    try {
      const response = await fetch('/api/user-schedule/update-pattern', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sessionData)
      });

      if (response.ok) {
        toast({
          title: "Pattern aggiornato",
          description: "Il tuo profilo comportamentale è stato aggiornato",
        });
        await loadSchedule(); // Reload with updated pattern
      }
    } catch (error) {
      console.error('Error updating pattern:', error);
    }
  };

  const generateHeatmapHours = () => {
    const hours = [];
    for (let i = 0; i < 24; i++) {
      const hourStr = `${i.toString().padStart(2, '0')}:00`;
      const isPeak = schedule?.peakHours.includes(hourStr);
      const isAvoid = schedule?.avoidHours.includes(hourStr);
      const hasSession = schedule?.sessions.some(session => {
        const sessionHour = new Date(session.startTime).getHours();
        return sessionHour === i;
      });

      let intensity: 'low' | 'medium' | 'high' = 'low';
      if (hasSession) {
        const session = schedule?.sessions.find(s => new Date(s.startTime).getHours() === i);
        intensity = session?.intensity || 'low';
      }

      hours.push({
        hour: i,
        hourStr,
        isPeak,
        isAvoid,
        hasSession,
        intensity,
        session: hasSession ? schedule?.sessions.find(s => new Date(s.startTime).getHours() === i) : null
      });
    }
    return hours;
  };

  const renderSessionCard = (session: BettingSession) => {
    const Icon = SESSION_TYPE_ICONS[session.sessionType];
    const startTime = new Date(session.startTime).toLocaleTimeString('it-IT', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    const endTime = new Date(session.endTime).toLocaleTimeString('it-IT', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    const duration = Math.round((new Date(session.endTime).getTime() - new Date(session.startTime).getTime()) / 60000);

    return (
      <Card key={session.id} className={`border-l-4 ${INTENSITY_COLORS[session.intensity].replace('bg-', 'border-l-')}`}>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Icon className="w-4 h-4" />
              <span>{startTime} - {endTime}</span>
            </div>
            <Badge className={INTENSITY_COLORS[session.intensity]}>
              {session.intensity.toUpperCase()}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className="font-medium">{duration}min</div>
              <div className="text-gray-500">Durata</div>
            </div>
            <div className="text-center">
              <div className="font-medium">{session.estimatedBets}</div>
              <div className="text-gray-500">Scommesse</div>
            </div>
            <div className="text-center">
              <div className="font-medium">{session.expectedProfitMargin.toFixed(1)}%</div>
              <div className="text-gray-500">Profitto</div>
            </div>
          </div>

          <div className="text-xs text-gray-700 bg-gray-50 p-2 rounded">
            {session.motivation}
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">Stake consigliato:</span>
            <span className="font-medium">€{session.recommendedStake}</span>
          </div>

          <Button
            size="sm"
            variant="outline"
            className="w-full"
            onClick={() => {
              const sessionData = {
                actualBettingTime: session.startTime,
                sessionDuration: duration,
                betCount: session.estimatedBets
              };
              updateUserPattern(sessionData);
            }}
          >
            <Target className="w-3 h-3 mr-1" />
            Usa Questa Sessione
          </Button>
        </CardContent>
      </Card>
    );
  };

  const renderHeatmap = () => {
    if (!schedule) return null;

    const hours = generateHeatmapHours();

    return (
      <div className="grid grid-cols-12 gap-1 p-4 bg-gray-50 rounded-lg">
        {hours.map((hour) => (
          <TooltipProvider key={hour.hour}>
            <Tooltip>
              <TooltipTrigger>
                <div
                  className={`
                    h-8 w-8 rounded text-xs flex items-center justify-center cursor-pointer
                    ${hour.hasSession ? INTENSITY_COLORS[hour.intensity] : 'bg-gray-200 text-gray-500'}
                    ${hour.isPeak ? 'ring-2 ring-blue-400' : ''}
                    ${hour.isAvoid ? 'opacity-50' : ''}
                  `}
                >
                  {hour.hour}
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <div className="text-center">
                  <div className="font-medium">{hour.hourStr}</div>
                  {hour.hasSession && (
                    <div className="text-xs">
                      {hour.session?.sessionType.replace('_', ' ')} - {hour.session?.estimatedBets} scommesse
                    </div>
                  )}
                  {hour.isPeak && <div className="text-xs text-blue-400">🔥 Ora di punta</div>}
                  {hour.isAvoid && <div className="text-xs text-gray-400">⚠️ Da evitare</div>}
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ))}
      </div>
    );
  };

  const renderAlternatives = () => {
    if (!showAlternatives || !alternatives) return null;

    return (
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-800">
            <Lightbulb className="w-5 h-5" />
            Orari Alternativi Consigliati
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {alternatives.reasons.length > 0 && (
            <div className="bg-orange-100 p-3 rounded-lg">
              <div className="font-medium text-orange-800 text-sm mb-2">Perché suggeriamo alternative:</div>
              {alternatives.reasons.map((reason, index) => (
                <div key={index} className="text-xs text-orange-700 flex items-start gap-1">
                  <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-3">
            {alternatives.alternatives.map((alt, index) => (
              <div key={index} className="bg-white p-3 rounded-lg border border-orange-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{alt.startTime} - {alt.endTime}</span>
                  <Badge 
                    variant="outline"
                    className={
                      alt.expectedQuality === 'high' ? 'border-green-500 text-green-700' :
                      alt.expectedQuality === 'medium' ? 'border-yellow-500 text-yellow-700' :
                      'border-gray-500 text-gray-700'
                    }
                  >
                    {alt.expectedQuality.toUpperCase()}
                  </Badge>
                </div>
                <div className="text-xs text-gray-600 mb-2">{alt.reason}</div>
                <div className="flex flex-wrap gap-1">
                  {alt.marketActivity.map((market) => (
                    <Badge key={market} variant="secondary" className="text-xs">
                      {market}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Programma Sessioni di Betting
        </h2>
        <div className="flex items-center gap-2">
          <Button onClick={loadAlternatives} variant="outline" size="sm">
            <Lightbulb className="w-4 h-4 mr-1" />
            Suggerimenti
          </Button>
          <Button onClick={loadSchedule} variant="outline" size="sm">
            Aggiorna
          </Button>
        </div>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Personalizzazione</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-medium text-gray-700">Data</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-700">Paese</label>
            <select
              value={userCountry}
              onChange={(e) => setUserCountry(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
            >
              <option value="IT">🇮🇹 Italia</option>
              <option value="GB">🇬🇧 Regno Unito</option>
              <option value="DE">🇩🇪 Germania</option>
              <option value="FR">🇫🇷 Francia</option>
              <option value="ES">🇪🇸 Spagna</option>
              <option value="US">🇺🇸 Stati Uniti</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-700">Data di Nascita (opzionale)</label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
            />
          </div>
        </CardContent>
      </Card>

      {/* Loading State */}
      {isLoading && (
        <Card>
          <CardContent className="text-center py-8">
            <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-gray-500">Generazione programma personalizzato...</p>
          </CardContent>
        </Card>
      )}

      {/* Schedule Overview */}
      {schedule && !isLoading && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-sm">
                <span>Panoramica Giornaliera - {new Date(schedule.date).toLocaleDateString('it-IT')}</span>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" />
                  {schedule.timezone}
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="text-center">
                  <Sun className="w-4 h-4 mx-auto mb-1 text-yellow-500" />
                  <div className="font-medium">{schedule.sunrise}</div>
                  <div className="text-gray-500 text-xs">Alba</div>
                </div>
                <div className="text-center">
                  <Moon className="w-4 h-4 mx-auto mb-1 text-blue-500" />
                  <div className="font-medium">{schedule.sunset}</div>
                  <div className="text-gray-500 text-xs">Tramonto</div>
                </div>
                <div className="text-center">
                  <Clock className="w-4 h-4 mx-auto mb-1 text-green-500" />
                  <div className="font-medium">{schedule.sessions.length}</div>
                  <div className="text-gray-500 text-xs">Sessioni</div>
                </div>
                <div className="text-center">
                  <Target className="w-4 h-4 mx-auto mb-1 text-purple-500" />
                  <div className="font-medium">{schedule.totalEstimatedBets}</div>
                  <div className="text-gray-500 text-xs">Scommesse</div>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium mb-2">Heatmap Oraria (0-23h)</div>
                {renderHeatmap()}
                <div className="flex items-center justify-center gap-4 mt-2 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-green-200 border border-green-300 rounded"></div>
                    <span>Bassa intensità</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-yellow-200 border border-yellow-300 rounded"></div>
                    <span>Media intensità</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-red-200 border border-red-300 rounded"></div>
                    <span>Alta intensità</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alternative Suggestions */}
          {renderAlternatives()}

          {/* Sessions List */}
          <div>
            <h3 className="text-lg font-medium mb-4">Sessioni Programmate</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {schedule.sessions.map(renderSessionCard)}
            </div>
          </div>
        </>
      )}

      {/* Empty State */}
      {!schedule && !isLoading && (
        <Card>
          <CardContent className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Nessun programma disponibile per la data selezionata</p>
            <Button onClick={loadSchedule} className="mt-4">
              Genera Programma
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}