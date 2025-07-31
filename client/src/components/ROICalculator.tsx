import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Calculator, TrendingUp, Target, DollarSign, Zap } from 'lucide-react'

interface ROICalculatorProps {
  className?: string
}

export function ROICalculator({ className = '' }: ROICalculatorProps) {
  const [stake, setStake] = useState<number>(1000)
  const [odds1, setOdds1] = useState<number>(2.1)
  const [odds2, setOdds2] = useState<number>(2.05)
  const [result, setResult] = useState<any>(null)

  // Kelly Criterion calculation
  const calculateKelly = (odds: number, probability: number) => {
    const decimalOdds = odds
    const q = 1 - probability
    const kelly = (probability * decimalOdds - q) / decimalOdds
    return Math.max(0, kelly) // Never negative
  }

  // Arbitrage calculation
  const calculateArbitrage = () => {
    const totalImpliedProb = (1/odds1) + (1/odds2)
    const isArbitrage = totalImpliedProb < 1
    
    if (!isArbitrage) {
      setResult({ 
        type: 'no_arbitrage', 
        message: 'No arbitrage opportunity detected',
        totalImpliedProb: (totalImpliedProb * 100).toFixed(2)
      })
      return
    }

    const profit = ((1 - totalImpliedProb) / totalImpliedProb) * 100
    const stake1 = stake * (1/odds1) / totalImpliedProb
    const stake2 = stake * (1/odds2) / totalImpliedProb
    const guaranteedProfit = stake * profit / 100

    // Kelly for each bet (assuming fair probability)
    const prob1 = (1/odds1) / totalImpliedProb
    const prob2 = (1/odds2) / totalImpliedProb
    const kelly1 = calculateKelly(odds1, prob1) * 100
    const kelly2 = calculateKelly(odds2, prob2) * 100

    setResult({
      type: 'arbitrage',
      profit: profit.toFixed(2),
      stake1: stake1.toFixed(2),
      stake2: stake2.toFixed(2),
      guaranteedProfit: guaranteedProfit.toFixed(2),
      kelly1: kelly1.toFixed(1),
      kelly2: kelly2.toFixed(1),
      roi: ((guaranteedProfit / stake) * 100).toFixed(2)
    })
  }

  useEffect(() => {
    if (stake > 0 && odds1 > 1 && odds2 > 1) {
      calculateArbitrage()
    }
  }, [stake, odds1, odds2])

  return (
    <Card className={`bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm ${className}`}>
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Calculator className="h-5 w-5 text-[#00d4aa]" />
          Instant ROI Calculator
          <Badge className="bg-[#00d4aa] text-black ml-2">LIVE</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="text-white text-sm">Total Stake (€)</Label>
            <Input
              type="number"
              value={stake}
              onChange={(e) => setStake(Number(e.target.value))}
              className="bg-white/10 border-white/20 text-white"
              placeholder="1000"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white text-sm">Bookmaker 1 Odds</Label>
            <Input
              type="number"
              step="0.01"
              value={odds1}
              onChange={(e) => setOdds1(Number(e.target.value))}
              className="bg-white/10 border-white/20 text-white"
              placeholder="2.10"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-white text-sm">Bookmaker 2 Odds</Label>
            <Input
              type="number"
              step="0.01"
              value={odds2}
              onChange={(e) => setOdds2(Number(e.target.value))}
              className="bg-white/10 border-white/20 text-white"
              placeholder="2.05"
            />
          </div>
        </div>

        {result && (
          <div className="mt-6 p-4 bg-gray-900/50 rounded-lg border border-white/10">
            {result.type === 'arbitrage' ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Guaranteed Profit:</span>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-[#00d4aa]" />
                    <span className="text-[#00d4aa] font-bold text-lg">€{result.guaranteedProfit}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">ROI:</span>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-[#00d4aa]" />
                    <span className="text-[#00d4aa] font-bold">{result.roi}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <Label className="text-gray-300 text-sm">Stake Bookmaker 1:</Label>
                    <div className="text-white font-medium">€{result.stake1}</div>
                    <Badge variant="outline" className="border-blue-500 text-blue-400 text-xs">
                      Kelly: {result.kelly1}%
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300 text-sm">Stake Bookmaker 2:</Label>
                    <div className="text-white font-medium">€{result.stake2}</div>
                    <Badge variant="outline" className="border-blue-500 text-blue-400 text-xs">
                      Kelly: {result.kelly2}%
                    </Badge>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 flex-1">
                    <Zap className="h-4 w-4 mr-2" />
                    Execute Bet
                  </Button>
                  <Button variant="outline" className="border-white/20 text-white">
                    <Target className="h-4 w-4 mr-2" />
                    Save Strategy
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="text-yellow-400 font-medium mb-2">No Arbitrage Detected</div>
                <div className="text-gray-400 text-sm">
                  Implied probability: {result.totalImpliedProb}%
                  <br />
                  Look for opportunities below 100%
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}