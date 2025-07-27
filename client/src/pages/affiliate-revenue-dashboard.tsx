
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatCurrency, formatDate } from '@/utils/format';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  MousePointer,
  Calendar,
  Download,
  ExternalLink,
  Target
} from 'lucide-react';

interface AffiliateStats {
  totalClicks: number;
  totalConversions: number;
  totalCommission: number;
  pendingCommission: number;
  paidCommission: number;
  conversionRate: number;
  topBookmakers: Array<{
    name: string;
    clicks: number;
    conversions: number;
    commission: number;
  }>;
  recentActivity: Array<{
    id: string;
    date: string;
    bookmaker: string;
    type: 'click' | 'conversion';
    amount?: number;
    status: 'pending' | 'confirmed' | 'paid';
  }>;
  dailyStats: Array<{
    date: string;
    clicks: number;
    conversions: number;
    commission: number;
  }>;
}

function StatsCards({ stats }: { stats: AffiliateStats }) {
  const cardData = [
    {
      title: 'Total Clicks',
      value: stats?.totalClicks || 0,
      icon: MousePointer,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Conversions',
      value: stats?.totalConversions || 0,
      icon: Target,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: 'Conversion Rate',
      value: `${(stats?.conversionRate || 0).toFixed(1)}%`,
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      title: 'Total Commission',
      value: formatCurrency(stats?.totalCommission || 0),
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cardData.map((card, index) => (
        <Card key={index} className="bg-white border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900 font-mono">
                  {card.value}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${card.bg}`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function CommissionBreakdown({ stats }: { stats: AffiliateStats }) {
  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader>
        <CardTitle className="flex items-center text-gray-900">
          <DollarSign className="w-5 h-5 mr-2 text-green-600" />
          Commission Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg border border-green-200">
          <span className="font-medium text-green-800">Paid Commission</span>
          <span className="font-bold text-green-900 text-lg">
            {formatCurrency(stats?.paidCommission || 0)}
          </span>
        </div>
        
        <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <span className="font-medium text-yellow-800">Pending Commission</span>
          <span className="font-bold text-yellow-900 text-lg">
            {formatCurrency(stats?.pendingCommission || 0)}
          </span>
        </div>

        <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
          <span className="font-medium text-blue-800">Total Earned</span>
          <span className="font-bold text-blue-900 text-lg">
            {formatCurrency(stats?.totalCommission || 0)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function TopBookmakers({ stats }: { stats: AffiliateStats }) {
  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader>
        <CardTitle className="flex items-center text-gray-900">
          <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
          Top Performing Bookmakers
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bookmaker</TableHead>
              <TableHead>Clicks</TableHead>
              <TableHead>Conversions</TableHead>
              <TableHead>Commission</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stats?.topBookmakers?.map((bookmaker, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{bookmaker.name}</TableCell>
                <TableCell className="font-mono">{bookmaker.clicks}</TableCell>
                <TableCell className="font-mono">{bookmaker.conversions}</TableCell>
                <TableCell className="font-mono text-green-600">
                  {formatCurrency(bookmaker.commission)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function RecentActivity({ stats }: { stats: AffiliateStats }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    return type === 'conversion' ? 'text-green-600' : 'text-blue-600';
  };

  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader>
        <CardTitle className="flex items-center text-gray-900">
          <Calendar className="w-5 h-5 mr-2 text-blue-600" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Bookmaker</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stats?.recentActivity?.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell className="text-gray-600">
                  {formatDate(new Date(activity.date), 'MMM dd, HH:mm')}
                </TableCell>
                <TableCell className="font-medium">{activity.bookmaker}</TableCell>
                <TableCell>
                  <span className={`font-medium ${getTypeColor(activity.type)}`}>
                    {activity.type === 'conversion' ? 'Conversione' : 'Click'}
                  </span>
                </TableCell>
                <TableCell className="font-mono">
                  {activity.amount ? formatCurrency(activity.amount) : '-'}
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(activity.status)}>
                    {activity.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export default function AffiliateRevenueDashboard() {
  const [timeRange, setTimeRange] = useState('30d');

  const { data: stats, isLoading } = useQuery({
    queryKey: ['/api/affiliate/stats/platform', timeRange],
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="grid grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Affiliate Revenue Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Track your earnings from bonus page affiliate links
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">7 giorni</SelectItem>
                <SelectItem value="30d">30 giorni</SelectItem>
                <SelectItem value="90d">90 giorni</SelectItem>
                <SelectItem value="1y">1 anno</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            
            <Button asChild>
              <a href="/bonuses" target="_blank">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Bonus Page
              </a>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={stats} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Commission Breakdown */}
          <div className="lg:col-span-1">
            <CommissionBreakdown stats={stats} />
          </div>

          {/* Top Bookmakers */}
          <div className="lg:col-span-2">
            <TopBookmakers stats={stats} />
          </div>
        </div>

        {/* Recent Activity */}
        <RecentActivity stats={stats} />

        {/* Summary */}
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Revenue Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-green-600">
                  {formatCurrency(stats?.totalCommission || 0)}
                </div>
                <div className="text-gray-600">Total Generated</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">
                  {stats?.totalConversions || 0}
                </div>
                <div className="text-gray-600">Users Converted</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">
                  {(stats?.conversionRate || 0).toFixed(1)}%
                </div>
                <div className="text-gray-600">Conversion Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
      </div>
    </div>
  );
}
