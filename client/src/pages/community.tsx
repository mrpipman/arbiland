import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { 
  Users, 
  MessageCircle, 
  TrendingUp, 
  Trophy,
  Star,
  ThumbsUp,
  MessageSquare,
  Search,
  Filter,
  Crown,
  Target
} from 'lucide-react'

export default function Community() {
  const [activeTab, setActiveTab] = useState('discussions')

  const discussions = [
    {
      id: 1,
      title: 'Best strategies for NBA arbitrage opportunities?',
      author: 'ProTrader_Jake',
      authorLevel: 15,
      category: 'Strategies',
      replies: 23,
      likes: 47,
      timeAgo: '2h ago',
      isHot: true,
      excerpt: 'Looking for insights on identifying the most profitable NBA arbitrage opportunities...'
    },
    {
      id: 2,
      title: 'Risk management techniques for high-stakes betting',
      author: 'SafeBetter_Maria',
      authorLevel: 22,
      category: 'Risk Management',
      replies: 31,
      likes: 89,
      timeAgo: '4h ago',
      isHot: false,
      excerpt: 'Sharing my portfolio allocation strategy that has helped me maintain consistent profits...'
    },
    {
      id: 3,
      title: 'Live betting vs Pre-match: Which is more profitable?',
      author: 'DataDriven_Alex',
      authorLevel: 18,
      category: 'Analysis',
      replies: 45,
      likes: 156,
      timeAgo: '6h ago',
      isHot: true,
      excerpt: 'Comprehensive analysis of 1000+ trades comparing live vs pre-match arbitrage...'
    }
  ]

  const leaderboard = [
    {
      rank: 1,
      username: 'ArbiKing_2024',
      level: 28,
      points: 15750,
      trades: 1247,
      winRate: 97.2,
      badge: 'Legend'
    },
    {
      rank: 2,
      username: 'ProfitMaster_Elite',
      level: 25,
      points: 12890,
      trades: 892,
      winRate: 95.8,
      badge: 'Expert'
    },
    {
      rank: 3,
      username: 'QuickStrike_Pro',
      level: 23,
      points: 11340,
      trades: 654,
      winRate: 94.1,
      badge: 'Expert'
    },
    {
      rank: 4,
      username: 'SafeBetter_Maria',
      level: 22,
      points: 10280,
      trades: 578,
      winRate: 93.7,
      badge: 'Advanced'
    },
    {
      rank: 5,
      username: 'DataDriven_Alex',
      level: 18,
      points: 8450,
      trades: 445,
      winRate: 91.2,
      badge: 'Advanced'
    }
  ]

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Legend': return 'bg-yellow-600'
      case 'Expert': return 'bg-purple-600'
      case 'Advanced': return 'bg-blue-600'
      default: return 'bg-gray-600'
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="h-5 w-5 text-yellow-500" />
      case 2: return <Trophy className="h-5 w-5 text-gray-300" />
      case 3: return <Trophy className="h-5 w-5 text-amber-600" />
      default: return <Target className="h-5 w-5 text-gray-400" />
    }
  }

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
                    <Users className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Community Hub
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Connect with fellow traders, share strategies, and learn from the community
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">2,847</p>
                    <p className="text-sm text-gray-400">Active Members</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">342</p>
                    <p className="text-sm text-gray-400">Discussions Today</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Community Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">2,847</div>
                <div className="text-sm text-gray-400">Total Members</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <MessageCircle className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">15,420</div>
                <div className="text-sm text-gray-400">Total Discussions</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">€2.4M</div>
                <div className="text-sm text-gray-400">Community Profits</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">94.8%</div>
                <div className="text-sm text-gray-400">Avg Success Rate</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="discussions" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <MessageCircle className="h-4 w-4 mr-2" />
                Discussions
              </TabsTrigger>
              <TabsTrigger value="leaderboard" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Trophy className="h-4 w-4 mr-2" />
                Leaderboard
              </TabsTrigger>
              <TabsTrigger value="strategies" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Target className="h-4 w-4 mr-2" />
                Shared Strategies
              </TabsTrigger>
            </TabsList>

            <TabsContent value="discussions" className="mt-6">
              {/* Search and Filter */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input 
                      placeholder="Search discussions..."
                      className="pl-10 bg-gray-800 border-gray-600 text-white"
                    />
                  </div>
                  <Button variant="outline" className="border-gray-600">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
                <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                  Start Discussion
                </Button>
              </div>

              {/* Discussions List */}
              <div className="space-y-4">
                {discussions.map((discussion) => (
                  <Card key={discussion.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-[#00d4aa]/50 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            {discussion.isHot && (
                              <Badge className="bg-red-600 text-white">HOT</Badge>
                            )}
                            <Badge variant="outline" className="border-gray-600 text-gray-300">
                              {discussion.category}
                            </Badge>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-white mb-2 hover:text-[#00d4aa] cursor-pointer">
                            {discussion.title}
                          </h3>
                          <p className="text-gray-400 text-sm mb-3">{discussion.excerpt}</p>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-300">
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              {discussion.author} (Level {discussion.authorLevel})
                            </div>
                            <div className="flex items-center">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              {discussion.replies} replies
                            </div>
                            <div className="flex items-center">
                              <ThumbsUp className="h-4 w-4 mr-1" />
                              {discussion.likes} likes
                            </div>
                            <span>{discussion.timeAgo}</span>
                          </div>
                        </div>

                        <Button variant="outline" className="border-gray-600 text-gray-300">
                          Join Discussion
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="leaderboard" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Top Traders This Month</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leaderboard.map((trader) => (
                      <div key={trader.rank} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-700">
                            {getRankIcon(trader.rank)}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-white">{trader.username}</h3>
                              <Badge className={`${getBadgeColor(trader.badge)} text-white text-xs`}>
                                {trader.badge}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-400">Level {trader.level} • {trader.trades} trades</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <p className="text-lg font-bold text-[#00d4aa]">{trader.points.toLocaleString()}</p>
                            <p className="text-xs text-gray-400">Points</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-bold text-white">{trader.winRate}%</p>
                            <p className="text-xs text-gray-400">Win Rate</p>
                          </div>
                          <div className="text-2xl font-bold text-gray-400">
                            #{trader.rank}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="strategies" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardContent className="p-12 text-center">
                  <Target className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">Community Strategies</h3>
                  <p className="text-gray-400">Discover and share proven arbitrage strategies with the community</p>
                  <Button className="mt-4 bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    Share Your Strategy
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}