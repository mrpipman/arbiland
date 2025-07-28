import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Target,
  Calendar,
  Activity,
  PieChart,
  LineChart
} from 'lucide-react';

export default function Analytics() {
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
        
        {/* Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Profit</p>
                  <p className="text-2xl font-bold text-green-400">€32,847</p>
                  <p className="text-green-400 text-sm">+12.4% this month</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Win Rate</p>
                  <p className="text-2xl font-bold text-blue-400">69.7%</p>
                  <p className="text-blue-400 text-sm">+2.1% vs last month</p>
                </div>
                <Target className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Average ROI</p>
                  <p className="text-2xl font-bold text-yellow-400">7.6%</p>
                  <p className="text-yellow-400 text-sm">Above benchmark</p>
                </div>
                <TrendingUp className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Bets</p>
                  <p className="text-2xl font-bold text-purple-400">1,247</p>
                  <p className="text-purple-400 text-sm">47 this week</p>
                </div>
                <BarChart3 className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              Overview
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              Performance
            </TabsTrigger>
            <TabsTrigger value="sports" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              By Sport
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <LineChart className="w-5 h-5" />
                    <span>Performance Trends</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-gray-400 mb-2">Performance Chart</div>
                      <div className="text-green-400">📈 Upward trend detected</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <PieChart className="w-5 h-5" />
                    <span>ROI Distribution</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-gray-400 mb-2">ROI Heatmap</div>
                      <div className="text-blue-400">📊 Analysis ready</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="performance" className="mt-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Advanced Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">1.65</div>
                    <div className="text-gray-300">Sharpe Ratio</div>
                    <div className="text-gray-400 text-sm">Risk-adjusted returns</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">94.2%</div>
                    <div className="text-gray-300">Profit Factor</div>
                    <div className="text-gray-400 text-sm">Gross profit / Gross loss</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">€394</div>
                    <div className="text-gray-300">Avg Stake Size</div>
                    <div className="text-gray-400 text-sm">Per bet average</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="sports" className="mt-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Sport Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-white">⚽</span>
                      <span className="text-gray-300">Football</span>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-semibold">€18,420</div>
                      <div className="text-gray-400 text-sm">647 bets</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-white">🏀</span>
                      <span className="text-gray-300">Basketball</span>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-semibold">€8,730</div>
                      <div className="text-gray-400 text-sm">324 bets</div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-white">🎾</span>
                      <span className="text-gray-300">Tennis</span>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-semibold">€5,697</div>
                      <div className="text-gray-400 text-sm">276 bets</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}