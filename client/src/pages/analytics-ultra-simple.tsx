import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';

export default function Analytics() {
  const [timeframe, setTimeframe] = useState('30d');

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center space-x-3">
              <BarChart3 className="w-8 h-8 text-[#00d4aa]" />
              <div>
                <CardTitle className="text-2xl font-bold text-white">Analytics Dashboard</CardTitle>
                <p className="text-gray-300">Performance tracking • ROI analysis • Statistical insights</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-400 text-sm">Total Profit</p>
                <p className="text-2xl font-bold text-green-400">€32,847</p>
                <p className="text-green-400 text-sm">+12.4% this month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-400 text-sm">Win Rate</p>
                <p className="text-2xl font-bold text-blue-400">69.7%</p>
                <p className="text-blue-400 text-sm">+2.1% vs last month</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-400 text-sm">Average ROI</p>
                <p className="text-2xl font-bold text-yellow-400">7.6%</p>
                <p className="text-yellow-400 text-sm">Above benchmark</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-400 text-sm">Total Bets</p>
                <p className="text-2xl font-bold text-purple-400">1,247</p>
                <p className="text-purple-400 text-sm">47 this week</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Table */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Performance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-6 gap-4 text-sm text-gray-400 pb-2 border-b border-white/10">
                <div>Period</div>
                <div>Bets</div>
                <div>Win Rate</div>
                <div>Profit</div>
                <div>ROI</div>
                <div>Avg Stake</div>
              </div>
              
              <div className="grid grid-cols-6 gap-4 text-sm">
                <div className="text-white">Last 7 Days</div>
                <div className="text-white">47</div>
                <div className="text-green-400">72.3%</div>
                <div className="text-green-400">€1,247</div>
                <div className="text-green-400">8.4%</div>
                <div className="text-white">€385</div>
              </div>
              
              <div className="grid grid-cols-6 gap-4 text-sm">
                <div className="text-white">Last 30 Days</div>
                <div className="text-white">203</div>
                <div className="text-blue-400">68.9%</div>
                <div className="text-green-400">€5,641</div>
                <div className="text-blue-400">7.2%</div>
                <div className="text-white">€392</div>
              </div>
              
              <div className="grid grid-cols-6 gap-4 text-sm">
                <div className="text-white">All Time</div>
                <div className="text-white">1,247</div>
                <div className="text-blue-400">69.7%</div>
                <div className="text-green-400">€32,847</div>
                <div className="text-yellow-400">7.6%</div>
                <div className="text-white">€394</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}