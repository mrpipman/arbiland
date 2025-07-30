import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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

  const bookmakersStats = {
    totalBookmakers: 400,
    activeBookmakers: 387,
    premiumBookmakers: 156,
    newBookmakers: 23
  }

  const bookmakers = [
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
    },
    {
      id: 3,
      name: 'Betfair',
      logo: '🎪',
      region: 'Europe',
      status: 'Active',
      tier: 'Premium',
      odds: 'Excellent',
      limits: 'Medium',
      apiStatus: 'Connected',
      avgMargin: 2.1,
      opportunities: 28,
      lastUpdate: '3min ago',
      sports: ['Football', 'Tennis', 'Horse Racing'],
      features: ['Exchange', 'In-Play', 'Cash Out']
    },
    {
      id: 4,
      name: 'William Hill',
      logo: '🏛️',
      region: 'Europe',
      status: 'Active',
      tier: 'Standard',
      odds: 'Good',
      limits: 'Medium',
      apiStatus: 'Connected',
      avgMargin: 3.2,
      opportunities: 19,
      lastUpdate: '5min ago',
      sports: ['Football', 'Basketball', 'Tennis'],
      features: ['Live Betting', 'Acca Insurance']
    },
    {
      id: 5,
      name: 'Unibet',
      logo: '🎲',
      region: 'Europe',
      status: 'Active',
      tier: 'Standard',
      odds: 'Good',
      limits: 'Medium',
      apiStatus: 'Limited',
      avgMargin: 3.5,
      opportunities: 12,
      lastUpdate: '8min ago',
      sports: ['Football', 'Basketball', 'Ice Hockey'],
      features: ['Kombibets', 'Live Streaming']
    },
    {
      id: 6,
      name: 'DraftKings',
      logo: '👑',
      region: 'USA',
      status: 'Active',
      tier: 'Premium',
      odds: 'Excellent',
      limits: 'High',
      apiStatus: 'Connected',
      avgMargin: 2.9,
      opportunities: 31,
      lastUpdate: '2min ago',
      sports: ['Football', 'Basketball', 'Baseball'],
      features: ['Same Game Parlay', 'Live Betting', 'Promos']
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-600'
      case 'Limited': return 'bg-yellow-600'
      case 'Inactive': return 'bg-red-600'
      default: return 'bg-gray-600'
    }
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Premium': return 'bg-purple-600'
      case 'Standard': return 'bg-blue-600'
      case 'Basic': return 'bg-gray-600'
      default: return 'bg-gray-600'
    }
  }

  const getApiStatusColor = (status: string) => {
    switch (status) {
      case 'Connected': return 'bg-green-600'
      case 'Limited': return 'bg-yellow-600'
      case 'Disconnected': return 'bg-red-600'
      default: return 'bg-gray-600'
    }
  }

  const getOddsQuality = (quality: string) => {
    const colors = {
      'Outstanding': 'text-green-400',
      'Excellent': 'text-blue-400',
      'Good': 'text-yellow-400',
      'Fair': 'text-orange-400',
      'Poor': 'text-red-400'
    }
    return colors[quality as keyof typeof colors] || 'text-gray-400'
  }

  const filteredBookmakers = bookmakers.filter(bookmaker => {
    const matchesSearch = bookmaker.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRegion = selectedRegion === 'all' || bookmaker.region === selectedRegion
    const matchesStatus = selectedStatus === 'all' || bookmaker.status === selectedStatus
    const matchesTab = activeTab === 'all' || 
      (activeTab === 'premium' && bookmaker.tier === 'Premium') ||
      (activeTab === 'active' && bookmaker.status === 'Active') ||
      (activeTab === 'connected' && bookmaker.apiStatus === 'Connected')
    
    return matchesSearch && matchesRegion && matchesStatus && matchesTab
  })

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
                    <p className="text-2xl font-bold text-[#00d4aa]">{bookmakersStats.activeBookmakers}</p>
                    <p className="text-sm text-gray-400">Active Bookmakers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{bookmakersStats.premiumBookmakers}</p>
                    <p className="text-sm text-gray-400">Premium Tier</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Bookmaker Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Building className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{bookmakersStats.totalBookmakers}</div>
                <div className="text-sm text-gray-400">Total Network</div>
                <div className="text-xs text-gray-500 mt-1">Worldwide</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{bookmakersStats.activeBookmakers}</div>
                <div className="text-sm text-gray-400">Active Now</div>
                <div className="text-xs text-gray-500 mt-1">Connected</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{bookmakersStats.premiumBookmakers}</div>
                <div className="text-sm text-gray-400">Premium Tier</div>
                <div className="text-xs text-gray-500 mt-1">Best odds</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{bookmakersStats.newBookmakers}</div>
                <div className="text-sm text-gray-400">New This Month</div>
                <div className="text-xs text-gray-500 mt-1">Recently added</div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search bookmakers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-gray-800 border-gray-600 text-white"
                  />
                </div>
                
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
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
                  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Limited">Limited</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="border-gray-600">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bookmaker Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="all" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Building className="h-4 w-4 mr-2" />
                All Bookmakers
              </TabsTrigger>
              <TabsTrigger value="premium" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Star className="h-4 w-4 mr-2" />
                Premium
              </TabsTrigger>
              <TabsTrigger value="active" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <CheckCircle className="h-4 w-4 mr-2" />
                Active
              </TabsTrigger>
              <TabsTrigger value="connected" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Globe className="h-4 w-4 mr-2" />
                Connected
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6">
              <div className="grid gap-6">
                {filteredBookmakers.map((bookmaker) => (
                  <Card key={bookmaker.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="text-3xl">{bookmaker.logo}</div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{bookmaker.name}</h3>
                            <p className="text-gray-400">{bookmaker.region}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Badge className={`${getTierColor(bookmaker.tier)} text-white text-xs`}>
                                {bookmaker.tier}
                              </Badge>
                              <Badge className={`${getStatusColor(bookmaker.status)} text-white text-xs`}>
                                {bookmaker.status}
                              </Badge>
                              <Badge className={`${getApiStatusColor(bookmaker.apiStatus)} text-white text-xs`}>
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
                          <p className={`font-semibold ${getOddsQuality(bookmaker.odds)}`}>
                            {bookmaker.odds}
                          </p>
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

          {/* Results Summary */}
          <div className="text-center text-gray-400 mt-6">
            <p>Showing {filteredBookmakers.length} of {bookmakers.length} bookmakers</p>
          </div>
        </div>
      </div>
    </div>
  )
}