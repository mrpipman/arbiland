import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calculator, Target, DollarSign } from 'lucide-react'

export default function Matcher() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Calculator className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Dutch Matcher
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Calculate optimal stakes for arbitrage opportunities
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Calculator Input */}
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Target className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Arbitrage Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="odds1" className="text-white">Bookmaker 1 Odds</Label>
                    <Input id="odds1" placeholder="2.10" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="odds2" className="text-white">Bookmaker 2 Odds</Label>
                    <Input id="odds2" placeholder="1.95" className="mt-1" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="totalStake" className="text-white">Total Stake (€)</Label>
                  <Input id="totalStake" placeholder="1000" className="mt-1" />
                </div>

                <Button className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                  Calculate Stakes
                </Button>
              </CardContent>
            </Card>

            {/* Results */}
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <DollarSign className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Calculation Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-12">
                  <Calculator className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Enter odds and stake to calculate</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Tips */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mt-8">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Quick Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-white mb-2">Arbitrage Formula</h4>
                  <p className="text-sm text-gray-400">
                    Profit = (1 - (1/odds1 + 1/odds2)) × 100%
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Optimal Stakes</h4>
                  <p className="text-sm text-gray-400">
                    Stakes are calculated to guarantee equal profit regardless of outcome
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2">Risk Management</h4>
                  <p className="text-sm text-gray-400">
                    Never risk more than 5% of your bankroll on a single arbitrage
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}