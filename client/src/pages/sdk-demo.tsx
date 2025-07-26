import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Download, FileCode, PlayCircle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SDKDemo() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [sdkStatus, setSDKStatus] = useState<'idle' | 'generated' | 'testing' | 'tested'>('idle');
  const { toast } = useToast();

  const generateSDK = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-sdk', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        setSDKStatus('generated');
        toast({
          title: "SDK Generati con Successo",
          description: "SDK TypeScript e Python pronti per il download",
        });
      } else {
        throw new Error('Errore nella generazione SDK');
      }
    } catch (error) {
      toast({
        title: "Errore Generazione SDK",
        description: "Si è verificato un errore durante la generazione",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const testSDK = async () => {
    setSDKStatus('testing');
    try {
      const response = await fetch('/api/test-sdk', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        setSDKStatus('tested');
        toast({
          title: "Test SDK Completati",
          description: "Tutti i test degli SDK sono passati con successo",
        });
      } else {
        throw new Error('Errore nei test SDK');
      }
    } catch (error) {
      toast({
        title: "Errore Test SDK",
        description: "Alcuni test degli SDK non sono riusciti",
        variant: "destructive",
      });
    }
  };

  const downloadSDK = (type: 'typescript' | 'python') => {
    const url = `/api/download-sdk/${type}`;
    const link = document.createElement('a');
    link.href = url;
    link.download = `arbiboard-sdk-${type}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">SDK Client ArbiBoard</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          SDK ufficiali per integrare le API ArbiBoard nelle tue applicazioni. 
          Supporta TypeScript/JavaScript e Python con esempi completi e documentazione.
        </p>
      </div>

      {/* Status Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="h-5 w-5" />
            Stato SDK
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Badge variant={sdkStatus === 'idle' ? 'secondary' : 'default'}>
              {sdkStatus === 'idle' && 'Non Generati'}
              {sdkStatus === 'generated' && 'Generati'}
              {sdkStatus === 'testing' && 'Testing...'}
              {sdkStatus === 'tested' && 'Testati'}
            </Badge>
            
            <div className="flex gap-2">
              <Button 
                onClick={generateSDK} 
                disabled={isGenerating}
                variant={sdkStatus === 'idle' ? 'default' : 'outline'}
              >
                <PlayCircle className="h-4 w-4 mr-2" />
                {isGenerating ? 'Generando...' : 'Genera SDK'}
              </Button>
              
              {sdkStatus === 'generated' && (
                <Button onClick={testSDK} variant="outline">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Test SDK
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SDK Tabs */}
      <Tabs defaultValue="typescript" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="typescript">TypeScript/JavaScript</TabsTrigger>
          <TabsTrigger value="python">Python</TabsTrigger>
        </TabsList>

        <TabsContent value="typescript" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>@arbiboard/sdk</CardTitle>
              <CardDescription>
                SDK TypeScript/JavaScript completo con tipizzazione e supporto ESM/CommonJS
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">15</div>
                  <div className="text-sm text-muted-foreground">Endpoints API</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">TypeScript</div>
                  <div className="text-sm text-muted-foreground">Tipizzazione completa</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">Fetch API</div>
                  <div className="text-sm text-muted-foreground">Moderno e leggero</div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Installazione</h4>
                <div className="bg-muted p-3 rounded-md font-mono text-sm">
                  npm install @arbiboard/sdk
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Esempio di utilizzo</h4>
                <div className="bg-muted p-3 rounded-md font-mono text-sm overflow-x-auto">
                  <pre>{`import { Configuration, SureBetsApi } from '@arbiboard/sdk';

const config = new Configuration({
  basePath: 'https://api.arbiboard.app',
  apiKey: 'your-api-key'
});

const api = new SureBetsApi(config);

// Ottieni SureBets
const surebets = await api.getSurebets({
  sport: 'football',
  minProfit: 2.0
});`}</pre>
                </div>
              </div>

              <Button 
                onClick={() => downloadSDK('typescript')} 
                disabled={sdkStatus === 'idle'}
                className="w-full"
              >
                <Download className="h-4 w-4 mr-2" />
                Scarica SDK TypeScript
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="python" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>arbiboard-sdk</CardTitle>
              <CardDescription>
                SDK Python con supporto completo per Python 3.8+ e tipo hints
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">15</div>
                  <div className="text-sm text-muted-foreground">Endpoints API</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">Python 3.8+</div>
                  <div className="text-sm text-muted-foreground">Compatibilità moderna</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">Type Hints</div>
                  <div className="text-sm text-muted-foreground">Tipizzazione completa</div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Installazione</h4>
                <div className="bg-muted p-3 rounded-md font-mono text-sm">
                  pip install arbiboard-sdk
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Esempio di utilizzo</h4>
                <div className="bg-muted p-3 rounded-md font-mono text-sm overflow-x-auto">
                  <pre>{`import arbiboard_sdk
from arbiboard_sdk.api import sure_bets_api
from arbiboard_sdk.model.get_surebets_request import GetSurebetsRequest

# Configurazione
configuration = arbiboard_sdk.Configuration(
    host="https://api.arbiboard.app",
    api_key={'X-API-KEY': 'your-api-key'}
)

# Client API
with arbiboard_sdk.ApiClient(configuration) as api_client:
    api_instance = sure_bets_api.SureBetsApi(api_client)
    
    # Ottieni SureBets
    response = api_instance.get_surebets(
        sport="football",
        min_profit=2.0
    )`}</pre>
                </div>
              </div>

              <Button 
                onClick={() => downloadSDK('python')} 
                disabled={sdkStatus === 'idle'}
                className="w-full"
              >
                <Download className="h-4 w-4 mr-2" />
                Scarica SDK Python
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <FileCode className="h-4 w-4" />
              API Complete
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Tutti gli endpoint ArbiBoard: SureBets, ML Predictions, Dutch Matching, Notifications
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Code className="h-4 w-4" />
              Tipizzazione
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              TypeScript completo e Python type hints per sviluppo sicuro
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Testato
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Suite di test completa con validazione di tutti gli endpoints
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Download className="h-4 w-4" />
              Pronto
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Documentazione completa ed esempi per iniziare subito
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}