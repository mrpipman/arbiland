import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Target, Award, Activity, Users } from 'lucide-react';

export function StrategicTest() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Strategic Test Center</h1>
              <p className="text-gray-300">Test version of Strategic Enhancement Engine</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Executive Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-400/10 rounded-xl flex items-center justify-center border border-white/10">
                <Award className="w-6 h-6 text-green-400" />
              </div>
              <Badge className="bg-green-500 text-white text-xs px-2 py-1 border border-white/20">
                Leader
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-gray-300 text-sm font-medium">Market Position</p>
              <p className="text-2xl font-bold text-white font-mono">Market Leader</p>
              <p className="text-sm text-green-400">+5% market share</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-400/10 rounded-xl flex items-center justify-center border border-white/10">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
              <Badge className="bg-blue-500 text-white text-xs px-2 py-1 border border-white/20">
                +2.8%
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-gray-300 text-sm font-medium">Performance Score</p>
              <p className="text-2xl font-bold text-white font-mono">87.5%</p>
              <p className="text-sm text-blue-400">+2.8% improvement</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-400/10 rounded-xl flex items-center justify-center border border-white/10">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <Badge className="bg-purple-500 text-white text-xs px-2 py-1 border border-white/20">
                +1.5%
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-gray-300 text-sm font-medium">User Satisfaction</p>
              <p className="text-2xl font-bold text-white font-mono">68.5%</p>
              <p className="text-sm text-purple-400">+1.5% this month</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center border border-white/10">
                <Target className="w-6 h-6 text-yellow-400" />
              </div>
              <Badge className="bg-yellow-500 text-white text-xs px-2 py-1 border border-white/20">
                High
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-gray-300 text-sm font-medium">Market Opportunity</p>
              <p className="text-2xl font-bold text-white font-mono">47%</p>
              <p className="text-sm text-yellow-400">Strong potential</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Strategic Initiatives */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader className="border-b border-white/10">
          <CardTitle className="text-white flex items-center">
            <Target className="w-5 h-5 mr-2 text-[#00d4aa]" />
            Top Strategic Initiatives
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4" />
                  <h3 className="font-medium text-white">Quantum-Speed Execution Engine</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="text-red-600 bg-red-100">
                    ROI: 450%
                  </Badge>
                  <Badge variant="outline" className="text-gray-300">
                    12-16 weeks
                  </Badge>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-300">
                <span>Impact: 90%</span>
                <span>Category: technology</span>
                <span>Status: planning</span>
              </div>
            </div>

            <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4" />
                  <h3 className="font-medium text-white">Advanced AI Market Prediction</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="text-red-600 bg-red-100">
                    ROI: 340%
                  </Badge>
                  <Badge variant="outline" className="text-gray-300">
                    8-12 weeks
                  </Badge>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-300">
                <span>Impact: 95%</span>
                <span>Category: technology</span>
                <span>Status: planning</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Strategic Enhancement Engine Status */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader className="border-b border-white/10">
          <CardTitle className="text-white flex items-center">
            <Activity className="w-5 h-5 mr-2 text-[#00d4aa]" />
            Strategic Enhancement Engine Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Market Intelligence</span>
                <span className="text-sm font-medium text-white">92.5%</span>
              </div>
              <Progress value={92.5} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">User Behavior Analytics</span>
                <span className="text-sm font-medium text-white">87.8%</span>
              </div>
              <Progress value={87.8} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Platform Optimization</span>
                <span className="text-sm font-medium text-white">95.2%</span>
              </div>
              <Progress value={95.2} className="h-2" />
            </div>
          </div>
          
          <div className="mt-6 text-center border-t border-white/10 pt-6">
            <p className="text-[#00d4aa] font-medium mb-4">✅ Strategic Enhancement Engine is fully operational</p>
            <Button 
              className="bg-[#00d4aa] hover:bg-[#00b8a0] text-black font-medium"
              onClick={() => window.location.href = '/strategic-dashboard'}
            >
              Access Full Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}