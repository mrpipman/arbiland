import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calculator, TrendingUp, AlertTriangle, Target } from 'lucide-react';
// import { formatCurrency, formatPercentage } from '@/utils/format';

// Inline format functions to avoid import issues
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  opportunity: {
    id: string;
    event: string;
    market: string;
    profitMargin: number;
    stakes: Array<{
      bookmaker: string;
      odds: number;
      stake: number;
    }>;
  };
}

export function CalculatorModal({ isOpen, onClose, opportunity }: CalculatorModalProps) {
  const [totalBankroll, setTotalBankroll] = useState('1000');
  const [riskLevel, setRiskLevel] = useState('conservative');
  
  // Calculate optimal stakes based on bankroll
  const calculateOptimalStakes = () => {
    const bankroll = parseFloat(totalBankroll) || 1000;
    const riskMultiplier = riskLevel === 'aggressive' ? 0.15 : riskLevel === 'moderate' ? 0.08 : 0.05;
    const totalStake = bankroll * riskMultiplier;
    
    // Calculate proportional stakes
    const totalOriginalStake = opportunity.stakes.reduce((sum, s) => sum + s.stake, 0);
    
    return opportunity.stakes.map(stake => ({
      ...stake,
      optimalStake: (stake.stake / totalOriginalStake) * totalStake,
      returnAmount: ((stake.stake / totalOriginalStake) * totalStake) * stake.odds
    }));
  };

  const optimalStakes = calculateOptimalStakes();
  const totalInvestment = optimalStakes.reduce((sum, s) => sum + s.optimalStake, 0);
  const estimatedProfit = (totalInvestment * opportunity.profitMargin) / 100;
  const roiPercentage = (estimatedProfit / totalInvestment) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-[#0B193D] border border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="flex items-center text-white text-xl">
            <Calculator className="w-6 h-6 mr-3 text-[#00d4aa]" />
            Stake Calculator - {opportunity.event}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Configuration Panel */}
          <div className="space-y-4">
            <Card className="bg-white/5 border border-white/10">
              <CardHeader>
                <CardTitle className="text-white text-lg">Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="bankroll" className="text-gray-300">Total Bankroll (€)</Label>
                  <Input
                    id="bankroll"
                    type="number"
                    value={totalBankroll}
                    onChange={(e) => setTotalBankroll(e.target.value)}
                    className="bg-white/10 border-white/20 text-white mt-1"
                    placeholder="1000"
                  />
                </div>
                
                <div>
                  <Label className="text-gray-300">Risk Level</Label>
                  <div className="flex gap-2 mt-2">
                    {['conservative', 'moderate', 'aggressive'].map((level) => (
                      <Button
                        key={level}
                        variant={riskLevel === level ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setRiskLevel(level)}
                        className={riskLevel === level 
                          ? 'bg-[#00d4aa] text-white' 
                          : 'border-white/20 text-white hover:bg-white/10'
                        }
                      >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </Button>
                    ))}
                  </div>
                  <p className="text-gray-400 text-sm mt-1">
                    {riskLevel === 'conservative' && '5% of bankroll - Safe approach'}
                    {riskLevel === 'moderate' && '8% of bankroll - Balanced risk'}
                    {riskLevel === 'aggressive' && '15% of bankroll - High risk/reward'}
                  </p>
                </div>

                {/* Market Info */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <h4 className="font-semibold text-white mb-2">{opportunity.market}</h4>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                      {formatPercentage(opportunity.profitMargin / 100)} Profit
                    </Badge>
                    <Badge variant="outline" className="border-yellow-400 text-yellow-400">
                      Arbitrage
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="space-y-4">
            <Card className="bg-white/5 border border-white/10">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-[#00d4aa]" />
                  Optimal Stakes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {optimalStakes.map((stake, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-white">{stake.bookmaker}</span>
                      <Badge variant="outline" className="border-blue-400 text-blue-400">
                        {stake.odds}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Stake:</span>
                        <div className="text-white font-semibold">
                          {formatCurrency(stake.optimalStake)}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-400">Potential Return:</span>
                        <div className="text-[#00d4aa] font-semibold">
                          {formatCurrency(stake.returnAmount)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Summary */}
            <Card className="bg-gradient-to-br from-[#00d4aa]/10 to-green-600/10 border border-[#00d4aa]/20">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-white">
                      {formatCurrency(totalInvestment)}
                    </div>
                    <div className="text-gray-300 text-sm">Total Investment</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#00d4aa]">
                      {formatCurrency(estimatedProfit)}
                    </div>
                    <div className="text-gray-300 text-sm">Estimated Profit</div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">ROI:</span>
                    <span className="text-[#00d4aa] font-bold text-lg">
                      {formatPercentage(roiPercentage / 100)}
                    </span>
                  </div>
                </div>

                {roiPercentage < 2 && (
                  <div className="mt-3 flex items-center space-x-2 text-yellow-400">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm">Low profit margin - Consider other opportunities</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex space-x-2">
              <Button 
                className="flex-1 bg-[#00d4aa] text-white hover:bg-[#00d4aa]/90"
                onClick={() => {
                  // Here would integrate with bet execution system
                  console.log('Executing calculated stakes:', optimalStakes);
                }}
              >
                <Target className="w-4 h-4 mr-2" />
                Execute Trades
              </Button>
              <Button 
                variant="outline" 
                onClick={onClose}
                className="border-white/20 text-white hover:bg-white/10"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}