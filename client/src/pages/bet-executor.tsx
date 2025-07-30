import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Zap, Settings, Play, Pause } from 'lucide-react'

export default function BetExecutor() {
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
                    <Zap className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Automated Bet Executor
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Automate your arbitrage betting execution
                  </p>
                </div>
                <Badge className="bg-red-500/10 text-red-400 px-3 py-1">
                  OFFLINE
                </Badge>
              </div>
            </CardHeader>
          </Card>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white">Execution Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-12">
                  <Pause className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Bet executor is currently offline</p>
                  <Button className="mt-4 bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    <Play className="h-4 w-4 mr-2" />
                    Start Auto Execution
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white">Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white">Auto Execution</span>
                    <Badge variant="outline" className="border-gray-600 text-gray-400">Disabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white">Max Daily Bets</span>
                    <span className="text-gray-400">50</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white">Risk Level</span>
                    <Badge className="bg-yellow-500/10 text-yellow-400">Medium</Badge>
                  </div>
                  <Button variant="outline" className="w-full border-gray-600">
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}