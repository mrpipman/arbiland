import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  Target, 
  MousePointer, 
  UserPlus,
  CreditCard,
  Calendar,
  Download,
  Filter,
  Eye,
  Percent,
  Award
} from 'lucide-react';
import { motion } from 'framer-motion';
import { formatCurrency, formatPercentage, formatDate } from '@/utils/format';

interface AffiliateMetrics {
  totalRevenue: number;
  monthlyRevenue: number;
  totalCommissions: number;
  pendingCommissions: number;
  totalAffiliates: number;
  activeAffiliates: number;
  totalClicks: number;
  totalConversions: number;
  conversionRate: number;
  averageCommissionPerUser: number;
  topPerformers: Array<{
    id: string;
    name: string;
    email: string;
    totalCommission: number;
    referrals: number;
    conversionRate: number;
  }>;
  revenueByMonth: Array<{
    month: string;
    revenue: number;
    commissions: number;
    conversions: number;
  }>;
  commissionsByType: Array<{
    type: string;
    amount: number;
    count: number;
  }>;
}

export default function AffiliateRevenueDashboard() {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedAffiliate, setSelectedAffiliate] = useState<string>('all');

  const { data: metrics, isLoading } = useQuery({
    queryKey: ['/api/admin/affiliate-metrics', timeRange, selectedAffiliate],
    queryFn: async () => {
      const response = await fetch(`/api/admin/affiliate-metrics?range=${timeRange}&affiliate=${selectedAffiliate}`);
      if (!response.ok) throw new Error('Failed to fetch affiliate metrics');
      return response.json() as AffiliateMetrics;
    }
  });

  const { data: affiliateList } = useQuery({
    queryKey: ['/api/admin/affiliates'],
    queryFn: async () => {
      const response = await fetch('/api/admin/affiliates');
      if (!response.ok) throw new Error('Failed to fetch affiliates');
      return response.json();
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="text-white">Loading affiliate revenue dashboard...</div>
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Revenue Generated',
      value: formatCurrency(metrics?.totalRevenue || 0),
      icon: DollarSign,
      change: '+12.5%',
      color: 'green'
    },
    {
      title: 'Monthly Revenue',
      value: formatCurrency(metrics?.monthlyRevenue || 0),
      icon: TrendingUp,
      change: '+8.2%',
      color: 'blue'
    },
    {
      title: 'Total Commissions Paid',
      value: formatCurrency(metrics?.totalCommissions || 0),
      icon: CreditCard,
      change: '+15.1%',
      color: 'purple'
    },
    {
      title: 'Pending Commissions',
      value: formatCurrency(metrics?.pendingCommissions || 0),
      icon: Target,
      change: 'Processing',
      color: 'orange'
    },
    {
      title: 'Active Affiliates',
      value: `${metrics?.activeAffiliates || 0}/${metrics?.totalAffiliates || 0}`,
      icon: Users,
      change: '+5 this month',
      color: 'cyan'
    },
    {
      title: 'Conversion Rate',
      value: formatPercentage(metrics?.conversionRate || 0),
      icon: Percent,
      change: '+2.1%',
      color: 'green'
    }
  ];

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#0088fe', '#00c49f'];

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Affiliate Revenue Dashboard</h1>
                <p className="text-gray-300 text-sm mt-1">
                  Comprehensive affiliate marketing performance and revenue analytics
                </p>
              </div>
              <div className="flex gap-4">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="1y">Last year</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-300">{stat.title}</p>
                      <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        <span className={`text-sm font-medium ${
                          stat.color === 'green' ? 'text-green-400' :
                          stat.color === 'blue' ? 'text-blue-400' :
                          stat.color === 'purple' ? 'text-purple-400' :
                          stat.color === 'orange' ? 'text-orange-400' :
                          stat.color === 'cyan' ? 'text-cyan-400' : 'text-gray-400'
                        }`}>
                          {stat.change}
                        </span>
                      </div>
                    </div>
                    <stat.icon className={`w-8 h-8 ${
                      stat.color === 'green' ? 'text-green-400' :
                      stat.color === 'blue' ? 'text-blue-400' :
                      stat.color === 'purple' ? 'text-purple-400' :
                      stat.color === 'orange' ? 'text-orange-400' :
                      stat.color === 'cyan' ? 'text-cyan-400' : 'text-gray-400'
                    }`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts and Analytics */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/10 border-white/20">
            <TabsTrigger value="overview" className="data-[state=active]:bg-white/20">Overview</TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-white/20">Performance</TabsTrigger>
            <TabsTrigger value="commissions" className="data-[state=active]:bg-white/20">Commissions</TabsTrigger>
            <TabsTrigger value="affiliates" className="data-[state=active]:bg-white/20">Top Affiliates</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Trend */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Revenue & Commission Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={metrics?.revenueByMonth || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="month" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#F9FAFB'
                        }} 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        stackId="1"
                        stroke="#3B82F6" 
                        fill="#3B82F6" 
                        fillOpacity={0.6}
                        name="Revenue"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="commissions" 
                        stackId="1"
                        stroke="#10B981" 
                        fill="#10B981" 
                        fillOpacity={0.6}
                        name="Commissions"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Commission Distribution */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Commission by Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={metrics?.commissionsByType || []}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="amount"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {metrics?.commissionsByType?.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#F9FAFB'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="affiliates" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Top Performing Affiliates</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10 hover:bg-white/5">
                      <TableHead className="text-gray-300">Affiliate</TableHead>
                      <TableHead className="text-gray-300">Total Commission</TableHead>
                      <TableHead className="text-gray-300">Referrals</TableHead>
                      <TableHead className="text-gray-300">Conversion Rate</TableHead>
                      <TableHead className="text-gray-300">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {metrics?.topPerformers?.map((affiliate) => (
                      <TableRow key={affiliate.id} className="border-white/10 hover:bg-white/5">
                        <TableCell>
                          <div>
                            <p className="text-white font-medium">{affiliate.name}</p>
                            <p className="text-gray-400 text-sm">{affiliate.email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-white font-mono">
                          {formatCurrency(affiliate.totalCommission)}
                        </TableCell>
                        <TableCell className="text-white">{affiliate.referrals}</TableCell>
                        <TableCell className="text-white">
                          {formatPercentage(affiliate.conversionRate)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="border-green-500 text-green-400">
                            Active
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}