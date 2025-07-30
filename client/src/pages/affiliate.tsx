import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, DollarSign, Share, TrendingUp, Copy } from 'lucide-react'

export default function Affiliate() {
  const affiliateStats = {
    totalEarnings: 2450.75,
    pendingCommission: 650.25,
    referrals: 18,
    conversionRate: 12.5
  }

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
                    <Users className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Affiliate Program
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Earn commission by referring new users
                  </p>
                </div>
                <Badge className="bg-[#00d4aa] text-black px-3 py-1">
                  20% Commission
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Total Earnings</CardTitle>
                <DollarSign className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">
                  €{affiliateStats.totalEarnings.toLocaleString()}
                </div>
                <p className="text-sm text-[#00d4aa]">+€1,200 this month</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Pending Commission</CardTitle>
                <TrendingUp className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">
                  €{affiliateStats.pendingCommission.toLocaleString()}
                </div>
                <p className="text-sm text-gray-400">Next payout in 15 days</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Total Referrals</CardTitle>
                <Users className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{affiliateStats.referrals}</div>
                <p className="text-sm text-[#00d4aa]">+5 this month</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Conversion Rate</CardTitle>
                <Share className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{affiliateStats.conversionRate}%</div>
                <p className="text-sm text-[#00d4aa]">Above average</p>
              </CardContent>
            </Card>
          </div>

          {/* Referral Link */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Your Referral Link</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4">
                <div className="flex-1 p-3 bg-black/20 rounded-lg border border-gray-600">
                  <code className="text-sm text-gray-300">
                    https://arbiboard.com?ref=USER123ABC
                  </code>
                </div>
                <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Link
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Commission Structure */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Commission Structure</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#00d4aa] mb-2">20%</div>
                  <div className="text-white font-semibold">Basics Plan</div>
                  <div className="text-sm text-gray-400">€99/month subscriptions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#00d4aa] mb-2">15%</div>
                  <div className="text-white font-semibold">Standard Plan</div>
                  <div className="text-sm text-gray-400">€299/month subscriptions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#00d4aa] mb-2">10%</div>
                  <div className="text-white font-semibold">Premium Plan</div>
                  <div className="text-sm text-gray-400">€599/month subscriptions</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}