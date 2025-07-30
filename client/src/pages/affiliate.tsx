import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Globe, 
  DollarSign, 
  Users, 
  TrendingUp,
  Copy,
  Share2,
  Gift,
  Target,
  Calendar,
  BarChart3
} from 'lucide-react'

export default function Affiliate() {
  const affiliateStats = {
    totalEarnings: 3250.80,
    monthlyEarnings: 1125.50,
    referrals: 47,
    activeReferrals: 23,
    conversionRate: 8.2,
    clickThroughs: 573
  }

  const referralData = [
    {
      id: 1,
      name: 'ProTrader_Jake',
      email: 'jake.trader@email.com',
      plan: 'Premium',
      commission: 60.00,
      joinDate: '2024-01-15',
      status: 'Active'
    },
    {
      id: 2,
      name: 'BettingPro_Maria',
      email: 'maria.betting@email.com',
      plan: 'Standard',
      commission: 45.00,
      joinDate: '2024-01-18',
      status: 'Active'
    },
    {
      id: 3,
      name: 'QuickBets_Alex',
      email: 'alex.quick@email.com',
      plan: 'Basics',
      commission: 20.00,
      joinDate: '2024-01-22',
      status: 'Trial'
    }
  ]

  const commissionTiers = [
    {
      plan: 'Basics',
      price: '€99/month',
      commission: '20%',
      earning: '€19.80',
      color: 'bg-blue-600'
    },
    {
      plan: 'Standard',
      price: '€299/month',
      commission: '15%',
      earning: '€44.85',
      color: 'bg-purple-600'
    },
    {
      plan: 'Premium',
      price: '€599/month',
      commission: '10%',
      earning: '€59.90',
      color: 'bg-yellow-600'
    }
  ]

  const referralCode = 'ARBITRADE_VIP_2024'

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
                    <Globe className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Affiliate Program
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Earn commissions by referring new traders to ArbiBoard
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">€{affiliateStats.totalEarnings}</p>
                    <p className="text-sm text-gray-400">Total Earnings</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{affiliateStats.referrals}</p>
                    <p className="text-sm text-gray-400">Total Referrals</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">€{affiliateStats.monthlyEarnings}</div>
                <div className="text-sm text-gray-400">This Month</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{affiliateStats.activeReferrals}</div>
                <div className="text-sm text-gray-400">Active Referrals</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{affiliateStats.conversionRate}%</div>
                <div className="text-sm text-gray-400">Conversion Rate</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{affiliateStats.clickThroughs}</div>
                <div className="text-sm text-gray-400">Click-Throughs</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="dashboard" className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="dashboard" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <BarChart3 className="h-4 w-4 mr-2" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="links" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Share2 className="h-4 w-4 mr-2" />
                Referral Links
              </TabsTrigger>
              <TabsTrigger value="referrals" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Users className="h-4 w-4 mr-2" />
                My Referrals
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Commission Tiers */}
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Commission Structure</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {commissionTiers.map((tier, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className={`w-4 h-4 rounded-full ${tier.color}`}></div>
                            <div>
                              <h3 className="font-semibold text-white">{tier.plan}</h3>
                              <p className="text-sm text-gray-400">{tier.price}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-6">
                            <div className="text-center">
                              <p className="text-lg font-bold text-[#00d4aa]">{tier.commission}</p>
                              <p className="text-xs text-gray-400">Commission</p>
                            </div>
                            <div className="text-center">
                              <p className="text-lg font-bold text-white">{tier.earning}</p>
                              <p className="text-xs text-gray-400">Per Sale</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4 p-3 bg-gray-800/50 rounded-lg">
                        <div className="bg-[#00d4aa] p-2 rounded-full">
                          <DollarSign className="h-4 w-4 text-black" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">Commission Earned</h4>
                          <p className="text-sm text-gray-400">€60.00 from ProTrader_Jake (Premium)</p>
                          <p className="text-xs text-gray-500">2 hours ago</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 p-3 bg-gray-800/50 rounded-lg">
                        <div className="bg-blue-600 p-2 rounded-full">
                          <Users className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">New Referral</h4>
                          <p className="text-sm text-gray-400">QuickBets_Alex started trial</p>
                          <p className="text-xs text-gray-500">1 day ago</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 p-3 bg-gray-800/50 rounded-lg">
                        <div className="bg-purple-600 p-2 rounded-full">
                          <TrendingUp className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">Plan Upgrade</h4>
                          <p className="text-sm text-gray-400">BettingPro_Maria upgraded to Standard</p>
                          <p className="text-xs text-gray-500">3 days ago</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="links" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Your Referral Links</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Referral Code */}
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Your Referral Code</label>
                      <div className="flex items-center space-x-2">
                        <Input 
                          value={referralCode}
                          readOnly
                          className="bg-gray-800 border-gray-600 text-white font-mono"
                        />
                        <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </Button>
                      </div>
                    </div>

                    {/* General Link */}
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">General Referral Link</label>
                      <div className="flex items-center space-x-2">
                        <Input 
                          value={`https://arbiboard.com/signup?ref=${referralCode}`}
                          readOnly
                          className="bg-gray-800 border-gray-600 text-white text-sm"
                        />
                        <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </Button>
                      </div>
                    </div>

                    {/* Plan-Specific Links */}
                    {commissionTiers.map((tier, index) => (
                      <div key={index}>
                        <label className="block text-sm font-medium text-white mb-2">{tier.plan} Plan Link</label>
                        <div className="flex items-center space-x-2">
                          <Input 
                            value={`https://arbiboard.com/signup?plan=${tier.plan.toLowerCase()}&ref=${referralCode}`}
                            readOnly
                            className="bg-gray-800 border-gray-600 text-white text-sm"
                          />
                          <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                            <Copy className="h-4 w-4 mr-2" />
                            Copy
                          </Button>
                        </div>
                      </div>
                    ))}

                    {/* Social Media Buttons */}
                    <div className="pt-4 border-t border-gray-700">
                      <h3 className="text-lg font-semibold text-white mb-4">Share on Social Media</h3>
                      <div className="flex space-x-4">
                        <Button variant="outline" className="border-gray-600">
                          Share on Twitter
                        </Button>
                        <Button variant="outline" className="border-gray-600">
                          Share on LinkedIn
                        </Button>
                        <Button variant="outline" className="border-gray-600">
                          Share on Facebook
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="referrals" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Your Referrals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {referralData.map((referral) => (
                      <div key={referral.id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="bg-[#00d4aa] p-2 rounded-full">
                            <Users className="h-4 w-4 text-black" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{referral.name}</h3>
                            <p className="text-sm text-gray-400">{referral.email}</p>
                            <p className="text-xs text-gray-500">Joined {referral.joinDate}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <Badge className={`${
                              referral.plan === 'Premium' ? 'bg-yellow-600' :
                              referral.plan === 'Standard' ? 'bg-purple-600' : 'bg-blue-600'
                            } text-white`}>
                              {referral.plan}
                            </Badge>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-bold text-[#00d4aa]">€{referral.commission}</p>
                            <p className="text-xs text-gray-400">Commission</p>
                          </div>
                          <div className="text-center">
                            <Badge className={`${
                              referral.status === 'Active' ? 'bg-green-600' : 'bg-yellow-600'
                            } text-white`}>
                              {referral.status}
                            </Badge>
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