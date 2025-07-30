import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Palette, Globe, Code, Crown } from 'lucide-react'

export default function WhiteLabel() {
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
                    <Palette className="h-8 w-8 text-[#00d4aa] mr-3" />
                    White Label Solution
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Launch your own branded arbitrage platform
                  </p>
                </div>
                <Badge className="bg-[#00d4aa] text-black px-3 py-1">
                  <Crown className="h-4 w-4 mr-1" />
                  Premium Feature
                </Badge>
              </div>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Palette className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Custom Branding
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">Complete customization of colors, logo, and design</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Globe className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Custom Domain
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">Host on your own domain with SSL certificates</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Code className="h-5 w-5 text-[#00d4aa] mr-2" />
                  API Access
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">Full API access for custom integrations</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white text-center">
                Get Started with White Label
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-400 mb-6">
                Contact our enterprise team to discuss your white label requirements
              </p>
              <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                Contact Enterprise Sales
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}