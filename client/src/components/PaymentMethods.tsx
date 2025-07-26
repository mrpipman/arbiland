import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertTriangle, CheckCircle, CreditCard, Wallet, Building2, DollarSign, Clock, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PaymentMethodStats {
  id: string;
  name: string;
  type: 'card' | 'ewallet' | 'bank_transfer' | 'crypto';
  icon: typeof CreditCard;
  dailyUsage: number;
  dailyAmount: number;
  monthlyUsage: number;
  monthlyAmount: number;
  lastUsed: string;
  isActive: boolean;
  preferences: {
    maxAmtPerMethod: number;
    maxFreqPerMethod: number;
    priority: number;
  };
}

interface PaymentRecommendation {
  methodId: string;
  method: PaymentMethodStats;
  score: number;
  reasons: string[];
  utilizationRatio: number;
  amountRatio: number;
  isRecommended: boolean;
}

const PAYMENT_METHOD_ICONS = {
  card: CreditCard,
  ewallet: Wallet,
  bank_transfer: Building2,
  crypto: DollarSign
};

export function PaymentMethods() {
  const [methods, setMethods] = useState<PaymentMethodStats[]>([]);
  const [depositAmount, setDepositAmount] = useState<number>(100);
  const [recommendation, setRecommendation] = useState<PaymentRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadPaymentMethods();
  }, []);

  useEffect(() => {
    if (depositAmount > 0 && methods.length > 0) {
      getPaymentRecommendation(depositAmount);
    }
  }, [depositAmount, methods]);

  const loadPaymentMethods = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/payment/methods');
      if (response.ok) {
        const data = await response.json();
        setMethods(data.methods || []);
      }
    } catch (error) {
      console.error('Error loading payment methods:', error);
      toast({
        title: "Errore nel caricamento",
        description: "Impossibile caricare i metodi di pagamento",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getPaymentRecommendation = async (amount: number) => {
    try {
      const response = await fetch('/api/payment/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount })
      });

      if (response.ok) {
        const data = await response.json();
        setRecommendation(data.recommendation);
        
        if (data.recommendation?.isRecommended) {
          toast({
            title: "Metodo consigliato",
            description: `${data.recommendation.method.name} è ottimale per questo importo`,
            duration: 3000
          });
        }
      }
    } catch (error) {
      console.error('Error getting recommendation:', error);
    }
  };

  const processDeposit = async (methodId: string) => {
    setIsProcessing(true);
    try {
      const response = await fetch('/api/payment/deposit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          methodId,
          amount: depositAmount
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        toast({
          title: "Deposito completato",
          description: `€${depositAmount} depositati con successo tramite ${data.methodName}`,
        });

        // Ricarica statistiche aggiornate
        await loadPaymentMethods();
        await getPaymentRecommendation(depositAmount);
        
      } else {
        const error = await response.json();
        toast({
          title: "Errore nel deposito",
          description: error.message || "Errore durante il deposito",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error processing deposit:', error);
      toast({
        title: "Errore di connessione",
        description: "Impossibile processare il deposito",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const renderMethodCard = (method: PaymentMethodStats) => {
    const Icon = PAYMENT_METHOD_ICONS[method.type];
    const utilizationPercent = (method.dailyUsage / method.preferences.maxFreqPerMethod) * 100;
    const amountPercent = (method.dailyAmount / method.preferences.maxAmtPerMethod) * 100;
    const isNearLimit = utilizationPercent > 80 || amountPercent > 80;
    const isRecommended = recommendation?.methodId === method.id;

    return (
      <Card 
        key={method.id} 
        className={`relative ${isRecommended ? 'ring-2 ring-blue-500 border-blue-200' : ''} ${!method.isActive ? 'opacity-60' : ''}`}
      >
        {isRecommended && (
          <div className="absolute -top-2 -right-2">
            <Badge className="bg-blue-500 text-white">
              <CheckCircle className="w-3 h-3 mr-1" />
              Consigliato
            </Badge>
          </div>
        )}
        
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Icon className="w-4 h-4" />
              <span>{method.name}</span>
            </div>
            <div className="flex items-center gap-1">
              {isNearLimit && (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Vicino ai limiti giornalieri</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
              <Badge variant={method.isActive ? 'default' : 'secondary'}>
                {method.isActive ? 'Attivo' : 'Inattivo'}
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {/* Usage Statistics */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-600">Utilizzi oggi</span>
                <span className="font-medium">{method.dailyUsage}/{method.preferences.maxFreqPerMethod}</span>
              </div>
              <Progress value={utilizationPercent} className="h-1" />
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-600">Importo oggi</span>
                <span className="font-medium">€{method.dailyAmount}/{method.preferences.maxAmtPerMethod}</span>
              </div>
              <Progress value={amountPercent} className="h-1" />
            </div>
          </div>

          {/* Monthly Stats */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t text-xs">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <div className="text-center">
                    <Clock className="w-3 h-3 mx-auto mb-1 text-gray-500" />
                    <div className="font-medium">{method.monthlyUsage}</div>
                    <div className="text-gray-500">Mese</div>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Utilizzi questo mese</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <div className="text-center">
                    <TrendingUp className="w-3 h-3 mx-auto mb-1 text-gray-500" />
                    <div className="font-medium">€{method.monthlyAmount}</div>
                    <div className="text-gray-500">Totale</div>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Importo totale questo mese</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <div className="text-center">
                    <div className="w-3 h-3 mx-auto mb-1 bg-blue-500 rounded-full"></div>
                    <div className="font-medium">{method.preferences.priority}</div>
                    <div className="text-gray-500">Priorità</div>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Priorità del metodo (1=alta)</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          {/* Action Button */}
          <Button
            onClick={() => processDeposit(method.id)}
            disabled={!method.isActive || isProcessing}
            variant={isRecommended ? 'default' : 'outline'}
            size="sm"
            className="w-full mt-3"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin w-3 h-3 mr-2 border-2 border-current border-t-transparent rounded-full" />
                Elaborazione...
              </>
            ) : (
              `Deposita €${depositAmount}`
            )}
          </Button>

          {/* Last Used */}
          <div className="text-xs text-gray-500 text-center">
            Ultimo utilizzo: {method.lastUsed ? new Date(method.lastUsed).toLocaleDateString('it-IT') : 'Mai'}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderRecommendationDetails = () => {
    if (!recommendation) return null;

    return (
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm text-blue-800">
            <CheckCircle className="w-4 h-4" />
            Raccomandazione Intelligente
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm">
          <div className="mb-3">
            <div className="font-medium text-blue-900">
              {recommendation.method.name} (Score: {recommendation.score.toFixed(1)})
            </div>
            <div className="text-blue-700 text-xs">
              Utilizzo: {(recommendation.utilizationRatio * 100).toFixed(1)}% • 
              Importo: {(recommendation.amountRatio * 100).toFixed(1)}%
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="font-medium text-blue-800 text-xs">Ragioni:</div>
            {recommendation.reasons.map((reason, index) => (
              <div key={index} className="text-xs text-blue-700 flex items-start gap-1">
                <span className="text-blue-500">•</span>
                <span>{reason}</span>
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
        <h2 className="text-xl font-semibold">Metodi di Pagamento</h2>
        <Button onClick={loadPaymentMethods} variant="outline" size="sm">
          Aggiorna
        </Button>
      </div>

      {/* Deposit Amount Input */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Importo Deposito</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Label htmlFor="amount" className="text-xs">Importo (€)</Label>
              <Input
                id="amount"
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(Number(e.target.value))}
                min="10"
                max="10000"
                step="10"
                className="mt-1"
              />
            </div>
            <div className="text-xs text-gray-500">
              <div>Min: €10</div>
              <div>Max: €10,000</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendation Details */}
      {renderRecommendationDetails()}

      {/* Payment Methods Grid */}
      {isLoading ? (
        <div className="text-center py-8">
          <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-500">Caricamento metodi di pagamento...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {methods.map(renderMethodCard)}
        </div>
      )}

      {methods.length === 0 && !isLoading && (
        <Card>
          <CardContent className="text-center py-8">
            <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Nessun metodo di pagamento configurato</p>
            <Button variant="outline" className="mt-4">
              Aggiungi Metodo
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}