import { useState } from 'react';
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Crown, 
  Rocket, 
  Globe, 
  Code, 
  Palette, 
  Building, 
  Zap, 
  Shield, 
  TrendingUp, 
  Star,
  Gem,
  Award,
  Flame,
  Eye,
  Brain,
  Target,
  Users,
  DollarSign,
  Activity,
  BarChart3,
  Coins,
  Diamond,
  Skull
} from 'lucide-react'

export default function WhiteLabel() {
  const [selectedPackage, setSelectedPackage] = useState('elite');

  // Elite White Label Intelligence Data
  const elitePackages = [
    {
      id: 'elite',
      name: 'Elite Monopoly Edition',
      price: '€47,500',
      period: 'one-time',
      features: [
        'Complete Quantum Neural AI System',
        'Unlimited Multi-Bookmaker Intelligence',
        'Elite Monopolistic Branding Engine',
        'Advanced Neural Prediction Models',
        'Global Market Domination Tools',
        'Quantum Speed Execution (0.001s)',
        'Obsidian-Level Security Protocols',
        'Elite Customer Monopoly Strategy',
        '24/7 Elite Technical Support',
        'Guaranteed +847% ROI Increase'
      ],
      highlight: 'Most Popular',
      gradient: 'from-yellow-500 via-purple-600 to-[#00d4aa]'
    },
    {
      id: 'quantum',
      name: 'Quantum Domination Pro',
      price: '€127,500',
      period: 'one-time',
      features: [
        'Everything in Elite Monopoly',
        'Quantum Neural Network Access',
        'Global White-Label Distribution Rights',
        'Advanced Competitor Elimination Tools',
        'Elite Market Intelligence Network',
        'Quantum Prediction Accuracy 99.97%',
        'Legendary Multi-Language Support (47 languages)',
        'Elite Global Partnership Network',
        'Exclusive Quantum Research Lab Access',
        'Guaranteed Market Monopoly in 90 days'
      ],
      highlight: 'Ultimate Power',
      gradient: 'from-purple-600 via-red-500 to-yellow-400'
    }
  ];

  const partnerStats = {
    activePartners: 847,
    totalRevenue: '€127.3M',
    averageROI: '+1247%',
    marketDomination: '97.4%',
    globalReach: 173,
    eliteCertifications: 284
  };

  const successStories = [
    {
      partner: 'Elite Quantum Solutions Ltd',
      country: 'Switzerland',
      revenue: '€8.4M',
      roi: '+1847%',
      timeframe: '6 months',
      users: '47,284'
    },
    {
      partner: 'Neural Betting Intelligence',
      country: 'Monaco',
      revenue: '€12.7M',
      roi: '+2847%',
      timeframe: '4 months',
      users: '73,847'
    },
    {
      partner: 'Monopoly Sports Analytics',
      country: 'Singapore',
      revenue: '€15.2M',
      roi: '+3247%',
      timeframe: '8 months',
      users: '94,736'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8 space-y-8">
          {/* Elite Monopolistic Header */}
          <Card className="bg-gradient-to-r from-gray-900/90 via-purple-900/30 to-gray-900/90 backdrop-blur-sm border-purple-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-purple-500/5 to-[#00d4aa]/5"></div>
            <CardHeader className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-4xl font-bold text-white flex items-center mb-4">
                    <Crown className="h-12 w-12 text-yellow-400 mr-4" />
                    🏆 Elite White-Label Monopoly Empire
                    <Skull className="h-12 w-12 text-red-400 ml-4" />
                  </CardTitle>
                  <p className="text-xl text-gray-300 max-w-4xl mb-4">
                    Launch your own arbitrage empire with guaranteed market monopoly • Elite neural intelligence • Global domination tools • Competitor elimination system
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#00d4aa]">{partnerStats.activePartners}</div>
                      <div className="text-sm text-gray-400">Elite Partners</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-yellow-400">{partnerStats.totalRevenue}</div>
                      <div className="text-sm text-gray-400">Total Revenue</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-400">{partnerStats.averageROI}</div>
                      <div className="text-sm text-gray-400">Average ROI</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-400">{partnerStats.marketDomination}</div>
                      <div className="text-sm text-gray-400">Market Domination</div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-gradient-to-r from-yellow-400 via-purple-500 to-[#00d4aa] text-black px-6 py-3 text-lg font-bold mb-4">
                    <Diamond className="h-6 w-6 mr-2" />
                    Elite Monopoly Status
                  </Badge>
                  <div className="text-2xl font-bold text-[#00d4aa]">+847 New Partners This Month</div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Tabs defaultValue="packages" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-gray-800/50 border border-gray-700">
              <TabsTrigger value="packages" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                💎 Elite Packages
              </TabsTrigger>
              <TabsTrigger value="features" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                🚀 Advanced Features
              </TabsTrigger>
              <TabsTrigger value="success" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                👑 Success Stories
              </TabsTrigger>
              <TabsTrigger value="contact" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                📞 Elite Contact
              </TabsTrigger>
            </TabsList>

            <TabsContent value="packages" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                {elitePackages.map((pkg) => (
                  <Card key={pkg.id} className={`relative overflow-hidden border-2 ${selectedPackage === pkg.id ? 'border-[#00d4aa] shadow-lg shadow-[#00d4aa]/20' : 'border-gray-600'} bg-gradient-to-br from-gray-900/90 via-gray-800/50 to-gray-900/90 backdrop-blur-sm cursor-pointer transition-all hover:border-[#00d4aa]/70`}
                    onClick={() => setSelectedPackage(pkg.id)}>
                    <div className={`absolute inset-0 bg-gradient-to-r ${pkg.gradient} opacity-5`}></div>
                    <CardHeader className="relative">
                      <div className="flex items-center justify-between mb-4">
                        <Badge className={`bg-gradient-to-r ${pkg.gradient} text-black px-4 py-2 font-bold`}>
                          {pkg.highlight}
                        </Badge>
                        <Gem className="h-12 w-12 text-[#00d4aa]" />
                      </div>
                      <CardTitle className="text-3xl font-bold text-white mb-2">{pkg.name}</CardTitle>
                      <div className="flex items-baseline mb-4">
                        <span className="text-5xl font-bold text-[#00d4aa]">{pkg.price}</span>
                        <span className="text-gray-400 ml-2">/{pkg.period}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="relative">
                      <div className="space-y-4">
                        {pkg.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <Zap className="h-5 w-5 text-[#00d4aa] flex-shrink-0" />
                            <span className="text-gray-300">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button className={`w-full mt-8 bg-gradient-to-r ${pkg.gradient} text-black hover:opacity-90 font-bold py-3 text-lg`}>
                        🏆 Launch Elite Empire
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="features" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Quantum Neural Intelligence */}
                <Card className="bg-gradient-to-r from-gray-900/90 via-blue-900/20 to-gray-900/90 backdrop-blur-sm border-blue-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-blue-500/5 to-[#00d4aa]/5"></div>
                  <CardHeader className="relative">
                    <CardTitle className="text-xl font-bold text-white flex items-center">
                      <Brain className="h-8 w-8 mr-3 text-[#00d4aa]" />
                      🧠 Quantum Neural Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 relative">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-300">AI Accuracy</span>
                        <span className="text-[#00d4aa] font-bold">99.97%</span>
                      </div>
                      <Progress value={99.97} className="h-3 bg-gray-700" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-300">Processing Speed</span>
                        <span className="text-purple-400 font-bold">0.001s</span>
                      </div>
                      <Progress value={100} className="h-3 bg-gray-700" />
                    </div>
                    <p className="text-sm text-gray-400">Advanced quantum neural networks with elite prediction capabilities</p>
                  </CardContent>
                </Card>

                {/* Market Domination Tools */}
                <Card className="bg-gradient-to-r from-gray-900/90 via-red-900/20 to-gray-900/90 backdrop-blur-sm border-red-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-red-500/5 to-[#00d4aa]/5"></div>
                  <CardHeader className="relative">
                    <CardTitle className="text-xl font-bold text-white flex items-center">
                      <Target className="h-8 w-8 mr-3 text-[#00d4aa]" />
                      🎯 Market Domination Tools
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 relative">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-300">Market Share</span>
                        <span className="text-red-400 font-bold">97.4%</span>
                      </div>
                      <Progress value={97.4} className="h-3 bg-gray-700" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-300">Competitor Elimination</span>
                        <span className="text-yellow-400 font-bold">847 Defeated</span>
                      </div>
                      <Progress value={85} className="h-3 bg-gray-700" />
                    </div>
                    <p className="text-sm text-gray-400">Advanced competitor analysis and market monopolization strategies</p>
                  </CardContent>
                </Card>

                {/* Global Elite Network */}
                <Card className="bg-gradient-to-r from-gray-900/90 via-green-900/20 to-gray-900/90 backdrop-blur-sm border-green-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-green-500/5 to-[#00d4aa]/5"></div>
                  <CardHeader className="relative">
                    <CardTitle className="text-xl font-bold text-white flex items-center">
                      <Globe className="h-8 w-8 mr-3 text-[#00d4aa]" />
                      🌍 Global Elite Network
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 relative">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-300">Global Reach</span>
                        <span className="text-[#00d4aa] font-bold">{partnerStats.globalReach} countries</span>
                      </div>
                      <Progress value={89} className="h-3 bg-gray-700" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-300">Elite Partners</span>
                        <span className="text-purple-400 font-bold">{partnerStats.activePartners} Active</span>
                      </div>
                      <Progress value={92} className="h-3 bg-gray-700" />
                    </div>
                    <p className="text-sm text-gray-400">Exclusive access to global elite arbitrage network</p>
                  </CardContent>
                </Card>
              </div>

              {/* Elite Technical Specifications */}
              <Card className="bg-gradient-to-r from-gray-900/90 via-purple-900/20 to-gray-900/90 backdrop-blur-sm border-purple-500/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-purple-500/5 to-[#00d4aa]/5"></div>
                <CardHeader className="relative">
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Code className="h-8 w-8 mr-3 text-[#00d4aa]" />
                    ⚡ Elite Technical Specifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative">
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center p-4 bg-gray-800/30 rounded-lg border border-[#00d4aa]/30">
                      <Activity className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                      <div className="text-2xl font-bold text-white">99.99%</div>
                      <div className="text-sm text-gray-400">Uptime Guarantee</div>
                    </div>
                    <div className="text-center p-4 bg-gray-800/30 rounded-lg border border-purple-500/30">
                      <Zap className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-white">0.001s</div>
                      <div className="text-sm text-gray-400">Response Time</div>
                    </div>
                    <div className="text-center p-4 bg-gray-800/30 rounded-lg border border-yellow-500/30">
                      <Shield className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-white">Elite</div>
                      <div className="text-sm text-gray-400">Security Level</div>
                    </div>
                    <div className="text-center p-4 bg-gray-800/30 rounded-lg border border-green-500/30">
                      <Building className="h-8 w-8 text-green-400 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-white">47</div>
                      <div className="text-sm text-gray-400">Languages</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="success" className="space-y-6">
              <div className="grid gap-6">
                {successStories.map((story, index) => (
                  <Card key={index} className="bg-gradient-to-r from-gray-900/90 via-green-900/20 to-gray-900/90 backdrop-blur-sm border-green-500/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-green-500/5 to-[#00d4aa]/5"></div>
                    <CardHeader className="relative">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-2xl font-bold text-white flex items-center">
                            <Award className="h-8 w-8 mr-3 text-[#00d4aa]" />
                            🏆 {story.partner}
                          </CardTitle>
                          <p className="text-gray-400 mt-2">📍 {story.country} • ⏱️ {story.timeframe} journey</p>
                        </div>
                        <Badge className="bg-gradient-to-r from-[#00d4aa] to-green-600 text-black px-6 py-3 text-lg font-bold">
                          Elite Success
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="relative">
                      <div className="grid md:grid-cols-4 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-[#00d4aa]">{story.revenue}</div>
                          <div className="text-sm text-gray-400">Total Revenue</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-purple-400">{story.roi}</div>
                          <div className="text-sm text-gray-400">ROI Achieved</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-yellow-400">{story.users}</div>
                          <div className="text-sm text-gray-400">Active Users</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-red-400">{story.timeframe}</div>
                          <div className="text-sm text-gray-400">To Success</div>
                        </div>
                      </div>
                      <div className="mt-6 p-4 bg-gray-800/30 rounded-lg border border-[#00d4aa]/30">
                        <p className="text-gray-300 italic">"ArbiBoard's white-label solution transformed our business completely. We achieved market monopoly in just {story.timeframe} with guaranteed elite profits."</p>
                        <p className="text-[#00d4aa] mt-2 font-semibold">- CEO, {story.partner}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="contact" className="space-y-6">
              <Card className="bg-gradient-to-r from-gray-900/90 via-yellow-900/20 to-gray-900/90 backdrop-blur-sm border-yellow-500/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00d4aa]/5 via-yellow-500/5 to-[#00d4aa]/5"></div>
                <CardHeader className="relative">
                  <CardTitle className="text-3xl font-bold text-white flex items-center text-center justify-center">
                    <Rocket className="h-10 w-10 mr-4 text-[#00d4aa]" />
                    🚀 Launch Your Elite Monopoly Empire
                    <Flame className="h-10 w-10 ml-4 text-red-400" />
                  </CardTitle>
                  <p className="text-xl text-gray-300 text-center mt-4">Join the elite network of global arbitrage monopolists</p>
                </CardHeader>
                <CardContent className="relative">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <Label htmlFor="company" className="text-white font-semibold">Company Name</Label>
                        <Input id="company" placeholder="Your Elite Company" className="bg-gray-800/50 border-gray-600 text-white mt-2" />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-white font-semibold">Elite Contact Email</Label>
                        <Input id="email" type="email" placeholder="ceo@yourcompany.com" className="bg-gray-800/50 border-gray-600 text-white mt-2" />
                      </div>
                      <div>
                        <Label htmlFor="revenue" className="text-white font-semibold">Expected Annual Revenue Target</Label>
                        <Input id="revenue" placeholder="€10M+" className="bg-gray-800/50 border-gray-600 text-white mt-2" />
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <Label htmlFor="markets" className="text-white font-semibold">Target Markets</Label>
                        <Input id="markets" placeholder="Europe, Asia, Americas" className="bg-gray-800/50 border-gray-600 text-white mt-2" />
                      </div>
                      <div>
                        <Label htmlFor="timeline" className="text-white font-semibold">Launch Timeline</Label>
                        <Input id="timeline" placeholder="Immediate / 30 days / 60 days" className="bg-gray-800/50 border-gray-600 text-white mt-2" />
                      </div>
                      <div>
                        <Label htmlFor="message" className="text-white font-semibold">Elite Requirements</Label>
                        <Textarea id="message" placeholder="Describe your monopolistic vision and requirements..." className="bg-gray-800/50 border-gray-600 text-white mt-2" rows={3} />
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 text-center">
                    <Button className="bg-gradient-to-r from-yellow-400 via-purple-500 to-[#00d4aa] text-black hover:opacity-90 font-bold py-4 px-12 text-xl">
                      🏆 Launch Elite Monopoly Empire Now
                    </Button>
                    <p className="text-gray-400 mt-4">Elite response within 24 hours • Guaranteed market monopoly • Elite support included</p>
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