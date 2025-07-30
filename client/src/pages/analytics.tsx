import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart3, TrendingUp, PieChart, Target } from 'lucide-react'

export default function Analytics() {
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
                    <BarChart3 className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Analytics Dashboard
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Performance metrics and insights
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <TrendingUp className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Performance Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">Track your betting performance over time</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <PieChart className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Sport Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">Analyze performance by sport category</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Target className="h-5 w-5 text-[#00d4aa] mr-2" />
                  ROI Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">Return on investment metrics</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}