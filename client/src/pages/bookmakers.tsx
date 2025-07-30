import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Building, 
  Search, 
  Filter,
  Globe,
  Star,
  CheckCircle,
  AlertCircle,
  TrendingUp
} from 'lucide-react'

export default function Bookmakers() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [activeTab, setActiveTab] = useState('all')

  const mockBookmakers = [
    {
      id: 1,
      name: 'Bet365',
      logo: '🎯',
      region: 'Global',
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
            <TabsTrigger value="active" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Active</TabsTrigger>
            <TabsTrigger value="connected" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Connected</TabsTrigger>
          </TabsList>

          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Total Network</CardTitle>
                <Building className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">400</div>
                <p className="text-xs text-gray-300">Bookmakers worldwide</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Active Now</CardTitle>
                <CheckCircle className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">387</div>
                <p className="text-xs text-gray-300">Currently connected</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Premium Tier</CardTitle>
                <Star className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">156</div>
                <p className="text-xs text-gray-300">Best odds quality</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">New This Month</CardTitle>
                <TrendingUp className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">23</div>
                <p className="text-xs text-gray-300">Recently added</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search bookmakers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/10 border-white/20 text-white"
                  />
                </div>
                
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select Region" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="Global">Global</SelectItem>
                    <SelectItem value="Europe">Europe</SelectItem>
                    <SelectItem value="USA">USA</SelectItem>
                    <SelectItem value="Asia">Asia</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Limited">Limited</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="border-white/20 text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          <TabsContent value={activeTab} className="space-y-6">
            <div className="grid gap-6">
              {mockBookmakers.map((bookmaker) => (
                <Card key={bookmaker.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="text-3xl">{bookmaker.logo}</div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{bookmaker.name}</h3>
                          <p className="text-gray-400">{bookmaker.region}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge className="bg-purple-600 text-white">
                              {bookmaker.tier}
                            </Badge>
                            <Badge className="bg-green-600 text-white">
                              {bookmaker.status}
                            </Badge>
                            <Badge className="bg-green-600 text-white">
                              API: {bookmaker.apiStatus}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-2xl font-bold text-[#00d4aa]">{bookmaker.opportunities}</p>
                        <p className="text-sm text-gray-400">Opportunities</p>
                        <p className="text-xs text-gray-500">Updated {bookmaker.lastUpdate}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                      <div>
                        <p className="text-gray-400 text-sm">Odds Quality</p>
                        <p className="text-blue-400 font-semibold">{bookmaker.odds}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Betting Limits</p>
                        <p className="text-white font-semibold">{bookmaker.limits}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Avg Margin</p>
                        <p className="text-white font-semibold">{bookmaker.avgMargin}%</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Sports Coverage</p>
                        <p className="text-white font-semibold">{bookmaker.sports.length} sports</p>
                      </div>
                      <div className="flex justify-end">
                        <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                          View Details
                        </Button>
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
    )
}