import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plug, Code, Webhook, Key } from 'lucide-react'

export default function Integrations() {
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
                    <Plug className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Integrations Hub
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Connect ArbiBoard with your favorite tools
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Code className="h-5 w-5 text-[#00d4aa] mr-2" />
                  REST API
                </CardTitle>
                <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] text-xs">Available</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Full REST API access for custom integrations</p>
                <Button variant="outline" className="w-full border-gray-600">
                  View Documentation
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Webhook className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Webhooks
                </CardTitle>
                <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] text-xs">Available</Badge>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Real-time notifications for events</p>
                <Button variant="outline" className="w-full border-gray-600">
                  Configure Webhooks
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Key className="h-5 w-5 text-[#00d4aa] mr-2" />
                  API Keys
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 mb-4">Manage your API authentication keys</p>
                <Button variant="outline" className="w-full border-gray-600">
                  Manage Keys
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}