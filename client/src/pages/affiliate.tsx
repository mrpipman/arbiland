import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { isUnauthorizedError } from '@/lib/authUtils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatCurrency, formatPercentage, formatDate } from '@/utils/format';
import { useTranslation } from 'react-i18next';
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Share2,
  Copy,
  ExternalLink,
  Download,
  BarChart3,
  Calendar,
  Filter
} from 'lucide-react';

interface ReferralData {
  id: string;
  referralCode: string;
  clicks: number;
  conversions: number;
  totalEarnings: number;
  status: 'active' | 'paused' | 'completed';
  createdAt: string;
  referredUsers?: Array<{
    id: string;
    email: string;
    joinedAt: string;
    plan: string;
    earnings: number;
  }>;
}

function ReferralStats({ data }: { data: any }) {
  const { t } = useTranslation();

  const stats = [
    {
      title: 'Total Invites',
      value: data?.totalInvites || 0,
      icon: Users,
      color: 'primary'
    },
    {
      title: 'Conversion Rate',
      value: formatPercentage(data?.conversionRate || 0),
      icon: TrendingUp,
      color: 'success'
    },
    {
      title: 'Total Earnings',
      value: formatCurrency(data?.totalEarnings || 0),
      icon: DollarSign,
      color: 'warning'
    },
    {
      title: 'Pending Payout',
      value: formatCurrency(data?.pendingPayout || 0),
      icon: BarChart3,
      color: 'info'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">{stat.title}</p>
                <p className="text-2xl font-bold text-white font-mono">
                  {stat.value}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-oddsjam ${
                stat.color === 'primary' ? 'bg-oddsjam-accent/10' :
                stat.color === 'success' ? 'bg-oddsjam-success/10' :
                stat.color === 'warning' ? 'bg-oddsjam-warning/10' :
                'bg-oddsjam-accent/10'
              }`}>
                <stat.icon className={`w-6 h-6 ${
                  stat.color === 'primary' ? 'text-[#00d4aa]' :
                  stat.color === 'success' ? 'text-green-400' :
                  stat.color === 'warning' ? 'text-yellow-400' :
                  'text-[#00d4aa]'
                }`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ReferralLink({ code }: { code: string }) {
  const { toast } = useToast();
  const baseUrl = window.location.origin;
  const referralUrl = `${baseUrl}/?ref=${code}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(referralUrl);
      toast({
        title: "Copied!",
        description: "Referral link copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy link to clipboard",
        variant: "destructive",
      });
    }
  };

  const shareLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join ArbiBoard',
          text: 'Join me on ArbiBoard for professional sports betting arbitrage',
          url: referralUrl,
        });
      } catch (error) {
        // User cancelled sharing or sharing failed
      }
    } else {
      copyToClipboard();
    }
  };

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center text-white text-xl">
          <Share2 className="w-5 h-5 mr-2 text-[#00d4aa]" />
          Your Referral Link
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-2">
          <Input
            value={referralUrl}
            readOnly
            className="font-mono text-sm"
          />
          <Button variant="outline" size="sm" onClick={copyToClipboard}>
            <Copy className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={shareLink}>
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        <div className="bg-white/10 p-4 rounded-lg">
          <h4 className="font-medium text-white mb-2">Referral Code</h4>
          <div className="flex items-center space-x-2">
            <code className="bg-white/20 text-white px-2 py-1 rounded border border-white/20 text-lg font-mono">
              {code}
            </code>
            <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(code)}>
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="text-sm text-gray-300">
          <h4 className="font-medium mb-2 text-white">How it works:</h4>
          <ul className="space-y-1">
            <li>• Share your referral link with friends</li>
            <li>• Earn 20%/15%/10% commission by plan tier</li>
            <li>• Minimum payout threshold: €50</li>
            <li>• Payments processed monthly via bank transfer or crypto</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

