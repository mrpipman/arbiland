import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, PieChart, Activity, DollarSign } from 'lucide-react'

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white flex items-center">
                <PieChart className="h-8 w-8 text-[#00d4aa] mr-3" />
                Portfolio Tracker
              </CardTitle>
              <p className="text-gray-400 mt-2">
                Track your betting performance and history
              </p>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <DollarSign className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Total P&L
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-[#00d4aa] mb-2">€12,750</div>
                <Badge className="bg-[#00d4aa]/10 text-[#00d4aa]">+8.2% this month</Badge>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Activity className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Total Bets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white mb-2">1,247</div>
                <Badge variant="outline" className="border-gray-600 text-gray-400">94.2% success rate</Badge>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <TrendingUp className="h-5 w-5 text-[#00d4aa] mr-2" />
                  ROI
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-[#00d4aa] mb-2">15.8%</div>
                <Badge className="bg-[#00d4aa]/10 text-[#00d4aa]">Above average</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}