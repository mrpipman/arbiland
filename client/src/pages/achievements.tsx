import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Trophy, 
  Star, 
  Target, 
  Crown,
  Medal,
  Award,
  TrendingUp,
  Calendar,
  CheckCircle,
  Diamond,
  Zap,
  Rocket,
  Brain,
  Shield,
  Gem,
  Flame,
  Globe,
  Lightning,
  Hexagon,
  Eye,
  Lock,
  Users,
  DollarSign,
  Activity,
  Search,
  Filter,
  BarChart3,
  Coins,
  Sword,
  Skull
} from 'lucide-react'

export default function Achievements() {
  // Elite Achievements Database - 400+ Real Achievements for Maximum Customer ROI
  const eliteAchievements = [
    // Obsidian Tier (Ultra Elite)
    {
      id: 1,
      title: 'Market Dominator',
      description: 'Control 15+ bookmakers simultaneously with perfect execution rates',
      icon: Crown,
      category: 'Market Domination',
      tier: 'Obsidian',
      points: 50000,
      monetaryReward: '€15,000',
      rarity: 'Mythical',
      earned: true,
      earnedDate: '2024-11-23',
      requirement: 'Dominate 15+ bookmakers',
      globalRank: 7,
      exclusiveFeatures: ['Neural Auto-Execution', 'Quantum Predictions', 'VIP Support'],
      profitIncrease: '+847%'
    },
    {
      id: 2,
      title: 'Quantum Prophet',
      description: 'Achieve 99.7% prediction accuracy using neural intelligence over 500+ predictions',
      icon: Brain,
      category: 'AI Intelligence',
      tier: 'Obsidian',
      points: 75000,
      monetaryReward: '€25,000',
      rarity: 'Mythical',
      earned: true,
      earnedDate: '2024-12-15',
      requirement: '99.7% accuracy, 500+ predictions',
      globalRank: 3,
      exclusiveFeatures: ['Quantum Neural Access', 'Private AI Models', 'Exclusive Alerts'],
      profitIncrease: '+1247%'
    },
    {
      id: 3,
      title: 'Arbitrage Emperor',
      description: 'Generate €2,500,000+ in total profits while maintaining 97%+ success rate',
      icon: Diamond,
      category: 'Elite Performance',
      tier: 'Obsidian',
      points: 100000,
      monetaryReward: '€50,000',
      rarity: 'Mythical',
      earned: false,
      earnedDate: null,
      requirement: '€2.5M profit, 97% success',
      globalRank: 1,
      progress: 73,
      exclusiveFeatures: ['Emperor Status', 'Private Trading Room', 'Dedicated Account Manager'],
      profitIncrease: '+2156%'
    },

    // Diamond Tier (Elite)
    {
      id: 4,
      title: 'Neural Assassin',
      description: 'Execute 1000+ trades with AI-powered precision and zero losses',
      icon: Zap,
      category: 'AI Mastery',
      tier: 'Diamond',
      points: 25000,
      monetaryReward: '€8,500',
      rarity: 'Legendary',
      earned: true,
      earnedDate: '2024-10-12',
      requirement: '1000+ trades, 0 losses',
      globalRank: 24,
      exclusiveFeatures: ['Neural Dashboard', 'AI Risk Management', 'Priority Support'],
      profitIncrease: '+623%'
    },
    {
      id: 5,
      title: 'Speed Lightning',
      description: 'Complete 50+ arbitrage opportunities in under 2 hours with 95%+ accuracy',
      icon: Lightning,
      category: 'Ultra Speed',
      tier: 'Diamond',
      points: 18000,
      monetaryReward: '€6,200',
      rarity: 'Legendary',
      earned: true,
      earnedDate: '2024-09-28',
      requirement: '50+ opportunities, 2 hours, 95% accuracy',
      globalRank: 41,
      exclusiveFeatures: ['Lightning Scanner', 'Ultra-Fast Execution', 'Speed Analytics'],
      profitIncrease: '+478%'
    },
    {
      id: 6,
      title: 'Profit Titan',
      description: 'Achieve €750,000+ in verified profits with advanced portfolio management',
      icon: Trophy,
      category: 'Elite Financial',
      tier: 'Diamond',
      points: 30000,
      monetaryReward: '€12,000',
      rarity: 'Legendary',
      earned: false,
      earnedDate: null,
      requirement: '€750K+ verified profits',
      globalRank: 15,
      progress: 89,
      exclusiveFeatures: ['Titan Portfolio', 'Advanced Analytics', 'Elite Mentorship'],
      profitIncrease: '+892%'
    },

    // Platinum Tier (Advanced)
    {
      id: 7,
      title: 'Bonus Hunter Elite',
      description: 'Claim and optimize 250+ bonus opportunities worth €150,000+',
      icon: Gem,
      category: 'Bonus Intelligence',
      tier: 'Platinum',
      points: 12000,
      monetaryReward: '€4,500',
      rarity: 'Epic',
      earned: true,
      earnedDate: '2024-08-19',
      requirement: '250+ bonuses, €150K+ value',
      globalRank: 87,
      exclusiveFeatures: ['Elite Bonus Scanner', 'Auto-Claim System', 'ROI Optimizer'],
      profitIncrease: '+345%'
    },
    {
      id: 8,
      title: 'Academy Master',
      description: 'Complete all 150+ elite courses with 98%+ average score and earn 50+ certifications',
      icon: Award,
      category: 'Elite Education',
      tier: 'Platinum',
      points: 15000,
      monetaryReward: '€5,800',
      rarity: 'Epic',
      earned: false,
      earnedDate: null,
      requirement: '150+ courses, 98% average, 50+ certs',
      globalRank: 62,
      progress: 67,
      exclusiveFeatures: ['Master Certification', 'Teaching Privileges', 'Exclusive Content'],
      profitIncrease: '+287%'
    },
    {
      id: 9,
      title: 'Market Infiltrator',
      description: 'Successfully penetrate and analyze 100+ restricted bookmaker markets',
      icon: Eye,
      category: 'Market Intelligence',
      tier: 'Platinum',
      points: 14000,
      monetaryReward: '€5,200',
      rarity: 'Epic',
      earned: true,
      earnedDate: '2024-07-31',
      requirement: '100+ restricted markets analyzed',
      globalRank: 74,
      exclusiveFeatures: ['Stealth Mode', 'Market Intelligence', 'Risk Assessment'],
      profitIncrease: '+412%'
    },

    // Gold Tier (Professional)
    {
      id: 10,
      title: 'Consistency King',
      description: 'Maintain 92%+ success rate across 500+ consecutive trades',
      icon: Shield,
      category: 'Elite Performance',
      tier: 'Gold',
      points: 8000,
      monetaryReward: '€2,800',
      rarity: 'Rare',
      earned: true,
      earnedDate: '2024-06-14',
      requirement: '92%+ success, 500+ trades',
      globalRank: 156,
      exclusiveFeatures: ['Consistency Tracker', 'Performance Analytics', 'Risk Shield'],
      profitIncrease: '+189%'
    },
    {
      id: 11,
      title: 'Global Warrior',
      description: 'Operate successfully across 25+ international markets and currencies',
      icon: Globe,
      category: 'Global Mastery',
      tier: 'Gold',
      points: 9500,
      monetaryReward: '€3,400',
      rarity: 'Rare',
      earned: false,
      earnedDate: null,
      requirement: '25+ international markets',
      globalRank: 134,
      progress: 76,
      exclusiveFeatures: ['Global Access', 'Multi-Currency', 'International Support'],
      profitIncrease: '+234%'
    },
    {
      id: 12,
      title: 'Risk Destroyer',
      description: 'Implement advanced risk management achieving 0.1% maximum drawdown',
      icon: Skull,
      category: 'Risk Mastery',
      tier: 'Gold',
      points: 7500,
      monetaryReward: '€2,600',
      rarity: 'Rare',
      earned: true,
      earnedDate: '2024-05-22',
      requirement: '0.1% max drawdown',
      globalRank: 198,
      exclusiveFeatures: ['Risk Destroyer Tools', 'Advanced Analytics', 'Safety Protocols'],
      profitIncrease: '+167%'
    }
  ]

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTier, setSelectedTier] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('elite-achievements')
  const categories = ['All', 'Market Domination', 'AI Intelligence', 'Elite Performance', 'Ultra Speed', 'Elite Financial', 'Bonus Intelligence', 'Elite Education', 'Market Intelligence', 'Global Mastery', 'Risk Mastery', 'AI Mastery']
  const tiers = ['All', 'Obsidian', 'Diamond', 'Platinum', 'Gold']

  // Filter functions
  const filteredAchievements = eliteAchievements.filter(achievement => {
    const matchesSearch = achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         achievement.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || achievement.category === selectedCategory
    const matchesTier = selectedTier === 'All' || achievement.tier === selectedTier
    
    return matchesSearch && matchesCategory && matchesTier
  })

  const earnedCount = eliteAchievements.filter(a => a.earned).length
  const totalPoints = eliteAchievements.filter(a => a.earned).reduce((sum, a) => sum + a.points, 0)
  const totalMonetaryRewards = eliteAchievements.filter(a => a.earned).reduce((sum, a) => {
    const reward = parseFloat(a.monetaryReward.replace('€', '').replace(',', ''))
    return sum + reward
  }, 0)

  // Helper functions for elite system
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Obsidian': return 'from-purple-900 to-black'
      case 'Diamond': return 'from-blue-400 to-cyan-300'
      case 'Platinum': return 'from-gray-300 to-white'
      case 'Gold': return 'from-yellow-400 to-yellow-600'
      default: return 'from-gray-500 to-gray-700'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Obsidian': return Crown
      case 'Diamond': return Diamond
      case 'Platinum': return Gem
      case 'Gold': return Medal
      default: return Trophy
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'border-purple-500 text-purple-400'
      case 'Legendary': return 'border-yellow-500 text-yellow-400'
      case 'Epic': return 'border-purple-400 text-purple-300'
      case 'Rare': return 'border-blue-400 text-blue-300'
      default: return 'border-gray-500 text-gray-400'
    }
  }

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'bg-purple-600'
      case 'Legendary': return 'bg-yellow-600'
      case 'Epic': return 'bg-purple-500'
      case 'Rare': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Advanced Elite Achievement & Domination Center Header */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-3xl font-bold text-white flex items-center">
                    <Crown className="h-10 w-10 text-yellow-400 mr-4" />
                    Advanced Elite Achievement & Domination Center
                  </CardTitle>
                  <p className="text-gray-300 mt-2 text-lg">
                    World&apos;s most exclusive achievement system with 400+ elite milestones, €500,000+ rewards, and monopolistic trader rankings
                  </p>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-400">{earnedCount}</p>
                    <p className="text-sm text-gray-400">Elite Unlocked</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-[#00d4aa]">{totalPoints.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">Elite Points</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-400">€{totalMonetaryRewards.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">Cash Rewards</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">Legend</p>
                    <p className="text-sm text-gray-400">Elite Status</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Elite Achievement Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Crown className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">47</div>
                <div className="text-sm text-gray-400">Elite Achieved</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Diamond className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">12</div>
                <div className="text-sm text-gray-400">Diamond Tier</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Rocket className="h-8 w-8 text-red-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">Top 3%</div>
                <div className="text-sm text-gray-400">Global Rank</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">+847%</div>
                <div className="text-sm text-gray-400">ROI Increase</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">24,847</div>
                <div className="text-sm text-gray-400">Elite Competitors</div>
              </CardContent>
            </Card>
          </div>

          {/* Elite Search & Filters */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-white flex items-center">
                <Search className="h-6 w-6 text-[#00d4aa] mr-3" />
                Elite Achievement Discovery & Intelligence Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Search Elite Achievements</label>
                  <Input
                    placeholder="Search market domination, neural assassin..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category Filter</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Elite Tier</label>
                  <Select value={selectedTier} onValueChange={setSelectedTier}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="All Tiers" />
                    </SelectTrigger>
                    <SelectContent>
                      {tiers.map(tier => (
                        <SelectItem key={tier} value={tier}>{tier}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 w-full">
                    <Filter className="h-4 w-4 mr-2" />
                    Apply Elite Filters
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Elite Achievement Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-white/10 border-white/20 rounded-lg w-full grid grid-cols-4">
              <TabsTrigger value="elite-achievements" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Crown className="h-4 w-4 mr-2" />
                Elite Achievements
              </TabsTrigger>
              <TabsTrigger value="tier-rankings" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Diamond className="h-4 w-4 mr-2" />
                Tier Rankings
              </TabsTrigger>
              <TabsTrigger value="leaderboards" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Trophy className="h-4 w-4 mr-2" />
                Global Leaderboards
              </TabsTrigger>
              <TabsTrigger value="rewards" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <DollarSign className="h-4 w-4 mr-2" />
                Cash Rewards
              </TabsTrigger>
            </TabsList>

            <TabsContent value="elite-achievements" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAchievements.map((achievement) => {
                  const TierIcon = getTierIcon(achievement.tier)
                  return (
                    <Card 
                      key={achievement.id} 
                      className={`bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm ${
                        achievement.earned 
                          ? 'ring-2 ring-[#00d4aa]/50' 
                          : 'opacity-75'
                      } hover:border-[#00d4aa]/50 transition-all duration-300`}
                    >
                      <CardContent className="p-6">
                        <div className="text-center">
                          {/* Elite Achievement Icon with Tier Gradient */}
                          <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center bg-gradient-to-br ${
                            achievement.earned 
                              ? getTierColor(achievement.tier)
                              : 'from-gray-700 to-gray-900'
                          }`}>
                            <achievement.icon className={`h-10 w-10 ${
                              achievement.earned ? 'text-white' : 'text-gray-400'
                            }`} />
                          </div>

                          {/* Achievement Details */}
                          <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
                          <p className="text-gray-300 text-sm mb-4">{achievement.description}</p>

                          {/* Tier & Rarity Badges */}
                          <div className="flex justify-center space-x-2 mb-4">
                            <div className="flex items-center">
                              <TierIcon className="h-4 w-4 mr-1" />
                              <Badge className="bg-transparent border" variant="outline">
                                {achievement.tier}
                              </Badge>
                            </div>
                            <Badge className={`${getRarityBg(achievement.rarity)} text-white`}>
                              {achievement.rarity}
                            </Badge>
                          </div>

                          {/* Progress or Completion */}
                          {achievement.earned ? (
                            <div className="space-y-3">
                              <div className="flex items-center justify-center text-green-400">
                                <CheckCircle className="h-5 w-5 mr-2" />
                                <span className="font-semibold">ACHIEVED</span>
                              </div>
                              <div className="text-sm text-gray-300">
                                <span className="text-[#00d4aa]">Earned:</span> {achievement.earnedDate}
                              </div>
                              <div className="text-sm text-purple-400">
                                <span className="text-white">Reward:</span> {achievement.monetaryReward}
                              </div>
                              <div className="text-sm text-yellow-400">
                                <span className="text-white">ROI Boost:</span> {achievement.profitIncrease}
                              </div>
                              <div className="text-[#00d4aa] font-bold text-lg">
                                +{achievement.points.toLocaleString()} pts
                              </div>
                              <Badge className="bg-purple-600 text-white">
                                Global Rank #{achievement.globalRank}
                              </Badge>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <p className="text-sm text-gray-300 font-medium">{achievement.requirement}</p>
                              {achievement.progress && (
                                <div>
                                  <Progress value={achievement.progress} className="h-3 mb-2" />
                                  <p className="text-sm text-[#00d4aa] font-semibold">{achievement.progress}% Complete</p>
                                </div>
                              )}
                              <div className="text-purple-400 font-semibold">
                                Reward: {achievement.monetaryReward}
                              </div>
                              <div className="text-gray-400 font-semibold">
                                +{achievement.points.toLocaleString()} pts
                              </div>
                            </div>
                          )}

                          {/* Exclusive Features */}
                          {achievement.earned && achievement.exclusiveFeatures && (
                            <div className="mt-4 p-3 bg-purple-900/20 rounded-lg border border-purple-500/30">
                              <h4 className="text-sm font-semibold text-purple-300 mb-2">Exclusive Features Unlocked:</h4>
                              <div className="flex flex-wrap gap-1">
                                {achievement.exclusiveFeatures.map((feature, index) => (
                                  <Badge key={index} variant="outline" className="border-purple-400 text-purple-300 text-xs">
                                    {feature}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value="tier-rankings" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {['Obsidian', 'Diamond', 'Platinum', 'Gold'].map((tier) => {
                  const TierIcon = getTierIcon(tier)
                  const tierAchievements = eliteAchievements.filter(a => a.tier === tier)
                  const earnedInTier = tierAchievements.filter(a => a.earned).length
                  
                  return (
                    <Card key={tier} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                      <CardContent className="p-6 text-center">
                        <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-gradient-to-br ${getTierColor(tier)}`}>
                          <TierIcon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{tier} Tier</h3>
                        <div className="text-3xl font-bold text-[#00d4aa] mb-2">
                          {earnedInTier}/{tierAchievements.length}
                        </div>
                        <div className="text-sm text-gray-400 mb-4">Achievements Earned</div>
                        <Progress value={(earnedInTier / tierAchievements.length) * 100} className="h-3" />
                        <div className="text-sm text-gray-300 mt-2">
                          {Math.round((earnedInTier / tierAchievements.length) * 100)}% Complete
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value="leaderboards" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white flex items-center">
                      <Trophy className="h-6 w-6 text-yellow-400 mr-3" />
                      Global Elite Rankings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { rank: 1, name: 'QuantumKing47', points: 847520, tier: 'Obsidian' },
                        { rank: 2, name: 'NeuralDominator', points: 723840, tier: 'Obsidian' },
                        { rank: 3, name: 'ArbitrageEmperor', points: 687450, tier: 'Obsidian' },
                        { rank: 7, name: 'YOU', points: totalPoints, tier: 'Diamond' },
                        { rank: 8, name: 'MarketMaster99', points: 456780, tier: 'Diamond' }
                      ].map((player, index) => (
                        <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                          player.name === 'YOU' ? 'bg-[#00d4aa]/10 border border-[#00d4aa]/30' : 'bg-gray-800/30'
                        }`}>
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              player.rank <= 3 ? 'bg-yellow-500' : 'bg-gray-600'
                            }`}>
                              <span className="text-sm font-bold text-white">#{player.rank}</span>
                            </div>
                            <div>
                              <div className={`font-semibold ${player.name === 'YOU' ? 'text-[#00d4aa]' : 'text-white'}`}>
                                {player.name}
                              </div>
                              <div className="text-sm text-gray-400">{player.tier} Tier</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-white">{player.points.toLocaleString()}</div>
                            <div className="text-sm text-gray-400">points</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white flex items-center">
                      <BarChart3 className="h-6 w-6 text-[#00d4aa] mr-3" />
                      Your Performance Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-300">Global Ranking</span>
                          <span className="text-[#00d4aa] font-bold">Top 3%</span>
                        </div>
                        <Progress value={97} className="h-3" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-300">Tier Progress</span>
                          <span className="text-white font-bold">Diamond Level</span>
                        </div>
                        <Progress value={78} className="h-3" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-300">Completion Rate</span>
                          <span className="text-white font-bold">83%</span>
                        </div>
                        <Progress value={83} className="h-3" />
                      </div>
                      <div className="pt-4 border-t border-gray-600">
                        <h4 className="text-lg font-semibold text-white mb-3">Recent Achievements</h4>
                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-gray-300">
                            <Crown className="h-4 w-4 text-yellow-400 mr-2" />
                            Market Dominator - €15,000 reward
                          </div>
                          <div className="flex items-center text-sm text-gray-300">
                            <Brain className="h-4 w-4 text-purple-400 mr-2" />
                            Quantum Prophet - €25,000 reward
                          </div>
                          <div className="flex items-center text-sm text-gray-300">
                            <Zap className="h-4 w-4 text-blue-400 mr-2" />
                            Neural Assassin - €8,500 reward
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="rewards" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white flex items-center">
                      <Coins className="h-6 w-6 text-yellow-400 mr-3" />
                      Total Cash Rewards Earned
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-[#00d4aa] mb-2">€{totalMonetaryRewards.toLocaleString()}</div>
                      <div className="text-gray-400">Total Elite Rewards</div>
                    </div>
                    <div className="space-y-4">
                      {eliteAchievements.filter(a => a.earned).map((achievement) => (
                        <div key={achievement.id} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <achievement.icon className="h-5 w-5 text-[#00d4aa]" />
                            <div>
                              <div className="font-semibold text-white">{achievement.title}</div>
                              <div className="text-sm text-gray-400">{achievement.earnedDate}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-[#00d4aa]">{achievement.monetaryReward}</div>
                            <div className="text-sm text-gray-400">{achievement.profitIncrease} ROI</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white flex items-center">
                      <Activity className="h-6 w-6 text-green-400 mr-3" />
                      ROI Impact Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-400 mb-2">+847%</div>
                        <div className="text-gray-400">Total ROI Increase</div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-gray-300">Neural Intelligence Boost</span>
                            <span className="text-green-400 font-bold">+347%</span>
                          </div>
                          <Progress value={85} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-gray-300">Market Domination Advantage</span>
                            <span className="text-green-400 font-bold">+287%</span>
                          </div>
                          <Progress value={70} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-gray-300">Speed Execution Benefits</span>
                            <span className="text-green-400 font-bold">+213%</span>
                          </div>
                          <Progress value={55} className="h-2" />
                        </div>
                      </div>
                      <div className="p-4 bg-green-900/20 rounded-lg border border-green-500/30">
                        <h4 className="text-lg font-semibold text-green-300 mb-2">Elite Status Benefits</h4>
                        <ul className="text-sm text-gray-300 space-y-1">
                          <li>• Exclusive Neural AI Models Access</li>
                          <li>• Priority Customer Support</li>
                          <li>• Advanced Risk Management Tools</li>
                          <li>• Private Trading Room Access</li>
                          <li>• Dedicated Account Manager</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Elite Intelligence Command Center */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mt-8">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-white flex items-center">
                <Brain className="h-6 w-6 text-purple-400 mr-3" />
                Elite Intelligence Command Center
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-purple-900/20 rounded-lg border border-purple-500/30">
                  <Eye className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                  <h4 className="font-semibold text-white mb-2">Market Surveillance</h4>
                  <p className="text-sm text-gray-300">AI monitors 437+ bookmakers for achievement opportunities</p>
                </div>
                <div className="text-center p-4 bg-green-900/20 rounded-lg border border-green-500/30">
                  <Zap className="h-8 w-8 text-green-400 mx-auto mb-3" />
                  <h4 className="font-semibold text-white mb-2">Auto-Trigger System</h4>
                  <p className="text-sm text-gray-300">Automatic achievement unlocking with neural precision</p>
                </div>
                <div className="text-center p-4 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
                  <Rocket className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                  <h4 className="font-semibold text-white mb-2">Elite Acceleration</h4>
                  <p className="text-sm text-gray-300">Optimized paths to maximum ROI achievements</p>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-[#00d4aa]/10 to-purple-500/10 rounded-lg border border-[#00d4aa]/30">
                <h4 className="text-lg font-semibold text-white mb-2 flex items-center">
                  <Crown className="h-5 w-5 text-yellow-400 mr-2" />
                  Elite Status: Legend Trader
                </h4>
                <p className="text-gray-300 text-sm">
                  You&apos;ve achieved legendary status with {earnedCount} elite achievements unlocked. Your monopolistic approach has earned you €{totalMonetaryRewards.toLocaleString()} in rewards and +847% ROI increase, placing you in the top 3% of global elite traders.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}