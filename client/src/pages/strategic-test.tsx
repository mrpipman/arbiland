import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Target, Award, Activity, Users } from 'lucide-react';

export function StrategicTest() {
  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: '#0B193D', minHeight: '100vh' }}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Strategic Command Center - Test</h1>
          <p className="text-gray-300">Real-time strategic intelligence and enhancement roadmap</p>
        </div>
      </div>

      {/* Executive Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800/40 backdrop-blur-md border-gray-700/50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-500/20 rounded-xl">
                <Award className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-gray-300">Market Position</p>
                <p className="text-lg font-semibold text-white">Market Leader in Technical Innovation</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/40 backdrop-blur-md border-gray-700/50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <Activity className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-gray-300">Performance Score</p>
                <p className="text-lg font-semibold text-white">87.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/40 backdrop-blur-md border-gray-700/50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-300">User Satisfaction</p>
                <p className="text-lg font-semibold text-white">68.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/40 backdrop-blur-md border-gray-700/50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-yellow-500/20 rounded-xl">
                <Target className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-gray-300">Market Opportunity</p>
                <p className="text-lg font-semibold text-white">47%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Strategic Initiatives */}
      <Card className="bg-gray-800/40 backdrop-blur-md border-gray-700/50">
        <CardHeader>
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

            <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4" />
                  <h3 className="font-medium text-white">Hyperlocal Market Intelligence</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="text-red-600 bg-red-100">
                    ROI: 280%
                  </Badge>
                  <Badge variant="outline" className="text-gray-300">
                    6-10 weeks
                  </Badge>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-300">
                <span>Impact: 88%</span>
                <span>Category: market</span>
                <span>Status: planning</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test Button */}
      <Card className="bg-gray-800/40 backdrop-blur-md border-gray-700/50">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-semibold text-white mb-4">Strategic Enhancement Engine Status</h3>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-300">System Performance</span>
              <span className="text-white">87.5%</span>
            </div>
            <Progress value={87.5} className="h-2" />
          </div>
          <p className="text-[#00d4aa] font-medium">✅ Strategic Enhancement Engine is fully operational</p>
          <Button 
            className="mt-4 bg-[#00d4aa] hover:bg-[#00b8a0] text-black font-medium"
            onClick={() => window.location.href = '/strategic-dashboard'}
          >
            Access Full Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}