import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle, Chrome, ExternalLink, Activity, Target, TrendingUp } from 'lucide-react';

export default function ExtensionDemo() {
  const { toast } = useToast();
  const [testBetData, setTestBetData] = useState(null);

  // Fetch navigation stats
  const { data: stats, refetch: refetchStats } = useQuery({
    queryKey: ['/api/betslip-navigation-stats'],
    queryFn: () => apiRequest('GET', '/api/betslip-navigation-stats'),
    refetchInterval: 5000, // Refresh every 5 seconds
  });

  const simulateBetslipNavigation = async () => {
    const mockBetData = {
      bookmaker: 'bet365',
      selectionId: 'match_winner_home',
      marketId: 'full_time_result',
      eventName: 'Manchester United vs Liverpool',
      odds: '2.85',
      stake: '25.00'
    };

    const trackingData = {
      betData: mockBetData,
      generatedUrl: `https://www.bet365.com/#/AC/B1/C1/D1002/E12345/F3/P^${mockBetData.selectionId}`,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      bookmakerSite: window.location.hostname
    };

    try {
      const response = await apiRequest('POST', '/api/track-betslip-navigation', trackingData);
      
      if (response.success) {
        setTestBetData(mockBetData);
        refetchStats();
        toast({
          title: "Navigazione Betslip Tracciata! 🎯",
          description: `Simulata navigazione a ${mockBetData.bookmaker} per ${mockBetData.eventName}`,
        });
      }
    } catch (error) {
      console.error('Tracking failed:', error);
      toast({
        title: "Errore Tracking",
        description: "Impossibile tracciare la navigazione",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Chrome className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold">Chrome Extension Demo</h1>
        </div>
        <p className="text-muted-foreground">
          Prova il sistema di intercettazione "Place Bet" e navigazione diretta al betslip
        </p>
      </div>

      {/* Main Features */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Feature Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Funzionalità Chrome Extension
            </CardTitle>
            <CardDescription>
              Automazione intelligente per bookmaker popolari
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm">Intercettazione click "Place Bet"</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm">Generazione URL betslip automatica</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm">Validazione autenticazione utente</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm">Tracking navigazione in tempo reale</span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-semibold mb-2">Bookmaker Supportati:</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Bet365</Badge>
                <Badge variant="secondary">William Hill</Badge>
                <Badge variant="secondary">Pinnacle</Badge>
                <Badge variant="secondary">Betfair</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Demo */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Demo Interattivo
            </CardTitle>
            <CardDescription>
              Simula l'intercettazione di un click "Place Bet"
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={simulateBetslipNavigation}
              className="w-full"
              size="lg"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Simula Navigazione Betslip
            </Button>

            {testBetData && (
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2">Ultimo Test Riuscito:</h4>
                <div className="text-sm text-green-700 space-y-1">
                  <div><strong>Bookmaker:</strong> {testBetData.bookmaker}</div>
                  <div><strong>Evento:</strong> {testBetData.eventName}</div>
                  <div><strong>Quote:</strong> {testBetData.odds}</div>
                  <div><strong>Stake:</strong> €{testBetData.stake}</div>
                </div>
              </div>
            )}

            <div className="text-xs text-muted-foreground">
              <strong>Nota:</strong> In produzione, questo si attiva automaticamente quando 
              l'utente clicca "Place Bet" su un sito bookmaker supportato.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Statistiche Navigazione
          </CardTitle>
          <CardDescription>
            Monitoraggio in tempo reale delle navigazioni betslip
          </CardDescription>
        </CardHeader>
        <CardContent>
          {stats ? (
            <div className="grid md:grid-cols-3 gap-6">
              {/* Total Stats */}
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-blue-600">
                  {stats.total_navigations}
                </div>
                <div className="text-sm text-muted-foreground">
                  Navigazioni Totali
                </div>
              </div>

              {/* Bookmaker Breakdown */}
              <div className="space-y-2">
                <h4 className="font-semibold">Breakdown per Bookmaker:</h4>
                <div className="space-y-1">
                  {Object.entries(stats.bookmaker_breakdown || {}).map(([bookmaker, count]) => (
                    <div key={bookmaker} className="flex justify-between text-sm">
                      <span className="capitalize">{bookmaker}</span>
                      <Badge variant="outline">{count}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="space-y-2">
                <h4 className="font-semibold">Attività Recente:</h4>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {stats.recent_activity?.slice(0, 5).map((activity, index) => (
                    <div key={index} className="text-sm p-2 bg-gray-50 rounded">
                      <div className="font-medium capitalize">{activity.bookmaker}</div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(activity.timestamp).toLocaleTimeString('it-IT')}
                      </div>
                    </div>
                  )) || (
                    <div className="text-sm text-muted-foreground italic">
                      Nessuna attività recente
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              Caricamento statistiche...
            </div>
          )}
        </CardContent>
      </Card>

      {/* Technical Details */}
      <Card>
        <CardHeader>
          <CardTitle>Dettagli Tecnici</CardTitle>
          <CardDescription>
            Come funziona il sistema di intercettazione
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">1. Intercettazione Click</h4>
              <p className="text-sm text-muted-foreground">
                La extension monitora i click sui pulsanti "Place Bet" usando selettori CSS 
                specifici per ogni bookmaker.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">2. Estrazione Dati</h4>
              <p className="text-sm text-muted-foreground">
                Estrae automaticamente dati della scommessa (quote, evento, selezione) 
                dalla pagina del bookmaker.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">3. Validazione Auth</h4>
              <p className="text-sm text-muted-foreground">
                Verifica che l'utente sia autenticato nell'app BetFlow prima di procedere 
                con la navigazione.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">4. Navigazione Diretta</h4>
              <p className="text-sm text-muted-foreground">
                Genera URL betslip personalizzati e naviga direttamente alla pagina di 
                conferma scommessa.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}