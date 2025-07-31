import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Building, 
  Search,
  Filter,
  Star,
  TrendingUp,
  Globe,
  Zap,
  Shield
} from 'lucide-react'

export default function Bookmakers() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [selectedTier, setSelectedTier] = useState('all')
  const [activeTab, setActiveTab] = useState('all')

  const mockBookmakers = [
    {
      id: 1,
      name: 'Bet365',
      logo: '🏆',
      region: 'UK',
      status: 'Active',
      tier: 'Premium',
      odds: 'Excellent',
      limits: 'High',
      apiStatus: 'Connected',
      avgMargin: 2.8,
      opportunities: 47,
      lastUpdate: '2min ago',
      sports: ['Football', 'Basketball', 'Tennis', 'Hockey'],
      features: ['Live Betting', 'Streaming', 'Cash Out']
    },
    {
      id: 2,
      name: 'Pinnacle',
      logo: '🏔️',
      region: 'Global',
      status: 'Active',
      tier: 'Premium',
      odds: 'Outstanding',
      limits: 'Very High',
      apiStatus: 'Connected',
      avgMargin: 1.2,
      opportunities: 35,
      lastUpdate: '1min ago',
      sports: ['Football', 'Basketball', 'Tennis', 'Baseball', 'Hockey'],
      features: ['Best Odds', 'High Limits', 'Pro Friendly']
    }
  ]

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Header Card */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Building className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Bookmaker Network
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Access 400+ bookmakers worldwide for arbitrage opportunities
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">400</p>
                    <p className="text-sm text-gray-400">Total Network</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">387</p>
                    <p className="text-sm text-gray-400">Active Now</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="space-y-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-gray-900/50 border-gray-700">
                <TabsTrigger value="all" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">All Bookmakers</TabsTrigger>
                <TabsTrigger value="premium" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Premium</TabsTrigger>
                <TabsTrigger value="featured" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Featured</TabsTrigger>
                <TabsTrigger value="settings" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-6">
                {/* Search and Filters */}
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Search & Filter</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="space-y-2">
                        <Label className="text-white">Search Bookmakers</Label>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                          <Input 
                            className="pl-10 bg-gray-800 border-gray-700 text-white" 
                            placeholder="Search by name, region, or features..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-white">Region</Label>
                        <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                          <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Regions</SelectItem>
                            <SelectItem value="uk">United Kingdom</SelectItem>
                            <SelectItem value="eu">Europe</SelectItem>
                            <SelectItem value="global">Global</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-white">Tier</Label>
                        <Select value={selectedTier} onValueChange={setSelectedTier}>
                          <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Tiers</SelectItem>
                            <SelectItem value="premium">Premium</SelectItem>
                            <SelectItem value="standard">Standard</SelectItem>
                            <SelectItem value="basic">Basic</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Bookmakers List */}
                <div className="grid gap-6 md:grid-cols-2">
                  {mockBookmakers.map((bookmaker) => (
                    <Card key={bookmaker.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-[#00d4aa]/50 transition-colors">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="text-3xl">{bookmaker.logo}</div>
                            <div>
                              <CardTitle className="text-white">{bookmaker.name}</CardTitle>
                              <CardDescription className="text-gray-300">
                                {bookmaker.region} • {bookmaker.tier} Tier
                              </CardDescription>
                            </div>
                          </div>
                          <Badge className="bg-green-600 text-white">
                            {bookmaker.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-300">Odds Quality:</span>
                              <span className="text-[#00d4aa] font-medium">{bookmaker.odds}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-300">Bet Limits:</span>
                              <span className="text-white font-medium">{bookmaker.limits}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-300">API Status:</span>
                              <span className="text-green-400 font-medium">{bookmaker.apiStatus}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-300">Avg Margin:</span>
                              <span className="text-white font-medium">{bookmaker.avgMargin}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-300">Opportunities:</span>
                              <span className="text-[#00d4aa] font-medium">{bookmaker.opportunities}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-300">Last Update:</span>
                              <span className="text-gray-400">{bookmaker.lastUpdate}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div>
                            <p className="text-gray-400 text-sm mb-2">Supported Sports:</p>
                            <div className="flex flex-wrap gap-2">
                              {bookmaker.sports.map((sport, index) => (
                                <Badge key={index} variant="outline" className="border-gray-600 text-gray-300 text-xs">
                                  {sport}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-gray-400 text-sm mb-2">Key Features:</p>
                            <div className="flex flex-wrap gap-2">
                              {bookmaker.features.map((feature, index) => (
                                <Badge key={index} variant="outline" className="border-[#00d4aa] text-[#00d4aa] text-xs">
                                  {feature}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}