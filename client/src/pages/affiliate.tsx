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
        <Card key={index}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className={`text-2xl font-bold text-${stat.color}-600 font-mono`}>
                  {stat.value}
                </p>
              </div>
              <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                <stat.icon className={`text-${stat.color}-600 w-6 h-6`} />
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Share2 className="w-5 h-5 mr-2" />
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

        <div className="bg-surface-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Referral Code</h4>
          <div className="flex items-center space-x-2">
            <code className="bg-white px-2 py-1 rounded border text-lg font-mono">
              {code}
            </code>
            <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(code)}>
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="text-sm text-gray-600">
          <h4 className="font-medium mb-2">How it works:</h4>
          <ul className="space-y-1">
            <li>• Share your referral link with friends</li>
            <li>• Earn 20% commission on their subscription fees</li>
            <li>• Minimum payout threshold: $50</li>
            <li>• Payments processed monthly via crypto or bank transfer</li>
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
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Referral Performance</CardTitle>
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
          <div className="text-center py-8">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No referrals found</h3>
            <p className="text-gray-500">
              Start sharing your referral link to earn commissions
            </p>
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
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
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Affiliate Dashboard</h1>
        <p className="text-gray-600">
          Earn commission by referring new users to ArbiBoard. Get paid 20% of subscription fees.
        </p>
      </div>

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
      <Card>
        <CardHeader>
          <CardTitle>Commission Structure</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-primary-600 mb-2">20%</div>
              <div className="text-sm text-gray-600">Commission Rate</div>
              <div className="text-xs text-gray-500 mt-1">On all subscription fees</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-success-600 mb-2">$50</div>
              <div className="text-sm text-gray-600">Minimum Payout</div>
              <div className="text-xs text-gray-500 mt-1">Monthly payment threshold</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-warning-600 mb-2">∞</div>
              <div className="text-sm text-gray-600">Lifetime Earnings</div>
              <div className="text-xs text-gray-500 mt-1">No earning limits</div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-primary-50 rounded-lg">
            <h4 className="font-medium text-primary-900 mb-2">ERC-20 Token Bonuses</h4>
            <p className="text-sm text-primary-800">
              Earn additional ARB tokens for reaching monthly milestones:
            </p>
            <ul className="text-sm text-primary-700 mt-2 space-y-1">
              <li>• 5+ referrals: 100 ARB tokens</li>
              <li>• 10+ referrals: 250 ARB tokens</li>
              <li>• 25+ referrals: 500 ARB tokens</li>
              <li>• 50+ referrals: 1,000 ARB tokens</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
