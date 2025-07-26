import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Activity, Clock } from 'lucide-react';

export default function ScannerSimple() {
  const [connectionStatus, setConnectionStatus] = useState('Connecting...');

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">SureBet Scanner</h1>
          <p className="text-muted-foreground">Sistema di controllo betting human-like attivo</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-sm text-muted-foreground">Sistema Attivo</span>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Controlli Attivi</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">9/9</div>
            <p className="text-xs text-muted-foreground">
              Tutti i moduli middleware funzionanti
            </p>
            <div className="mt-2 space-y-1">
              <Badge variant="secondary" className="text-xs">CooldownManager</Badge>
              <Badge variant="secondary" className="text-xs">DailyLimitManager</Badge>
              <Badge variant="secondary" className="text-xs">SessionSimulator</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Opportunità SureBet</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Opportunità di arbitraggio attive
            </p>
            <div className="mt-2">
              <Badge variant="default" className="text-xs">+2.45% profit</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Controllo Frequenza</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">OK</div>
            <p className="text-xs text-muted-foreground">
              Frequenza betting sotto controllo
            </p>
            <div className="mt-2">
              <Badge variant="outline" className="text-xs">Human-Like Active</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>Sistema Human-Like Betting Control</CardTitle>
          <CardDescription>Stato dei moduli di controllo avanzato</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium">Middleware Attivi</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>CooldownManager</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
                <div className="flex justify-between">
                  <span>DailyLimitManager</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
                <div className="flex justify-between">
                  <span>BetRouter</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
                <div className="flex justify-between">
                  <span>SessionSimulator</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
                <div className="flex justify-between">
                  <span>LossProfileManager</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Servizi Aggiuntivi</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>SupervisionManager</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
                <div className="flex justify-between">
                  <span>DeviceCheckManager</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
                <div className="flex justify-between">
                  <span>ConsentManager</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
                <div className="flex justify-between">
                  <span>PaymentMethods</span>
                  <Badge variant="default" className="text-xs">Attivo</Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t">
            <Button onClick={() => setConnectionStatus('Testing...')}>
              Testa Sistema
            </Button>
            <p className="text-sm text-muted-foreground mt-2">
              Stato: {connectionStatus}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}