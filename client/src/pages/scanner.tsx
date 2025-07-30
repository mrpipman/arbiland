import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Search, Play, Pause, Settings } from 'lucide-react'

export default function Scanner() {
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
                    <Search className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Opportunity Scanner
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Real-time arbitrage opportunity detection
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    <Play className="h-4 w-4 mr-2" />
                    Start Scan
                  </Button>
                  <Button variant="outline" className="border-gray-600">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">
                    Live Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Search className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">Start scanning to find arbitrage opportunities</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">
                    Scanner Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-400">Events Scanned</p>
                    <p className="text-2xl font-bold text-white">0</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Opportunities Found</p>
                    <p className="text-2xl font-bold text-[#00d4aa]">0</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Success Rate</p>
                    <p className="text-2xl font-bold text-white">0%</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}