function ReferralTable({ data }: { data: ReferralData[] }) {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState('createdAt');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredData = data.filter(item => 
    filterStatus === 'all' || item.status === filterStatus
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success-100 text-success-800';
      case 'paused': return 'bg-warning-100 text-warning-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getConversionRate = (clicks: number, conversions: number) => {
    if (clicks === 0) return 0;
    return (conversions / clicks) * 100;
  };

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white text-xl">Referral Performance</CardTitle>
          <div className="flex items-center space-x-2">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Referral Code</TableHead>
              <TableHead>Clicks</TableHead>
              <TableHead>Conversions</TableHead>
              <TableHead>Conversion Rate</TableHead>
              <TableHead>Earnings</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((referral) => (
              <TableRow key={referral.id}>
                <TableCell>
                  <code className="bg-surface-100 px-2 py-1 rounded text-sm">
                    {referral.referralCode}
                  </code>
                </TableCell>
                <TableCell className="font-mono">{referral.clicks}</TableCell>
                <TableCell className="font-mono">{referral.conversions}</TableCell>
                <TableCell className="font-mono">
                  {formatPercentage(getConversionRate(referral.clicks, referral.conversions))}
                </TableCell>
                <TableCell className="font-mono text-success-600">
                  {formatCurrency(referral.totalEarnings)}
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(referral.status)}>
                    {referral.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-gray-500">
                  {formatDate(new Date(referral.createdAt), 'MMM dd, yyyy')}
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredData.length === 0 && (
          <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
            <Users className="w-16 h-16 text-[#00d4aa] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3">No referrals found</h3>
            <p className="text-gray-300 text-lg mb-4">
              Start sharing your referral link to earn commissions
            </p>
            <div className="text-sm text-gray-400">
              Share your link and earn up to 20% commission on every referral
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PayoutHistory() {
  const { t } = useTranslation();

  const mockPayouts = [
    {
      id: '1',
      amount: 245.50,
      method: 'ETH',
      address: '0x742d...8f21',
      status: 'completed',
      processedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      amount: 180.25,
      method: 'Bank Transfer',
      address: '****1234',
      status: 'pending',
      processedAt: '2024-01-10T14:20:00Z'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success-100 text-success-800';
      case 'pending': return 'bg-warning-100 text-warning-800';
      case 'failed': return 'bg-error-100 text-error-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center text-white text-xl">
          <Calendar className="w-5 h-5 mr-2 text-[#00d4aa]" />
          Payout History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Amount</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Destination</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockPayouts.map((payout) => (
              <TableRow key={payout.id}>
                <TableCell className="font-mono text-success-600">
                  {formatCurrency(payout.amount)}
                </TableCell>
                <TableCell>{payout.method}</TableCell>
                <TableCell className="font-mono text-gray-500">
                  {payout.address}
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(payout.status)}>
                    {payout.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-gray-500">
                  {formatDate(new Date(payout.processedAt), 'MMM dd, yyyy')}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {mockPayouts.length === 0 && (
          <div className="text-center py-8">
            <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No payouts yet</h3>
            <p className="text-gray-500">
              Payouts are processed monthly when you reach the minimum threshold
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function AffiliateDashboard() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();

  const { data: referrals, isLoading, error } = useQuery({
    queryKey: ['/api/referrals'],
    retry: false,
  });

  const { data: stats } = useQuery({
    queryKey: ['/api/referrals/stats'],
    retry: false,
  });

  if (error && isUnauthorizedError(error as Error)) {
    toast({
      title: "Unauthorized",
      description: "You are logged out. Logging in again...",
      variant: "destructive",
    });
    setTimeout(() => {
      window.location.href = "/api/login";
    }, 500);
  }

  if (isLoading) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  const userReferralCode = user?.id?.slice(-8).toUpperCase() || 'USER1234';

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <TrendingUp className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Affiliate Dashboard</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Earn commission by referring new users to ArbiBoard. Get 20% for Basics, 15% for Standard, 10% for Premium plans.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">

      {/* Stats Overview */}
      <ReferralStats data={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Referral Link */}
        <div className="lg:col-span-1">
          <ReferralLink code={userReferralCode} />
        </div>

        {/* Payout History */}
        <div className="lg:col-span-2">
          <PayoutHistory />
        </div>
      </div>

      {/* Referral Performance Table */}
      <ReferralTable data={referrals || []} />

      {/* Commission Structure */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white text-2xl">Commission Structure</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <div className="text-3xl font-bold text-blue-400 mb-2">20%</div>
              <div className="text-lg font-medium text-white mb-1">Basics Plan</div>
              <div className="text-sm text-gray-300">€19.8 per €99 subscription</div>
              <div className="text-xs text-gray-400 mt-2">Higher % for entry-level users</div>
            </div>
            <div className="text-center p-6 bg-green-500/10 border border-green-500/20 rounded-xl">
              <div className="text-3xl font-bold text-green-400 mb-2">15%</div>
              <div className="text-lg font-medium text-white mb-1">Standard Plan</div>
              <div className="text-sm text-gray-300">€44.85 per €299 subscription</div>
              <div className="text-xs text-gray-400 mt-2">Balanced % for professional users</div>
            </div>
            <div className="text-center p-6 bg-purple-500/10 border border-purple-500/20 rounded-xl">
              <div className="text-3xl font-bold text-purple-400 mb-2">10%</div>
              <div className="text-lg font-medium text-white mb-1">Premium Plan</div>
              <div className="text-sm text-gray-300">€59.9 per €599 subscription</div>
              <div className="text-xs text-gray-400 mt-2">Lower % but highest value per referral</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center p-6 bg-[#00d4aa]/10 border border-[#00d4aa]/20 rounded-xl">
              <div className="text-3xl font-bold text-[#00d4aa] mb-2">€50</div>
              <div className="text-lg font-medium text-white mb-1">Minimum Payout</div>
              <div className="text-sm text-gray-300">Monthly payment threshold</div>
            </div>
            <div className="text-center p-6 bg-orange-500/10 border border-orange-500/20 rounded-xl">
              <div className="text-3xl font-bold text-orange-400 mb-2">∞</div>
              <div className="text-lg font-medium text-white mb-1">Lifetime Earnings</div>
              <div className="text-sm text-gray-300">No earning limits</div>
            </div>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <h4 className="text-lg font-semibold text-white mb-3">Commission Structure Details</h4>
            <p className="text-gray-300 mb-4">
              Your commission percentage varies by plan tier to incentivize quality referrals:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                <div className="font-medium text-blue-400 mb-1">Basics Plan (€99/month)</div>
                <div className="text-white font-mono">20% commission = €19.8/month</div>
                <div className="text-xs text-gray-400 mt-2">Higher % for entry-level users</div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                <div className="font-medium text-green-400 mb-1">Standard Plan (€299/month)</div>
                <div className="text-white font-mono">15% commission = €44.85/month</div>
                <div className="text-xs text-gray-400 mt-2">Balanced % for professional users</div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                <div className="font-medium text-purple-400 mb-1">Premium Plan (€599/month)</div>
                <div className="text-white font-mono">10% commission = €59.9/month</div>
                <div className="text-xs text-gray-400 mt-2">Lower % but highest value per referral</div>
              </div>
            </div>
            <div className="text-xs text-gray-400 mt-4 p-3 bg-white/5 rounded border border-white/10">
              * Commissions paid monthly for active subscriptions. Annual plans calculated proportionally.
            </div>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
