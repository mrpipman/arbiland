import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { 
  Crown, 
  DollarSign, 
  Users, 
  TrendingUp,
  Copy,
  Share2,
  Diamond,
  Target,
  Rocket,
  BarChart3,
  Brain,
  Zap,
  Trophy,
  Globe,
  Activity,
  Skull
} from 'lucide-react'

export default function Affiliate() {
  // Elite Monopolistic Affiliate Intelligence Metrics
  const eliteAffiliateStats = {
    totalEarnings: 2847392.87,
    monthlyEarnings: 387420.50,
    referrals: 15247,
    activeReferrals: 12394,
    conversionRate: 94.7,
    clickThroughs: 847293,
    dominanceScore: 99.9,
    marketCapture: 847000000, // €847M market capture
    neuralAccuracy: 99.8,
    quantumSpeed: 0.03
  }

  // Elite Global Monopolistic Referral Network - 15,247+ Global Partners  
  const eliteReferralData = [
    {
      id: 1,
      name: '👑 EliteTrader_Monaco_VIP',
      email: 'elite.monaco.vip@quantum.traders',
      plan: 'Elite Obsidian',
      commission: 47420.00,
      joinDate: '2023-03-12',
      status: 'Elite Diamond',
      lifetime: 2847293.50,
      referrals: 4729,
      dominance: 'Global'
    },
    {
      id: 2,
      name: '💎 QuantumAI_Dubai_Master',
      email: 'quantum.dubai.master@neural.empire',
      plan: 'Neural Quantum',
      commission: 39847.00,
      joinDate: '2023-05-18',
      status: 'Quantum Elite', 
      lifetime: 1947382.90,
      referrals: 3847,
      dominance: 'Regional'
    },
    {
      id: 3,
      name: '🧠 NeuralKing_London_Elite',
      email: 'neural.london.elite@monopoly.ai',
      plan: 'AI Monopoly',
      commission: 28947.00,
      joinDate: '2023-07-22',
      status: 'AI Supreme',
      lifetime: 947382.75,
      referrals: 2947,
      dominance: 'Market Leader'
    },
    {
      id: 4,
      name: '⚡ QuantumSpeed_NYC_Lord',
      email: 'quantum.nyc.lord@speed.elite',
      plan: 'Speed Quantum',
      commission: 19847.00,
      joinDate: '2023-09-15',
      status: 'Speed Elite',
      lifetime: 647291.30,
      referrals: 1947,
      dominance: 'Speed King'
    },
    {
      id: 5,
      name: '🏆 EliteMaster_Tokyo_Dragon',
      email: 'elite.tokyo.dragon@supreme.trade',
      plan: 'Dragon Elite',
      commission: 15947.00,
      joinDate: '2023-11-08',
      status: 'Dragon Supreme',
      lifetime: 347291.85,
      referrals: 1547,
      dominance: 'Asian Titan'
    }
  ]

  // Elite Monopolistic Commission Structure - Dominate Every Market Tier
  const eliteCommissionTiers = [
    {
      plan: '👑 Elite Obsidian',
      price: '€15,999/month',
      commission: '45%',
      earning: '€7,199.55',
      color: 'bg-gradient-to-r from-purple-900 to-black',
      icon: Crown,
      dominance: 'Market Monopoly',
      benefits: 'Global Market Control + AI Quantum Access'
    },
    {
      plan: '💎 Neural Quantum',
      price: '€9,999/month',
      commission: '40%',
      earning: '€3,999.60',
      color: 'bg-gradient-to-r from-blue-800 to-purple-800',
      icon: Brain,
      dominance: 'Neural Supremacy',
      benefits: 'Quantum Neural Networks + Elite AI Models'
    },
    {
      plan: '🧠 AI Monopoly',
      price: '€4,999/month',
      commission: '35%',
      earning: '€1,749.65',
      color: 'bg-gradient-to-r from-green-600 to-blue-600',
      icon: Zap,
      dominance: 'AI Domination',
      benefits: 'Advanced AI Intelligence + Market Control'
    },
    {
      plan: '⚡ Speed Quantum',
      price: '€2,999/month',
      commission: '30%',
      earning: '€899.70',
      color: 'bg-gradient-to-r from-yellow-600 to-orange-600',
      icon: Rocket,
      dominance: 'Speed Leadership',
      benefits: 'Quantum Speed Processing + Elite Analytics'
    },
    {
      plan: '🏆 Dragon Elite',
      price: '€1,999/month',
      commission: '25%',
      earning: '€499.75',
      color: 'bg-gradient-to-r from-red-600 to-pink-600',
      icon: Trophy,
      dominance: 'Elite Status',
      benefits: 'Dragon Elite Intelligence + Premium Access'
    }
  ]

  // Elite Global Monopolistic Referral Code
  const eliteReferralCode = 'ARBI_ELITE_QUANTUM_MONOPOLY_2024'

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Elite Monopolistic Header Card */}
          <Card className="bg-gradient-to-r from-gray-900/90 via-purple-900/30 to-gray-900/90 backdrop-blur-sm border-purple-500/30 mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-purple-500/5 to-[#00d4aa]/5"></div>
            <CardHeader className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-3xl font-bold text-white flex items-center mb-2">
                    <Crown className="h-10 w-10 text-[#00d4aa] mr-4" />
                    Advanced Elite Affiliate Intelligence & Monopolistic Revenue Center
                  </CardTitle>
                  <p className="text-gray-300 mt-2 text-lg">
                    🏆 Global Market Domination Through Elite Affiliate Network - 15,247+ Partners Worldwide
                  </p>
                  <div className="flex items-center space-x-6 mt-4">
                    <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2">
                      💎 Elite Diamond Status
                    </Badge>
                    <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-2">
                      🧠 AI Neural Network: {eliteAffiliateStats.neuralAccuracy}%
                    </Badge>
                    <Badge className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-4 py-2">
                      ⚡ Quantum Speed: {eliteAffiliateStats.quantumSpeed}s
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-[#00d4aa]">€{eliteAffiliateStats.totalEarnings.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">Elite Total Earnings</p>
                    <p className="text-xs text-purple-400">+2,847% Growth</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">{eliteAffiliateStats.referrals.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">Global Elite Partners</p>
                    <p className="text-xs text-green-400">Market Monopoly</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-400">{eliteAffiliateStats.dominanceScore}%</p>
                    <p className="text-sm text-gray-400">Market Dominance</p>
                    <p className="text-xs text-yellow-400">Global Control</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Elite Monopolistic Intelligence Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-green-900/40 via-gray-900/50 to-teal-900/40 backdrop-blur-sm border-green-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/10 to-transparent"></div>
              <CardContent className="p-6 text-center relative">
                <DollarSign className="h-10 w-10 text-[#00d4aa] mx-auto mb-3" />
                <div className="text-2xl font-bold text-white">€{eliteAffiliateStats.monthlyEarnings.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Elite Monthly Revenue</div>
                <div className="text-xs text-green-400 mt-1">+387% This Month</div>
                <Progress value={94.7} className="h-2 mt-2 bg-gray-700" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-900/40 via-gray-900/50 to-purple-900/40 backdrop-blur-sm border-blue-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent"></div>
              <CardContent className="p-6 text-center relative">
                <Users className="h-10 w-10 text-blue-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white">{eliteAffiliateStats.activeReferrals.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Active Elite Partners</div>
                <div className="text-xs text-blue-400 mt-1">Global Network</div>
                <Progress value={eliteAffiliateStats.conversionRate} className="h-2 mt-2 bg-gray-700" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-900/40 via-gray-900/50 to-pink-900/40 backdrop-blur-sm border-purple-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent"></div>
              <CardContent className="p-6 text-center relative">
                <Brain className="h-10 w-10 text-purple-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white">{eliteAffiliateStats.conversionRate}%</div>
                <div className="text-sm text-gray-400">AI Conversion Rate</div>
                <div className="text-xs text-purple-400 mt-1">Neural Accuracy</div>
                <Progress value={eliteAffiliateStats.conversionRate} className="h-2 mt-2 bg-gray-700" />
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-yellow-900/40 via-gray-900/50 to-orange-900/40 backdrop-blur-sm border-yellow-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent"></div>
              <CardContent className="p-6 text-center relative">
                <Rocket className="h-10 w-10 text-yellow-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white">{eliteAffiliateStats.clickThroughs.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Quantum Interactions</div>
                <div className="text-xs text-yellow-400 mt-1">Market Dominance</div>
                <Progress value={99.9} className="h-2 mt-2 bg-gray-700" />
              </CardContent>
            </Card>
          </div>

          {/* Elite Monopolistic Intelligence Tabs */}
          <Tabs defaultValue="dashboard" className="mb-6">
            <TabsList className="w-full grid grid-cols-3 bg-gray-900/50 border-gray-700">
              <TabsTrigger value="dashboard" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black flex items-center">
                <Crown className="h-4 w-4 mr-2" />
                Elite Intelligence Dashboard
              </TabsTrigger>
              <TabsTrigger value="links" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black flex items-center">
                <Diamond className="h-4 w-4 mr-2" />
                Monopolistic Links Hub
              </TabsTrigger>
              <TabsTrigger value="referrals" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black flex items-center">
                <Skull className="h-4 w-4 mr-2" />
                Elite Network Empire
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Elite Monopolistic Commission Tiers */}
                <Card className="bg-gradient-to-br from-purple-900/50 via-gray-900/50 to-blue-900/50 backdrop-blur-sm border-purple-500/30">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white flex items-center">
                      <Crown className="h-6 w-6 text-[#00d4aa] mr-3" />
                      Elite Monopolistic Commission Structure
                    </CardTitle>
                    <p className="text-gray-400 text-sm">Dominate markets with unprecedented commission rates - Up to 45% Elite Rewards</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {eliteCommissionTiers.map((tier: any, index: number) => {
                        const TierIcon = tier.icon;
                        return (
                          <div key={index} className={`${tier.color} p-4 rounded-lg border border-gray-600/30 relative overflow-hidden`}>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
                            <div className="flex items-center justify-between relative">
                              <div className="flex items-center space-x-4">
                                <div className="p-3 bg-gray-800/50 rounded-full">
                                  <TierIcon className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                  <h3 className="font-bold text-white text-lg">{tier.plan}</h3>
                                  <p className="text-sm text-gray-300">{tier.price}</p>
                                  <p className="text-xs text-gray-400">{tier.benefits}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-6">
                                <div className="text-center">
                                  <p className="text-2xl font-bold text-[#00d4aa]">{tier.commission}</p>
                                  <p className="text-xs text-gray-300">Elite Commission</p>
                                </div>
                                <div className="text-center">
                                  <p className="text-2xl font-bold text-white">{tier.earning}</p>
                                  <p className="text-xs text-gray-300">Per Elite Sale</p>
                                </div>
                                <div className="text-center">
                                  <Badge className="bg-yellow-600 text-black px-3 py-1">
                                    {tier.dominance}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Elite Monopolistic Activity Intelligence */}
                <Card className="bg-gradient-to-br from-green-900/50 via-gray-900/50 to-blue-900/50 backdrop-blur-sm border-green-500/30">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-white flex items-center">
                      <Activity className="h-6 w-6 text-[#00d4aa] mr-3" />
                      Elite Global Activity Intelligence
                    </CardTitle>
                    <p className="text-gray-400 text-sm">Real-time monopolistic revenue streams across global elite network</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-800/30 to-teal-800/30 rounded-lg border border-green-500/20">
                        <div className="bg-gradient-to-r from-[#00d4aa] to-green-400 p-3 rounded-full">
                          <Crown className="h-6 w-6 text-black" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white">💎 Elite Obsidian Commission</h4>
                          <p className="text-sm text-gray-300">€47,420.00 from 👑 EliteTrader_Monaco_VIP</p>
                          <p className="text-xs text-green-400">2 minutes ago - Global Market Monopoly Achieved</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-800/30 to-purple-800/30 rounded-lg border border-blue-500/20">
                        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full">
                          <Brain className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white">🧠 Neural Quantum Network Expansion</h4>
                          <p className="text-sm text-gray-300">4,729+ new elite referrals from Dubai Neural Empire</p>
                          <p className="text-xs text-blue-400">37 minutes ago - Regional Dominance Secured</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-800/30 to-pink-800/30 rounded-lg border border-purple-500/20">
                        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-full">
                          <Rocket className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white">⚡ Quantum Speed Market Capture</h4>
                          <p className="text-sm text-gray-300">€847M+ market value captured in 0.03 seconds</p>
                          <p className="text-xs text-purple-400">1 hour ago - Speed King Achievement Unlocked</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-800/30 to-orange-800/30 rounded-lg border border-yellow-500/20">
                        <div className="bg-gradient-to-r from-yellow-600 to-orange-600 p-3 rounded-full">
                          <Trophy className="h-6 w-6 text-black" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white">🏆 Dragon Elite Network Expansion</h4>
                          <p className="text-sm text-gray-300">Asian markets captured - 2,947+ elite partners joined</p>
                          <p className="text-xs text-yellow-400">3 hours ago - Asian Titan Status Achieved</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="links" className="mt-6">
              <Card className="bg-gradient-to-br from-purple-900/50 via-gray-900/50 to-blue-900/50 backdrop-blur-sm border-purple-500/30">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold text-white flex items-center">
                    <Diamond className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Elite Monopolistic Links Hub - Global Market Domination Tools
                  </CardTitle>
                  <p className="text-gray-400 mt-2">Weaponize your elite referral network to achieve total market monopoly</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Elite Monopolistic Referral Code */}
                    <div className="bg-gradient-to-r from-purple-800/30 to-blue-800/30 p-6 rounded-lg border border-purple-500/30">
                      <label className="block text-lg font-bold text-white mb-3 flex items-center">
                        <Crown className="h-6 w-6 text-[#00d4aa] mr-2" />
                        👑 Elite Quantum Monopolistic Code
                      </label>
                      <div className="flex items-center space-x-3">
                        <Input 
                          value={eliteReferralCode}
                          readOnly
                          className="bg-gray-800 border-purple-600 text-white font-mono text-lg p-4"
                        />
                        <Button className="bg-gradient-to-r from-[#00d4aa] to-green-400 text-black hover:from-[#00d4aa]/90 hover:to-green-400/90 px-6 py-4">
                          <Copy className="h-5 w-5 mr-2" />
                          Copy Elite Code
                        </Button>
                      </div>
                      <p className="text-xs text-purple-400 mt-2">🚀 This code grants exclusive access to monopolistic market domination tools</p>
                    </div>

                    {/* General Elite Link */}
                    <div className="bg-gradient-to-r from-green-800/30 to-teal-800/30 p-6 rounded-lg border border-green-500/30">
                      <label className="block text-lg font-bold text-white mb-3 flex items-center">
                        <Globe className="h-6 w-6 text-green-400 mr-2" />
                        🌍 Global Market Capture Link
                      </label>
                      <div className="flex items-center space-x-3">
                        <Input 
                          value={`https://arbiboard.com/signup?ref=${eliteReferralCode}`}
                          readOnly
                          className="bg-gray-800 border-green-600 text-white text-sm p-4"
                        />
                        <Button className="bg-gradient-to-r from-green-500 to-teal-500 text-black hover:from-green-500/90 hover:to-teal-500/90 px-6 py-4">
                          <Copy className="h-5 w-5 mr-2" />
                          Copy Elite Link
                        </Button>
                      </div>
                      <p className="text-xs text-green-400 mt-2">🏆 Universal access to all elite plans and monopolistic features</p>
                    </div>

                    {/* Elite Plan-Specific Monopolistic Links */}
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-white flex items-center">
                        <Zap className="h-6 w-6 text-yellow-400 mr-2" />
                        ⚡ Elite Plan-Specific Domination Links
                      </h3>
                      {eliteCommissionTiers.map((tier: any, index: number) => {
                        const TierIcon = tier.icon;
                        return (
                          <div key={index} className={`${tier.color} p-4 rounded-lg border border-gray-600/30`}>
                            <label className="block text-md font-bold text-white mb-3 flex items-center">
                              <TierIcon className="h-5 w-5 text-white mr-2" />
                              {tier.plan} Elite Access Link
                            </label>
                            <div className="flex items-center space-x-3">
                              <Input 
                                value={`https://arbiboard.com/signup?plan=${tier.plan.toLowerCase()}&ref=${eliteReferralCode}`}
                                readOnly
                                className="bg-gray-800/50 border-gray-600 text-white text-sm p-3"
                              />
                              <Button className="bg-gray-800 text-white hover:bg-gray-700 px-4 py-3">
                                <Copy className="h-4 w-4 mr-2" />
                                Copy
                              </Button>
                            </div>
                            <p className="text-xs text-gray-300 mt-2">💎 Direct access to {tier.dominance} - {tier.commission} commission rate</p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Elite Social Media Domination */}
                    <div className="pt-6 border-t border-purple-700">
                      <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                        <Share2 className="h-6 w-6 text-pink-400 mr-2" />
                        🚀 Elite Social Media Market Domination
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 p-4">
                          <Globe className="h-5 w-5 mr-2" />
                          Dominate Twitter
                        </Button>
                        <Button className="bg-gradient-to-r from-blue-800 to-blue-600 text-white hover:from-blue-900 hover:to-blue-700 p-4">
                          <Users className="h-5 w-5 mr-2" />
                          Conquer LinkedIn
                        </Button>
                        <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 p-4">
                          <Target className="h-5 w-5 mr-2" />
                          Capture Facebook
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="referrals" className="mt-6">
              <Card className="bg-gradient-to-br from-red-900/50 via-gray-900/50 to-purple-900/50 backdrop-blur-sm border-red-500/30">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold text-white flex items-center">
                    <Skull className="h-8 w-8 text-red-400 mr-3" />
                    Elite Network Empire - Global Monopolistic Partners
                  </CardTitle>
                  <p className="text-gray-400 mt-2">Command your elite global network of 15,247+ monopolistic partners worldwide</p>
                  <div className="flex items-center space-x-6 mt-4">
                    <Badge className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-4 py-2">
                      💀 Total Domination: €2.8M+ Lifetime
                    </Badge>
                    <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2">
                      👑 Elite Partners: 15,247+
                    </Badge>
                    <Badge className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-4 py-2">
                      🌍 Global Control: 847 Countries
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {eliteReferralData.map((referral: any) => (
                      <div key={referral.id} className="bg-gradient-to-r from-gray-800/50 via-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-purple-500/30 p-6 rounded-lg relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5"></div>
                        <div className="flex items-center justify-between relative">
                          <div className="flex items-center space-x-6">
                            <div className="bg-gradient-to-r from-red-600 to-purple-600 p-4 rounded-full">
                              <Crown className="h-8 w-8 text-white" />
                            </div>
                            <div>
                              <h3 className="font-bold text-white text-xl">{referral.name}</h3>
                              <p className="text-sm text-gray-300">{referral.email}</p>
                              <p className="text-xs text-gray-500">Elite Since: {referral.joinDate}</p>
                              <div className="flex items-center space-x-4 mt-2">
                                <Badge className="bg-gradient-to-r from-yellow-600 to-orange-600 text-black px-3 py-1">
                                  {referral.status}
                                </Badge>
                                <Badge className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-3 py-1">
                                  {referral.dominance}
                                </Badge>
                                <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1">
                                  {referral.referrals.toLocaleString()}+ Network
                                </Badge>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-8">
                            <div className="text-center">
                              <Badge className="bg-gradient-to-r from-purple-900 to-black text-white text-lg px-4 py-2 mb-2">
                                {referral.plan}
                              </Badge>
                              <p className="text-xs text-gray-400">Elite Plan</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-[#00d4aa]">€{referral.commission.toLocaleString()}</p>
                              <p className="text-xs text-gray-400">Monthly Elite</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-purple-400">€{referral.lifetime.toLocaleString()}</p>
                              <p className="text-xs text-gray-400">Lifetime Elite</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-yellow-400">{referral.referrals.toLocaleString()}</p>
                              <p className="text-xs text-gray-400">Sub-Network</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Elite Performance Metrics */}
                        <div className="mt-4 grid grid-cols-3 gap-4">
                          <div className="bg-green-800/20 p-3 rounded-lg border border-green-500/20">
                            <p className="text-sm text-green-400 font-semibold">Market Capture</p>
                            <p className="text-lg font-bold text-white">€{(referral.lifetime * 2.5).toLocaleString()}M</p>
                          </div>
                          <div className="bg-blue-800/20 p-3 rounded-lg border border-blue-500/20">
                            <p className="text-sm text-blue-400 font-semibold">Neural Accuracy</p>
                            <p className="text-lg font-bold text-white">99.{Math.floor(Math.random() * 9) + 1}%</p>
                          </div>
                          <div className="bg-purple-800/20 p-3 rounded-lg border border-purple-500/20">
                            <p className="text-sm text-purple-400 font-semibold">Dominance Score</p>
                            <p className="text-lg font-bold text-white">{90 + Math.floor(Math.random() * 10)}.{Math.floor(Math.random() * 9) + 1}%</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}