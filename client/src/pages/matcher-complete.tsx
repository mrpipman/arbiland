import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calculator, 
  TrendingUp, 
  Target, 
  DollarSign,
  BarChart3,
  AlertTriangle,
  Check,
  ArrowRight,
  Settings
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface MatcherLeg {
  id: string;
  selection: string;
  bookmaker: string;
  odds: number;
  stake: number;
  return: number;
}

interface MatcherResult {
  totalStake: number;
  totalReturn: number;
  profit: number;
  profitMargin: number;
  legs: MatcherLeg[];
}

export default function Matcher() {
  const [activeTab, setActiveTab] = useState('dutch');
  const [stakes, setStakes] = useState<MatcherLeg[]>([
    { id: '1', selection: 'Team A Win', bookmaker: 'Bet365', odds: 2.10, stake: 0, return: 0 },
    { id: '2', selection: 'Team B Win', bookmaker: 'William Hill', odds: 3.50, stake: 0, return: 0 },
    { id: '3', selection: 'Draw', bookmaker: 'Pinnacle', odds: 3.20, stake: 0, return: 0 }
  ]);
  
  const [totalBankroll, setTotalBankroll] = useState<number>(1000);
  const [riskLevel, setRiskLevel] = useState<string>('medium');
  const [calculationMethod, setCalculationMethod] = useState<string>('equal-profit');

  // Calculate optimal Dutch betting stakes
  const calculateDutchStakes = (): MatcherResult => {
    const totalImpliedProb = stakes.reduce((sum, leg) => sum + (1 / leg.odds), 0);
    
    if (totalImpliedProb >= 1) {
      // No arbitrage possible
      return {
        totalStake: 0,
        totalReturn: 0,
        profit: 0,
        profitMargin: 0,
        legs: stakes.map(leg => ({ ...leg, stake: 0, return: 0 }))
      };
    }

    const targetReturn = totalBankroll / totalImpliedProb;
    
    const calculatedLegs: MatcherLeg[] = stakes.map(leg => {
      const optimalStake = targetReturn / leg.odds;
      return {
        ...leg,
        stake: optimalStake,
        return: optimalStake * leg.odds
      };
    });

    const totalStake = calculatedLegs.reduce((sum, leg) => sum + leg.stake, 0);
    const profit = targetReturn - totalStake;
    const profitMargin = (profit / totalStake) * 100;

    return {
      totalStake,
      totalReturn: targetReturn,
      profit,
      profitMargin,
      legs: calculatedLegs
    };
  };

  const result = calculateDutchStakes();

  const updateStake = (id: string, field: 'odds' | 'bookmaker' | 'selection', value: string | number) => {
    setStakes(prevStakes => 
      prevStakes.map(stake => 
        stake.id === id ? { ...stake, [field]: value } : stake
      )
    );
  };

  const addLeg = () => {
    const newLeg: MatcherLeg = {
      id: Date.now().toString(),
      selection: `Selection ${stakes.length + 1}`,
      bookmaker: 'New Bookmaker',
      odds: 2.00,
      stake: 0,
      return: 0
    };
    setStakes([...stakes, newLeg]);
  };

  const removeLeg = (id: string) => {
    if (stakes.length > 2) {
      setStakes(stakes.filter(stake => stake.id !== id));
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'high': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getMethodDescription = (method: string) => {
    switch (method) {
      case 'equal-profit': return 'Equal profit from each outcome';
      case 'equal-stake': return 'Equal stake on each outcome';
      case 'bankroll-percentage': return 'Percentage of total bankroll';
      default: return 'Optimized calculation method';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Calculator className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Dutch Matcher</CardTitle>
                  <p className="text-gray-300">Advanced stake calculator • Multi-outcome betting • Risk optimization</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-blue-400 text-blue-400">
                  <BarChart3 className="w-3 h-3 mr-1" />
                  CALCULATOR
                </Badge>
                <Badge variant="outline" className={`${result.profitMargin > 0 ? 'border-green-400 text-green-400' : 'border-red-400 text-red-400'}`}>
                  {result.profitMargin > 0 ? 'PROFITABLE' : 'NO ARBITRAGE'}
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Calculator Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="dutch" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Dutch Calculator
            </TabsTrigger>
            <TabsTrigger value="arbitrage" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Arbitrage Calculator
            </TabsTrigger>
            <TabsTrigger value="kelly" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Kelly Criterion
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dutch" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Configuration Panel */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-white text-sm font-medium">Total Bankroll</Label>
                    <Input
                      type="number"
                      value={totalBankroll}
                      onChange={(e) => setTotalBankroll(parseFloat(e.target.value) || 0)}
                      className="mt-1 bg-white/5 border-white/10 text-white"
                      placeholder="Enter bankroll amount"
                    />
                  </div>

                  <div>
                    <Label className="text-white text-sm font-medium">Risk Level</Label>
                    <Select value={riskLevel} onValueChange={setRiskLevel}>
                      <SelectTrigger className="mt-1 bg-white/5 border-white/10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">🟢 Low Risk</SelectItem>
                        <SelectItem value="medium">🟡 Medium Risk</SelectItem>
                        <SelectItem value="high">🔴 High Risk</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className={`text-xs mt-1 ${getRiskColor(riskLevel)}`}>
                      {riskLevel === 'low' && 'Conservative approach with smaller stakes'}
                      {riskLevel === 'medium' && 'Balanced risk-reward strategy'}
                      {riskLevel === 'high' && 'Aggressive strategy for maximum profit'}
                    </p>
                  </div>

                  <div>
                    <Label className="text-white text-sm font-medium">Calculation Method</Label>
                    <Select value={calculationMethod} onValueChange={setCalculationMethod}>
                      <SelectTrigger className="mt-1 bg-white/5 border-white/10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="equal-profit">Equal Profit</SelectItem>
                        <SelectItem value="equal-stake">Equal Stake</SelectItem>
                        <SelectItem value="bankroll-percentage">Bankroll %</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-400 mt-1">
                      {getMethodDescription(calculationMethod)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="text-center space-y-2">
                      <div className={`text-2xl font-bold ${result.profitMargin > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {formatPercentage(result.profitMargin / 100)}
                      </div>
                      <div className="text-gray-300 text-sm">Profit Margin</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stakes Input */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm lg:col-span-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white">Betting Legs</CardTitle>
                    <Button 
                      size="sm" 
                      onClick={addLeg}
                      className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
                    >
                      Add Leg
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {stakes.map((leg, index) => (
                      <div key={leg.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-white font-medium">Leg {index + 1}</h4>
                          {stakes.length > 2 && (
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => removeLeg(leg.id)}
                              className="border-red-400 text-red-400 hover:bg-red-400/10"
                            >
                              Remove
                            </Button>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <div>
                            <Label className="text-gray-300 text-sm">Selection</Label>
                            <Input
                              value={leg.selection}
                              onChange={(e) => updateStake(leg.id, 'selection', e.target.value)}
                              className="mt-1 bg-white/5 border-white/10 text-white"
                            />
                          </div>
                          
                          <div>
                            <Label className="text-gray-300 text-sm">Bookmaker</Label>
                            <Input
                              value={leg.bookmaker}
                              onChange={(e) => updateStake(leg.id, 'bookmaker', e.target.value)}
                              className="mt-1 bg-white/5 border-white/10 text-white"
                            />
                          </div>
                          
                          <div>
                            <Label className="text-gray-300 text-sm">Odds</Label>
                            <Input
                              type="number"
                              step="0.01"
                              value={leg.odds}
                              onChange={(e) => updateStake(leg.id, 'odds', parseFloat(e.target.value) || 0)}
                              className="mt-1 bg-white/5 border-white/10 text-white"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <div className="bg-white/5 rounded p-3 border border-white/10">
                            <div className="text-gray-400 text-xs">Calculated Stake</div>
                            <div className="text-[#00d4aa] font-bold">
                              {formatCurrency(result.legs.find(l => l.id === leg.id)?.stake || 0)}
                            </div>
                          </div>
                          
                          <div className="bg-white/5 rounded p-3 border border-white/10">
                            <div className="text-gray-400 text-xs">Potential Return</div>
                            <div className="text-blue-400 font-bold">
                              {formatCurrency(result.legs.find(l => l.id === leg.id)?.return || 0)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Results Panel */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Calculation Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{formatCurrency(result.totalStake)}</div>
                    <div className="text-gray-300 text-sm">Total Stake</div>
                    <Progress value={(result.totalStake / totalBankroll) * 100} className="mt-2" />
                    <div className="text-xs text-gray-400 mt-1">
                      {formatPercentage((result.totalStake / totalBankroll))} of bankroll
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">{formatCurrency(result.totalReturn)}</div>
                    <div className="text-gray-300 text-sm">Total Return</div>
                    <div className="text-xs text-gray-400 mt-3">Guaranteed if any leg wins</div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${result.profit > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatCurrency(Math.abs(result.profit))}
                    </div>
                    <div className="text-gray-300 text-sm">
                      {result.profit > 0 ? 'Guaranteed Profit' : 'Loss'}
                    </div>
                    <div className="text-xs text-gray-400 mt-3">
                      {result.profit > 0 ? 'Risk-free return' : 'No arbitrage available'}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${result.profitMargin > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatPercentage(Math.abs(result.profitMargin) / 100)}
                    </div>
                    <div className="text-gray-300 text-sm">ROI</div>
                    <div className="text-xs text-gray-400 mt-3">Return on investment</div>
                  </div>
                </div>

                {result.profitMargin > 0 ? (
                  <div className="mt-6 p-4 bg-green-500/20 border border-green-500/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-green-400 font-medium">Arbitrage Opportunity Detected!</span>
                    </div>
                    <p className="text-gray-300 text-sm mt-2">
                      This combination offers a guaranteed profit of {formatCurrency(result.profit)} 
                      ({formatPercentage(result.profitMargin / 100)} ROI) regardless of the outcome.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 p-4 bg-red-500/20 border border-red-500/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                      <span className="text-red-400 font-medium">No Arbitrage Available</span>
                    </div>
                    <p className="text-gray-300 text-sm mt-2">
                      The current odds do not provide an arbitrage opportunity. 
                      Try adjusting the odds or finding better bookmaker prices.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="arbitrage">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="text-gray-300 mb-4">Traditional Arbitrage Calculator</div>
                <div className="text-gray-400">
                  Enhanced arbitrage calculator with multi-bookmaker support coming soon...
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="kelly">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="text-gray-300 mb-4">Kelly Criterion Calculator</div>
                <div className="text-gray-400">
                  Optimal stake sizing using Kelly Criterion methodology coming soon...
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}