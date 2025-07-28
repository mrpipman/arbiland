import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Copy,
  Share2,
  Gift,
  Star,
  Target,
  BarChart3,
  Calendar
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface AffiliateStats {
  totalEarnings: number;
  monthlyEarnings: number;
  referrals: number;
  activeReferrals: number;
  conversionRate: number;
  clicks: number;
  commissionRate: number;
  pendingCommissions: number;
}

interface Referral {
  id: string;
  email: string;
  joinDate: string;
  plan: string;
  status: 'active' | 'inactive' | 'trial';
  totalSpent: number;
  commission: number;
  lastActivity: string;
}

export default function Affiliate() {
  const [activeTab, setActiveTab] = useState('overview');
  const [referralCode] = useState('ARB-EXPERT-2025');
  const [referralLink] = useState(`https://arbiboard.com/?ref=${referralCode}`);

  // Fetch affiliate data
  const { data: affiliateData, isLoading } = useQuery({
    queryKey: ['/api/affiliate/stats'],
    refetchInterval: 30000, // 30 second refresh
  });

  // Enhanced mock affiliate data
  const mockStats: AffiliateStats = {
    totalEarnings: 12750,
    monthlyEarnings: 3200,
    referrals: 45,
    activeReferrals: 32,
    conversionRate: 71.1,
    clicks: 847,
    commissionRate: 15,
    pendingCommissions: 1250
  };

  const mockReferrals: Referral[] = [
    {
      id: '1',
      email: 'trader1@*****.com',
      joinDate: '2024-07-15',
      plan: 'Premium',
      status: 'active',
      totalSpent: 1797,
      commission: 179.70,
      lastActivity: '2 hours ago'
    },
    {
      id: '2',
      email: 'bettor2@*****.com',
      joinDate: '2024-07-20',
      plan: 'Standard',
      status: 'active',
      totalSpent: 897,
      commission: 134.55,
      lastActivity: '1 day ago'
    },
    {
      id: '3',
      email: 'user3@*****.com',
      joinDate: '2024-07-25',
      plan: 'Basics',
      status: 'trial',
      totalSpent: 0,
      commission: 0,
      lastActivity: '3 hours ago'
    },
    {
      id: '4',
      email: 'arbiter4@*****.com',
      joinDate: '2024-06-30',
      plan: 'Premium',
      status: 'active',
      totalSpent: 2394,
      commission: 239.40,
      lastActivity: '5 minutes ago'
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Toast notification would go here
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 border-green-400';
      case 'trial': return 'text-yellow-400 border-yellow-400';
      case 'inactive': return 'text-red-400 border-red-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'Premium': return 'text-purple-400 border-purple-400';
      case 'Standard': return 'text-blue-400 border-blue-400';
      case 'Basics': return 'text-green-400 border-green-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Users className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Affiliate Program</CardTitle>
                  <p className="text-gray-300">Earn commissions • Track referrals • Performance analytics</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-yellow-400 text-yellow-400">
                  <Star className="w-3 h-3 mr-1" />
                  GOLD TIER
                </Badge>
                <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                  {mockStats.commissionRate}% COMMISSION
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Affiliate Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Earnings</p>
                  <p className="text-2xl font-bold text-green-400">{formatCurrency(mockStats.totalEarnings)}</p>
                  <p className="text-green-400 text-sm">All time revenue</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">This Month</p>
                  <p className="text-2xl font-bold text-blue-400">{formatCurrency(mockStats.monthlyEarnings)}</p>
                  <p className="text-blue-400 text-sm">+25% vs last month</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Referrals</p>
                  <p className="text-2xl font-bold text-yellow-400">{mockStats.activeReferrals}/{mockStats.referrals}</p>
                  <p className="text-yellow-400 text-sm">Active/Total</p>
                </div>
                <Users className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Conversion Rate</p>
                  <p className="text-2xl font-bold text-purple-400">{formatPercentage(mockStats.conversionRate / 100)}</p>
                  <p className="text-purple-400 text-sm">{mockStats.clicks} total clicks</p>
                </div>
                <Target className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="referrals" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Referrals
            </TabsTrigger>
            <TabsTrigger value="marketing" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Marketing Tools
            </TabsTrigger>
            <TabsTrigger value="payouts" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Payouts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Referral Link Card */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Your Referral Link</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Input
                    value={referralLink}
                    readOnly
                    className="bg-white/5 border-white/10 text-white flex-1"
                  />
                  <Button
                    onClick={() => copyToClipboard(referralLink)}
                    className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 text-center">
                    <div className="text-[#00d4aa] text-2xl font-bold">{mockStats.commissionRate}%</div>
                    <div className="text-gray-300 text-sm">Commission Rate</div>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 text-center">
                    <div className="text-blue-400 text-2xl font-bold">€50</div>
                    <div className="text-gray-300 text-sm">Min Payout</div>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 text-center">
                    <div className="text-yellow-400 text-2xl font-bold">30 days</div>
                    <div className="text-gray-300 text-sm">Cookie Duration</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Overview */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Performance Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Earnings Breakdown</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Subscription Commissions:</span>
                        <span className="text-green-400 font-medium">{formatCurrency(8750)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Upgrade Bonuses:</span>
                        <span className="text-blue-400 font-medium">{formatCurrency(2500)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Renewal Commissions:</span>
                        <span className="text-yellow-400 font-medium">{formatCurrency(1500)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Traffic Sources</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Direct Links:</span>
                        <span className="text-white">45%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Social Media:</span>
                        <span className="text-white">30%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Content Marketing:</span>
                        <span className="text-white">25%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="referrals" className="space-y-6">
            <div className="space-y-4">
              {mockReferrals.map((referral) => (
                <Card key={referral.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#00d4aa]/20 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-[#00d4aa]" />
                        </div>
                        <div>
                          <h3 className="text-white font-medium">{referral.email}</h3>
                          <p className="text-gray-400 text-sm">Joined {referral.joinDate}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className={getPlanColor(referral.plan)}>
                          {referral.plan}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(referral.status)}>
                          {referral.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10 text-center">
                        <div className="text-blue-400 font-bold">{formatCurrency(referral.totalSpent)}</div>
                        <div className="text-gray-400 text-xs">Total Spent</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10 text-center">
                        <div className="text-green-400 font-bold">{formatCurrency(referral.commission)}</div>
                        <div className="text-gray-400 text-xs">Your Commission</div>
                      </div>
                      
                      <div className="bg-white/5 rounded-lg p-3 border border-white/10 text-center">
                        <div className="text-gray-300 font-bold">{referral.lastActivity}</div>
                        <div className="text-gray-400 text-xs">Last Activity</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="marketing" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Marketing Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Banners & Creatives</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        Download Banner Pack
                      </Button>
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        Email Templates
                      </Button>
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        Social Media Kit
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Tracking Links</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        Generate Custom Link
                      </Button>
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        Campaign Tracking
                      </Button>
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        QR Code Generator
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payouts" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Payout Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Current Balance</h4>
                    <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="text-3xl font-bold text-green-400 mb-2">
                        {formatCurrency(mockStats.pendingCommissions)}
                      </div>
                      <div className="text-gray-400 text-sm">Available for withdrawal</div>
                      <Button className="w-full mt-4 bg-[#00d4aa] hover:bg-[#00c199] text-white">
                        Request Payout
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-white font-medium">Payout Settings</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Payment Method:</span>
                        <span className="text-white">Bank Transfer</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Minimum Payout:</span>
                        <span className="text-white">€50</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Processing Time:</span>
                        <span className="text-white">3-5 business days</span>
                      </div>
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                        Update Payment Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}