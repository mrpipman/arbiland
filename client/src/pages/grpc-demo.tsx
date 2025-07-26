import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { AlertCircle, CheckCircle, Play, Square, Settings } from 'lucide-react';

interface GrpcStatus {
  healthy: boolean;
  status: string;
  service: string;
  timestamp: string;
}

interface OddsEntry {
  bookmaker: string;
  odd: number;
  timestamp: number;
}

export default function GrpcDemo() {
  const [status, setStatus] = useState<GrpcStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [oddsData, setOddsData] = useState<string>(`[
  {"bookmaker": "bet365_home", "odd": 2.1, "timestamp": ${Date.now() - 3600000}},
  {"bookmaker": "william_hill_home", "odd": 2.0, "timestamp": ${Date.now() - 1800000}},
  {"bookmaker": "pinnacle_home", "odd": 2.15, "timestamp": ${Date.now()}},
  {"bookmaker": "bet365_draw", "odd": 3.4, "timestamp": ${Date.now() - 3600000}},
  {"bookmaker": "william_hill_draw", "odd": 3.5, "timestamp": ${Date.now() - 1800000}},
  {"bookmaker": "pinnacle_draw", "odd": 3.3, "timestamp": ${Date.now()}},
  {"bookmaker": "bet365_away", "odd": 3.2, "timestamp": ${Date.now() - 3600000}},
  {"bookmaker": "william_hill_away", "odd": 3.1, "timestamp": ${Date.now() - 1800000}},
  {"bookmaker": "pinnacle_away", "odd": 3.0, "timestamp": ${Date.now()}}
]`);
  const [predictions, setPredictions] = useState<any>(null);
  const { toast } = useToast();

  const checkGrpcStatus = async () => {
    try {
      setIsLoading(true);
      const response = await apiRequest('GET', '/api/grpc/status');
      const data = await response.json();
      setStatus(data);
      
      toast({
        title: "Stato gRPC aggiornato",
        description: data.healthy ? "Servizio attivo" : "Servizio non disponibile"
      });
    } catch (error: any) {
      toast({
        title: "Errore",
        description: "Impossibile verificare lo stato gRPC",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const startGrpcService = async () => {
    try {
      setIsLoading(true);
      const response = await apiRequest('POST', '/api/grpc/start');
      const data = await response.json();
      
      if (data.success) {
        toast({
          title: "Servizio avviato",
          description: "gRPC service started successfully"
        });
        await checkGrpcStatus();
      }
    } catch (error: any) {
      toast({
        title: "Errore avvio",
        description: error.message || "Errore durante l'avvio del servizio gRPC",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const stopGrpcService = async () => {
    try {
      setIsLoading(true);
      const response = await apiRequest('POST', '/api/grpc/stop');
      const data = await response.json();
      
      if (data.success) {
        toast({
          title: "Servizio fermato",
          description: "gRPC service stopped successfully"
        });
        await checkGrpcStatus();
      }
    } catch (error: any) {
      toast({
        title: "Errore stop",
        description: error.message || "Errore durante l'arresto del servizio gRPC",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const testPrediction = async () => {
    try {
      setIsLoading(true);
      
      // Parse odds data
      const oddsHistory: OddsEntry[] = JSON.parse(oddsData);
      
      // Test ML prediction endpoint
      const response = await apiRequest('POST', '/api/predict-probability', {
        eventIds: ['test_match_001'],
        modelVersion: 'grpc-ensemble-v1.0',
        features: {
          odds_history: JSON.stringify(oddsHistory)
        }
      });
      
      const data = await response.json();
      setPredictions(data);
      
      toast({
        title: "Predizione completata",
        description: `Successo: ${data.success ? 'Sì' : 'No'}`
      });
      
    } catch (error: any) {
      toast({
        title: "Errore predizione",
        description: error.message || "Errore durante la predizione ML",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const testPythonMLPrediction = async () => {
    try {
      setIsLoading(true);
      const oddsArray = JSON.parse(oddsData);
      
      const response = await apiRequest('POST', '/api/python-ml/predict', {
        oddsHistory: oddsArray
      });
      const data = await response.json();
      setPredictions({...data, source: 'python-grpc'});
      
      toast({
        title: "Python ML Predizione",
        description: `Probabilità: ${data.probabilities?.join(', ') || 'Errore'}`
      });
    } catch (error: any) {
      toast({
        title: "Errore Python ML",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const testPythonMLClassify = async () => {
    try {
      setIsLoading(true);
      const oddsArray = JSON.parse(oddsData);
      
      const response = await apiRequest('POST', '/api/python-ml/classify', {
        oddsHistory: oddsArray
      });
      const data = await response.json();
      setPredictions({...data, source: 'python-grpc-classify'});
      
      toast({
        title: "Python ML Classificazione",
        description: `Value Bets: ${data.isValueBet?.join(', ') || 'Errore'}`
      });
    } catch (error: any) {
      toast({
        title: "Errore Classificazione",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const checkPythonMLStatus = async () => {
    try {
      const response = await apiRequest('GET', '/api/python-ml/status');
      const data = await response.json();
      
      toast({
        title: "Python ML Status", 
        description: data.connected ? `Connesso a ${data.host}` : "Non connesso",
        variant: data.connected ? "default" : "destructive"
      });
    } catch (error: any) {
      toast({
        title: "Errore Status",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Settings className="h-8 w-8" />
        <div>
          <h1 className="text-3xl font-bold">gRPC Service Demo</h1>
          <p className="text-muted-foreground">
            Test e gestione del servizio gRPC per predizioni ML
          </p>
        </div>
      </div>

      {/* Service Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {status?.healthy ? (
              <CheckCircle className="h-5 w-5 text-green-500" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-500" />
            )}
            Stato Servizio gRPC
          </CardTitle>
          <CardDescription>
            Controllo e gestione del servizio Predictor gRPC
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button onClick={checkGrpcStatus} disabled={isLoading}>
              Controlla Stato
            </Button>
            <Button 
              onClick={startGrpcService} 
              disabled={isLoading}
              variant="outline"
            >
              <Play className="h-4 w-4 mr-2" />
              Avvia Servizio
            </Button>
            <Button 
              onClick={stopGrpcService} 
              disabled={isLoading}
              variant="outline"
            >
              <Square className="h-4 w-4 mr-2" />
              Ferma Servizio
            </Button>
          </div>
          
          {status && (
            <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
              <div>
                <Label className="text-sm font-medium">Servizio</Label>
                <p className="text-sm">{status.service}</p>
              </div>
              <div>
                <Label className="text-sm font-medium">Stato</Label>
                <div className="flex items-center gap-2">
                  <Badge variant={status.healthy ? "default" : "destructive"}>
                    {status.healthy ? "Attivo" : "Non disponibile"}
                  </Badge>
                </div>
              </div>
              <div className="col-span-2">
                <Label className="text-sm font-medium">Dettagli</Label>
                <p className="text-sm text-muted-foreground">{status.status}</p>
              </div>
              <div className="col-span-2">
                <Label className="text-sm font-medium">Ultimo aggiornamento</Label>
                <p className="text-sm text-muted-foreground">
                  {new Date(status.timestamp).toLocaleString('it-IT')}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Prediction Test */}
      <Card>
        <CardHeader>
          <CardTitle>Test Predizioni ML</CardTitle>
          <CardDescription>
            Testa le predizioni tramite gRPC con dati odds storici
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="odds-data">Dati Odds Storici (JSON)</Label>
            <Textarea
              id="odds-data"
              value={oddsData}
              onChange={(e) => setOddsData(e.target.value)}
              rows={10}
              className="font-mono text-sm"
              placeholder="Inserisci dati odds in formato JSON..."
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <Button onClick={testPrediction} disabled={isLoading}>
              Predizione TypeScript
            </Button>
            <Button onClick={testPythonMLPrediction} disabled={isLoading} variant="outline">
              Python ML Predict
            </Button>
            <Button onClick={testPythonMLClassify} disabled={isLoading} variant="outline">
              Python ML Classify
            </Button>
            <Button onClick={checkPythonMLStatus} disabled={isLoading} variant="secondary">
              Python ML Status
            </Button>
          </div>
          
          {predictions && (
            <div className="p-4 bg-muted rounded-lg">
              <Label className="text-sm font-medium">Risultati Predizione</Label>
              <pre className="text-sm mt-2 overflow-auto">
                {JSON.stringify(predictions, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      {/* gRPC Protocol Info */}
      <Card>
        <CardHeader>
          <CardTitle>Protocollo gRPC</CardTitle>
          <CardDescription>
            Informazioni sui servizi e messaggi definiti nel proto
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold">Servizi Disponibili</h4>
              <ul className="list-disc list-inside text-sm space-y-1 ml-4">
                <li><code>PredictTrueProbability</code> - Predizione probabilità vere</li>
                <li><code>ClassifyValueBet</code> - Classificazione value bet</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold">Messaggi Proto</h4>
              <div className="text-sm space-y-2 ml-4">
                <div>
                  <code className="bg-muted px-1 rounded">PredictRequest</code>
                  <p className="text-muted-foreground">
                    Contains repeated OddsHistory entries
                  </p>
                </div>
                <div>
                  <code className="bg-muted px-1 rounded">OddsHistory</code>
                  <p className="text-muted-foreground">
                    bookmaker (string), odd (float), timestamp (int64)
                  </p>
                </div>
                <div>
                  <code className="bg-muted px-1 rounded">PredictResponse</code>
                  <p className="text-muted-foreground">
                    repeated float probabilities (one per event)
                  </p>
                </div>
                <div>
                  <code className="bg-muted px-1 rounded">ClassifyResponse</code>
                  <p className="text-muted-foreground">
                    repeated bool is_value_bet
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}