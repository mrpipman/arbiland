import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useConfettiCelebration } from "@/components/effects/confetti-burst";
import { useAudioFeedback } from "@/hooks/use-audio-feedback";
import ConfettiBurst from "@/components/effects/confetti-burst";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Calculator, DollarSign, TrendingUp, AlertTriangle, Brain, Info } from "lucide-react";
import { 
  calculateMultiLegKelly, 
  estimateTrueProbabilities, 
  validateKellyInputs
} from "@/lib/kelly-criterion";
import { type SureBetWithDetails } from "@shared/schema";

interface KellyStakeCalculatorProps {
  sureBet: SureBetWithDetails | null;
}

export default function KellyStakeCalculator({ sureBet }: KellyStakeCalculatorProps) {
  const [totalStake, setTotalStake] = useState<string>("1000");
  const [useKellyCriterion, setUseKellyCriterion] = useState<boolean>(false);
  const [maxKellyFraction, setMaxKellyFraction] = useState<string>("0.25");
  const { shouldTrigger, celebrate } = useConfettiCelebration();
  const { playSound } = useAudioFeedback();
  const [calculatedStakes, setCalculatedStakes] = useState<Array<{
    legId: number;
    bookmaker: string;
    selection: string;
    odds: string;
    stake: number;
    return: number;
    kellyFraction?: number;
    expectedValue?: number;
    edgePercentage?: number;
  }>>([]);
  const [kellyWarnings, setKellyWarnings] = useState<string[]>([]);

  useEffect(() => {
    if (sureBet && totalStake) {
      calculateStakes();
    }
  }, [sureBet, totalStake, useKellyCriterion, maxKellyFraction]);

  const calculateStakes = () => {
    if (!sureBet || !totalStake) return;

    const total = parseFloat(totalStake);
    const maxKelly = parseFloat(maxKellyFraction);
    if (isNaN(total) || total <= 0 || isNaN(maxKelly)) return;
    
    setKellyWarnings([]);

    if (useKellyCriterion) {
      // Kelly Criterion calculation
      try {
        // Estimate true probabilities from the SureBet
        const trueProbabilities = estimateTrueProbabilities(
          sureBet.legs.map(leg => ({
            odds: parseFloat(leg.odd.odds),
            selection: leg.odd.selection
          }))
        );

        // Calculate Kelly stakes for each leg
        const kellyResults = calculateMultiLegKelly(
          sureBet.legs.map((leg, index) => ({
            odds: parseFloat(leg.odd.odds),
            trueProbability: trueProbabilities[index].trueProbability,
            bookmaker: leg.odd.bookmaker.name,
            selection: leg.odd.selection
          })),
          total,
          maxKelly
        );

        // Validate Kelly inputs
        const kellyInputs = sureBet.legs.map((leg, index) => ({
          odds: parseFloat(leg.odd.odds),
          probability: trueProbabilities[index].trueProbability,
          bankroll: total,
          maxKelly
        }));
        
        const validation = validateKellyInputs(kellyInputs);
        if (validation.warnings.length > 0) {
          setKellyWarnings(validation.warnings);
        }

        const stakes = sureBet.legs.map((leg, index) => {
          const kellyResult = kellyResults[index];
          const expectedReturn = kellyResult.kellyStake * parseFloat(leg.odd.odds);
          
          return {
            legId: leg.id,
            bookmaker: leg.odd.bookmaker.name,
            selection: leg.odd.selection,
            odds: leg.odd.odds,
            stake: Math.round(kellyResult.kellyStake * 100) / 100,
            return: Math.round(expectedReturn * 100) / 100,
            kellyFraction: kellyResult.kellyFraction,
            expectedValue: kellyResult.expectedValue,
            edgePercentage: kellyResult.edgePercentage,
          };
        });

        setCalculatedStakes(stakes);
        
        // Check for celebration-worthy profit
        const totalProfit = stakes.reduce((sum, stake) => sum + (stake.return - stake.stake), 0);
        if (totalProfit > 50) {
          setTimeout(() => {
            celebrate(totalProfit);
            playSound('celebration');
          }, 300); // Small delay for dramatic effect
        }
      } catch (error) {
        console.error('Kelly calculation error:', error);
        playSound('error');
        // Fallback to equal stake calculation
        calculateEqualStakes(total);
      }
    } else {
      // Equal stake arbitrage calculation
      calculateEqualStakes(total);
    }
  };

  const calculateEqualStakes = (total: number) => {
    if (!sureBet) return;
    
    // Calculate stake for each leg using the formula:
    // Stake = Total Stake / (Odds * Sum of (1/Odds for all legs))
    const oddsInverse = sureBet.legs.map(leg => 1 / parseFloat(leg.odd.odds));
    const sumInverse = oddsInverse.reduce((sum, inv) => sum + inv, 0);

    const stakes = sureBet.legs.map((leg) => {
      const stake = total / (parseFloat(leg.odd.odds) * sumInverse);
      const expectedReturn = stake * parseFloat(leg.odd.odds);
      
      return {
        legId: leg.id,
        bookmaker: leg.odd.bookmaker.name,
        selection: leg.odd.selection,
        odds: leg.odd.odds,
        stake: Math.round(stake * 100) / 100,
        return: Math.round(expectedReturn * 100) / 100,
      };
    });

    setCalculatedStakes(stakes);
    
    // Check for celebration-worthy equal stakes profit
    const totalProfit = stakes.reduce((sum, stake) => sum + (stake.return - stake.stake), 0);
    if (totalProfit > 30) {
      setTimeout(() => {
        celebrate(totalProfit);
        playSound('success');
      }, 200);
    }
  };

  const totalCalculatedStake = calculatedStakes.reduce((sum, stake) => sum + stake.stake, 0);
  const averageReturn = calculatedStakes.length > 0 
    ? calculatedStakes.reduce((sum, stake) => sum + stake.return, 0) / calculatedStakes.length 
    : 0;
  const profit = averageReturn - totalCalculatedStake;
  const profitPercentage = totalCalculatedStake > 0 ? (profit / totalCalculatedStake) * 100 : 0;

  if (!sureBet) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5" />
            Stake Calculator
          </CardTitle>
          <CardDescription>
            Calculate optimal stakes using equal distribution or Kelly Criterion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Calculator className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Select a SureBet to calculate optimal stakes</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <ConfettiBurst trigger={shouldTrigger} />
      <Card>
        <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          Stake Calculator
        </CardTitle>
        <CardDescription>
          Calculate optimal stakes using {useKellyCriterion ? 'Kelly Criterion' : 'equal distribution'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Kelly Criterion Toggle */}
        <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
          <div className="flex items-center gap-3">
            <Brain className="w-5 h-5 text-blue-600" />
            <div>
              <label htmlFor="kelly-toggle" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                Use Kelly Criterion
              </label>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Optimize stakes using mathematical expected value
              </p>
            </div>
          </div>
          <Switch
            id="kelly-toggle"
            checked={useKellyCriterion}
            onCheckedChange={(checked) => {
              setUseKellyCriterion(checked);
              playSound('click');
            }}
          />
        </div>

        {/* Total Stake Input */}
        <div>
          <Label htmlFor="totalStake">
            {useKellyCriterion ? 'Bankroll' : 'Total Stake'}
          </Label>
          <div className="mt-1 relative">
            <DollarSign className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              id="totalStake"
              type="number"
              value={totalStake}
              onChange={(e) => setTotalStake(e.target.value)}
              placeholder="1000"
              className="pl-9"
            />
          </div>
          {useKellyCriterion && (
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              Kelly Criterion optimizes as a fraction of your total bankroll
            </p>
          )}
        </div>

        {/* Kelly Criterion Settings */}
        {useKellyCriterion && (
          <div className="p-4 border rounded-lg space-y-3">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium">Kelly Settings</span>
            </div>
            <div>
              <Label htmlFor="maxKelly">Max Kelly Fraction</Label>
              <Input
                id="maxKelly"
                type="number"
                step="0.01"
                min="0.01"
                max="1"
                value={maxKellyFraction}
                onChange={(e) => setMaxKellyFraction(e.target.value)}
                className="mt-1"
              />
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Fractional Kelly (0.25 = 25% max of bankroll)
              </p>
            </div>
          </div>
        )}

        {/* Kelly Warnings */}
        {kellyWarnings.length > 0 && (
          <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-yellow-600" />
              <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                Kelly Warnings
              </span>
            </div>
            {kellyWarnings.map((warning, index) => (
              <p key={index} className="text-xs text-yellow-700 dark:text-yellow-300">
                {warning}
              </p>
            ))}
          </div>
        )}

        {calculatedStakes.length > 0 && (
          <div className="space-y-4">
            <Separator />
            
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                Calculated Stakes
              </h3>
              {useKellyCriterion && (
                <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950/20">
                  Kelly Optimized
                </Badge>
              )}
            </div>
            
            {calculatedStakes.map((stake) => (
              <div key={stake.legId} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100">{stake.bookmaker}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stake.selection}</p>
                  </div>
                  <Badge variant="secondary">
                    {stake.odds}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Stake:</span>
                    <span className="font-medium ml-1">${stake.stake}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Return:</span>
                    <span className="font-medium ml-1">${stake.return}</span>
                  </div>
                </div>

                {/* Kelly-specific metrics */}
                {useKellyCriterion && stake.kellyFraction !== undefined && (
                  <div className="grid grid-cols-3 gap-3 text-xs border-t pt-3">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Kelly %:</span>
                      <span className="font-medium ml-1">{(stake.kellyFraction * 100).toFixed(1)}%</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Edge:</span>
                      <span className={`font-medium ml-1 ${
                        (stake.edgePercentage || 0) > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        {(stake.edgePercentage || 0).toFixed(1)}%
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">EV:</span>
                      <span className={`font-medium ml-1 ${
                        (stake.expectedValue || 0) > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        ${(stake.expectedValue || 0).toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Summary */}
            <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <h4 className="font-medium text-green-800 dark:text-green-200">
                  {useKellyCriterion ? 'Kelly Summary' : 'Arbitrage Summary'}
                </h4>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-gray-500 dark:text-gray-400">
                    {useKellyCriterion ? 'Total Risk' : 'Total Stake'}
                  </div>
                  <div className="font-medium">${totalCalculatedStake.toFixed(2)}</div>
                  {useKellyCriterion && (
                    <div className="text-xs text-gray-500">
                      {((totalCalculatedStake / parseFloat(totalStake)) * 100).toFixed(1)}% of bankroll
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <div className="text-gray-500 dark:text-gray-400">Expected Return</div>
                  <div className="font-medium">${averageReturn.toFixed(2)}</div>
                </div>
                <div className="text-center">
                  <div className="text-gray-500 dark:text-gray-400">
                    {useKellyCriterion ? 'Expected Profit' : 'Guaranteed Profit'}
                  </div>
                  <div className="font-medium text-green-600 dark:text-green-400">
                    ${profit.toFixed(2)} ({profitPercentage.toFixed(2)}%)
                  </div>
                </div>
              </div>
              
              {useKellyCriterion && (
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-400 border-t pt-3">
                  <p>
                    <strong>Kelly Criterion:</strong> Optimizes long-term growth by betting a fraction of bankroll proportional to your edge.
                    This maximizes logarithmic utility while managing risk.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
    </>
  );
}