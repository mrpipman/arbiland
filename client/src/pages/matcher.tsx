import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useAccessControl } from '@/hooks/useAccessControl';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from '@/lib/authUtils';
import { AccessGate } from '@/components/AccessControl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { apiRequest } from '@/lib/queryClient';
import { formatCurrency, formatPercentage } from '@/utils/format';
import { useTranslation } from 'react-i18next';
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Target, 
  Settings,
  BarChart3,
  AlertTriangle,
  Check,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

interface CalculationResult {
  totalStake: number;
  expectedProfit: number;
  roi: number;
  stakes: Array<{
    bookmaker: string;
    stake: number;
    odds: number;
  }>;
}

function StepIndicator({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
  return (
    <div className="flex items-center justify-center space-x-2 mb-8">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div key={i} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              i + 1 <= currentStep
                ? 'bg-primary-500 text-white'
                : 'bg-surface-200 text-gray-500'
            }`}
          >
            {i + 1 <= currentStep ? <Check className="w-4 h-4" /> : i + 1}
          </div>
          {i < totalSteps - 1 && (
            <div
              className={`w-8 h-1 mx-2 ${
                i + 1 < currentStep ? 'bg-primary-500' : 'bg-surface-200'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function MarketSelectionStep({ 
  selectedMarket, 
  onMarketChange, 
  onNext 
}: { 
  selectedMarket: string;
  onMarketChange: (market: string) => void;
  onNext: () => void;
}) {
  const { t } = useTranslation();

  const markets = [
    { value: 'match_winner', label: 'Match Winner', description: 'Home, Draw, Away outcomes' },
    { value: 'over_under', label: 'Over/Under 2.5', description: 'Total goals betting market' },
    { value: 'both_teams_score', label: 'Both Teams to Score', description: 'Yes/No market' },
    { value: 'correct_score', label: 'Correct Score', description: 'Exact final score' },
    { value: 'first_goalscorer', label: 'First Goalscorer', description: 'Player to score first' },
    { value: 'handicap', label: 'Asian Handicap', description: 'Handicap betting market' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Target className="w-5 h-5 mr-2" />
          Select Betting Market
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {markets.map((market) => (
            <div
              key={market.value}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedMarket === market.value
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-surface-300 hover:border-surface-400'
              }`}
              onClick={() => onMarketChange(market.value)}
            >
              <h3 className="font-medium text-gray-900 mb-1">{market.label}</h3>
              <p className="text-sm text-gray-600">{market.description}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={onNext} disabled={!selectedMarket}>
            Next Step
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function BankrollInputStep({
  bankroll,
  onBankrollChange,
  commission,
  onCommissionChange,
  slippage,
  onSlippageChange,
  onNext,
  onPrev
}: {
  bankroll: string;
  onBankrollChange: (value: string) => void;
  commission: number;
  onCommissionChange: (value: number) => void;
  slippage: number;
  onSlippageChange: (value: number) => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <DollarSign className="w-5 h-5 mr-2" />
          Bankroll & Commission Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="bankroll">Total Bankroll ($)</Label>
          <Input
            id="bankroll"
            type="number"
            value={bankroll}
            onChange={(e) => onBankrollChange(e.target.value)}
            placeholder="1000"
            className="text-lg"
          />
          <p className="text-sm text-gray-500 mt-1">
            Total amount you want to allocate for this Dutch bet
          </p>
        </div>

        <Separator />

        <div>
          <Label htmlFor="commission">Commission ({formatPercentage(commission)})</Label>
          <div className="mt-2">
            <Slider
              value={[commission]}
              onValueChange={([value]) => onCommissionChange(value)}
              max={10}
              step={0.1}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span>10%</span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Bookmaker commission or margin to account for
          </p>
        </div>

        <div>
          <Label htmlFor="slippage">Slippage ({formatPercentage(slippage)})</Label>
          <div className="mt-2">
            <Slider
              value={[slippage]}
              onValueChange={([value]) => onSlippageChange(value)}
              max={5}
              step={0.1}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span>5%</span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Expected odds movement during bet placement
          </p>
        </div>

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onPrev}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button onClick={onNext} disabled={!bankroll || parseFloat(bankroll) <= 0}>
            Next Step
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function RiskAssessmentStep({
  riskLevel,
  onRiskLevelChange,
  onCalculate,
  onPrev,
  isCalculating
}: {
  riskLevel: number;
  onRiskLevelChange: (value: number) => void;
  onCalculate: () => void;
  onPrev: () => void;
  isCalculating: boolean;
}) {
  const { t } = useTranslation();

  const getRiskDescription = (level: number) => {
    if (level <= 3) return { label: 'Conservative', color: 'text-success-600', bg: 'bg-success-100' };
    if (level <= 7) return { label: 'Moderate', color: 'text-warning-600', bg: 'bg-warning-100' };
    return { label: 'Aggressive', color: 'text-error-600', bg: 'bg-error-100' };
  };

  const riskDesc = getRiskDescription(riskLevel);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <BarChart3 className="w-5 h-5 mr-2" />
          Risk Assessment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <Label>Risk Level</Label>
            <Badge className={`${riskDesc.bg} ${riskDesc.color}`}>
              {riskDesc.label}
            </Badge>
          </div>
          
          <div className="mt-2">
            <Slider
              value={[riskLevel]}
              onValueChange={([value]) => onRiskLevelChange(value)}
              max={10}
              min={1}
              step={1}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Conservative</span>
            <span>Aggressive</span>
          </div>
        </div>

        <div className="bg-surface-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Risk Level: {riskLevel}/10</h4>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center justify-between">
              <span>Expected ROI Range:</span>
              <span className="font-mono">{formatPercentage(riskLevel * 0.5)} - {formatPercentage(riskLevel * 1.2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Minimum Profit Margin:</span>
              <span className="font-mono">{formatPercentage(riskLevel * 0.3)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Max Bookmakers:</span>
              <span className="font-mono">{Math.min(2 + Math.floor(riskLevel / 2), 8)}</span>
            </div>
          </div>
        </div>

        {riskLevel >= 8 && (
          <div className="flex items-start space-x-2 p-3 bg-warning-50 border border-warning-200 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-warning-600 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-warning-800">High Risk Warning</p>
              <p className="text-warning-700">
                This risk level may result in larger potential losses. Ensure you understand the risks involved.
              </p>
            </div>
          </div>
        )}

        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={onPrev}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button onClick={onCalculate} disabled={isCalculating}>
            {isCalculating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Calculating...
              </>
            ) : (
              <>
                <Calculator className="w-4 h-4 mr-2" />
                Calculate Stakes
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ResultsStep({
  result,
  onReset
}: {
  result: CalculationResult;
  onReset: () => void;
}) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Stake</p>
                <p className="text-xl font-bold text-gray-900 font-mono">
                  {formatCurrency(result.totalStake)}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-gray-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Expected Profit</p>
                <p className="text-xl font-bold text-success-600 font-mono">
                  {formatCurrency(result.expectedProfit)}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-success-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">ROI</p>
                <p className="text-xl font-bold text-primary-600 font-mono">
                  {formatPercentage(result.roi)}
                </p>
              </div>
              <BarChart3 className="w-8 h-8 text-primary-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stakes Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Stake Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {result.stakes.map((stake, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-surface-200 rounded-lg flex items-center justify-center">
                    <span className="text-sm font-medium">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{stake.bookmaker}</h4>
                    <p className="text-sm text-gray-500">Odds: {stake.odds}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-bold text-gray-900 font-mono">
                    {formatCurrency(stake.stake)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {formatPercentage((stake.stake / result.totalStake) * 100)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-primary-50 rounded-lg">
            <h4 className="font-medium text-primary-900 mb-2">Profit Scenarios</h4>
            <div className="space-y-2 text-sm">
              {result.stakes.map((stake, index) => (
                <div key={index} className="flex justify-between">
                  <span>If {stake.bookmaker} wins:</span>
                  <span className="font-mono text-success-600">
                    +{formatCurrency((stake.stake * stake.odds) - result.totalStake)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center pt-6">
            <Button onClick={onReset} variant="outline">
              Calculate Another Bet
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function DutchMatcher() {
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedMarket, setSelectedMarket] = useState('');
  const [bankroll, setBankroll] = useState('');
  const [commission, setCommission] = useState(1);
  const [slippage, setSlippage] = useState(0.5);
  const [riskLevel, setRiskLevel] = useState(5);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculateMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/matcher/calculate', {
        market: selectedMarket,
        bankroll: parseFloat(bankroll),
        commission,
        slippage,
        riskLevel
      });
      return response.json();
    },
    onSuccess: (data) => {
      setResult(data);
      setCurrentStep(4);
      toast({
        title: "Calculation Complete",
        description: `Expected profit: ${formatCurrency(data.expectedProfit)}`,
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Calculation Failed",
        description: "Failed to calculate optimal stakes",
        variant: "destructive",
      });
    },
  });

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedMarket('');
    setBankroll('');
    setCommission(1);
    setSlippage(0.5);
    setRiskLevel(5);
    setResult(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dutch Matcher</h1>
        <p className="text-gray-600">
          Calculate optimal stake distribution for guaranteed profits across multiple bookmakers
        </p>
      </div>

      <StepIndicator currentStep={currentStep} totalSteps={4} />

      {currentStep === 1 && (
        <MarketSelectionStep
          selectedMarket={selectedMarket}
          onMarketChange={setSelectedMarket}
          onNext={() => setCurrentStep(2)}
        />
      )}

      {currentStep === 2 && (
        <BankrollInputStep
          bankroll={bankroll}
          onBankrollChange={setBankroll}
          commission={commission}
          onCommissionChange={setCommission}
          slippage={slippage}
          onSlippageChange={setSlippage}
          onNext={() => setCurrentStep(3)}
          onPrev={() => setCurrentStep(1)}
        />
      )}

      {currentStep === 3 && (
        <RiskAssessmentStep
          riskLevel={riskLevel}
          onRiskLevelChange={setRiskLevel}
          onCalculate={() => calculateMutation.mutate()}
          onPrev={() => setCurrentStep(2)}
          isCalculating={calculateMutation.isPending}
        />
      )}

      {currentStep === 4 && result && (
        <ResultsStep
          result={result}
          onReset={handleReset}
        />
      )}
    </div>
  );
}

export default function DutchMatcherPage() {
  return (
    <AccessGate feature="dutchCalculator">
      <DutchMatcher />
    </AccessGate>
  );
}
