import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { 
  Shield, 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp,
  Activity,
  Settings,
  Users,
  DollarSign,
  Clock,
  Target,
  Zap,
  BarChart3
} from 'lucide-react';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface RiskMetrics {
  dailyLossLimit: number;
  currentDailyLoss: number;
  weeklyLossLimit: number;
  currentWeeklyLoss: number;
  monthlyLossLimit: number;
  currentMonthlyLoss: number;
  consecutiveLosses: number;
  maxConsecutiveLosses: number;
  riskScore: number;
  bankrollHealth: number;
}

interface RiskAlert {
  id: string;
  type: 'limit_breach' | 'pattern_alert' | 'exposure_warning' | 'bankroll_risk';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  triggeredAt: string;
  resolved: boolean;
  metadata?: {
    amount?: number;
    percentage?: number;
    bookmaker?: string;
  };
}

interface UserRiskProfile {
  id: string;
  username: string;
  riskLevel: 'conservative' | 'moderate' | 'aggressive';
  totalStaked: number;
  totalWinnings: number;
  netProfit: number;
  winRate: number;
  avgStakeSize: number;
  largestLoss: number;
  riskScore: number;
  flagged: boolean;
  lastActivity: string;
}

export default function RiskManagementPage() {
  const { toast } = useToast();
  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  const { data: riskMetrics } = useQuery({
    queryKey: ['/api/admin/risk-metrics'],
    queryFn: () => ({
      dailyLossLimit: 1000,
      currentDailyLoss: 234,
      weeklyLossLimit: 5000,
      currentWeeklyLoss: 1456,
      monthlyLossLimit: 15000,
      currentMonthlyLoss: 3240,
      consecutiveLosses: 2,
      maxConsecutiveLosses: 5,
      riskScore: 67,
      bankrollHealth: 85
    } as RiskMetrics)
  });

  const { data: riskAlerts } = useQuery({
    queryKey: ['/api/admin/risk-alerts'],
    queryFn: () => ([
      {
        id: '1',
        type: 'limit_breach',
        severity: 'high',
        title: 'Daily Loss Limit Approaching',
        message: 'User john_trader has reached 89% of their daily loss limit',
        triggeredAt: '2025-01-26T07:45:00Z',
        resolved: false,
        metadata: {
          amount: 890,
          percentage: 89
        }
      },
      {
        id: '2',
        type: 'pattern_alert',
        severity: 'medium',
        title: 'Unusual Betting Pattern',
        message: 'Detected abnormal stake increase of 400% on Pinnacle',
        triggeredAt: '2025-01-26T06:30:00Z',
        resolved: false,
        metadata: {
          percentage: 400,
          bookmaker: 'Pinnacle'
        }
      },
      {
        id: '3',
        type: 'exposure_warning',
        severity: 'critical',
        title: 'High Single Event Exposure',
        message: 'User has 35% of bankroll on single Manchester United match',
        triggeredAt: '2025-01-26T05:20:00Z',
        resolved: true,
        metadata: {
          percentage: 35
        }
      }
    ] as RiskAlert[])
  });

  const { data: highRiskUsers } = useQuery({
    queryKey: ['/api/admin/high-risk-users'],
    queryFn: () => ([
      {
        id: '1',
        username: 'john_trader',
        riskLevel: 'aggressive',
        totalStaked: 45600,
        totalWinnings: 42300,
        netProfit: -3300,
        winRate: 62.4,
        avgStakeSize: 340,
        largestLoss: 1200,
        riskScore: 89,
        flagged: true,
        lastActivity: '2025-01-26T07:45:00Z'
      },
      {
        id: '2', 
        username: 'maria_arb',
        riskLevel: 'moderate',
        totalStaked: 23400,
        totalWinnings: 25100,
        netProfit: 1700,
        winRate: 58.2,
        avgStakeSize: 180,
        largestLoss: 450,
        riskScore: 72,
        flagged: false,
        lastActivity: '2025-01-26T06:20:00Z'
      },
      {
        id: '3',
        username: 'alex_pro',
        riskLevel: 'conservative',
        totalStaked: 12300,
        totalWinnings: 13890,
        netProfit: 1590,
        winRate: 76.1,
        avgStakeSize: 95,
        largestLoss: 190,
        riskScore: 34,
        flagged: false,
        lastActivity: '2025-01-26T08:10:00Z'
      }
    ] as UserRiskProfile[])
  });

  const { data: systemLimits } = useQuery({
    queryKey: ['/api/admin/system-limits'],
    queryFn: () => ({
      globalDailyLimit: 50000,
      currentGlobalDaily: 23400,
      maxSingleBet: 5000,
      defaultDailyLimit: 1000,
      defaultWeeklyLimit: 5000,
      defaultMonthlyLimit: 15000,
      autoSuspendEnabled: true,
      riskScoreThreshold: 85
    })
  });

  const resolveAlertMutation = useMutation({
    mutationFn: (alertId: string) => 
      apiRequest(`/api/admin/risk-alerts/${alertId}/resolve`, 'POST'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/risk-alerts'] });
      toast({ title: 'Alert resolved successfully' });
    }
  });

  const updateUserLimitsMutation = useMutation({
    mutationFn: (data: { userId: string; limits: any }) =>
      apiRequest(`/api/admin/users/${data.userId}/limits`, 'PUT', data.limits),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/high-risk-users'] });
      toast({ title: 'User limits updated successfully' });
    }
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'aggressive': return 'bg-red-100 text-red-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'conservative': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <Shield className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Risk Management Dashboard</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Monitor platform risk, user behavior, and automated protection systems with advanced analytics.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">

      {/* Risk Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Risk Score</p>
                  <p className="text-2xl font-bold text-orange-400">
                    {riskMetrics?.riskScore}/100
                  </p>
                </div>
                <Shield className="w-8 h-8 text-orange-400" />
              </div>
              <div className="mt-4">
                <Progress value={riskMetrics?.riskScore} className="h-2" />
              </div>
            </CardContent>
          </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Daily Loss</p>
                <p className="text-2xl font-bold text-red-600">
                  €{riskMetrics?.currentDailyLoss}
                </p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-500" />
            </div>
            <div className="mt-2">
              <span className="text-xs text-gray-500">
                of €{riskMetrics?.dailyLossLimit} limit ({Math.round((riskMetrics?.currentDailyLoss || 0) / (riskMetrics?.dailyLossLimit || 1) * 100)}%)
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Alerts</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {riskAlerts?.filter(a => !a.resolved).length || 0}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Bankroll Health</p>
                <p className="text-2xl font-bold text-green-600">
                  {riskMetrics?.bankrollHealth}%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="alerts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="alerts">Risk Alerts</TabsTrigger>
          <TabsTrigger value="users">High Risk Users</TabsTrigger>
          <TabsTrigger value="limits">System Limits</TabsTrigger>
          <TabsTrigger value="analytics">Risk Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Risk Alerts</CardTitle>
              <CardDescription>
                Real-time risk monitoring and automated alerts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Alert</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Triggered</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskAlerts?.map((alert) => (
                    <TableRow key={alert.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{alert.title}</p>
                          <p className="text-sm text-gray-600">{alert.message}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {alert.type.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {alert.metadata && (
                          <div className="text-sm">
                            {alert.metadata.amount && `€${alert.metadata.amount}`}
                            {alert.metadata.percentage && `${alert.metadata.percentage}%`}
                            {alert.metadata.bookmaker && ` on ${alert.metadata.bookmaker}`}
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(alert.triggeredAt).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant={alert.resolved ? "secondary" : "destructive"}>
                          {alert.resolved ? "Resolved" : "Active"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {!alert.resolved && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => resolveAlertMutation.mutate(alert.id)}
                          >
                            Resolve
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>High Risk User Monitoring</CardTitle>
              <CardDescription>
                Users flagged for unusual patterns or high risk behavior
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Risk Score</TableHead>
                    <TableHead>Net P&L</TableHead>
                    <TableHead>Win Rate</TableHead>
                    <TableHead>Avg Stake</TableHead>
                    <TableHead>Largest Loss</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {highRiskUsers?.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{user.username}</p>
                          <p className="text-xs text-gray-500">
                            Last active: {new Date(user.lastActivity).toLocaleTimeString()}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getRiskLevelColor(user.riskLevel)}>
                          {user.riskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-mono">{user.riskScore}</span>
                          <div className="w-16">
                            <Progress value={user.riskScore} className="h-1" />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={user.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                          €{user.netProfit >= 0 ? '+' : ''}{user.netProfit}
                        </span>
                      </TableCell>
                      <TableCell>{user.winRate}%</TableCell>
                      <TableCell>€{user.avgStakeSize}</TableCell>
                      <TableCell className="text-red-600">€{user.largestLoss}</TableCell>
                      <TableCell>
                        <Badge variant={user.flagged ? "destructive" : "secondary"}>
                          {user.flagged ? "Flagged" : "Normal"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          View Profile
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="limits" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Global System Limits</CardTitle>
                <CardDescription>
                  Platform-wide risk management controls
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Auto-Suspend High Risk Users</Label>
                  <Switch checked={systemLimits?.autoSuspendEnabled} />
                </div>
                
                <div className="space-y-2">
                  <Label>Risk Score Threshold: {systemLimits?.riskScoreThreshold}</Label>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={systemLimits?.riskScoreThreshold || 85}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Global Daily Limit</Label>
                  <Input 
                    type="number"
                    value={systemLimits?.globalDailyLimit}
                    placeholder="50000"
                  />
                  <p className="text-xs text-gray-500">
                    Current usage: €{systemLimits?.currentGlobalDaily} ({Math.round((systemLimits?.currentGlobalDaily || 0) / (systemLimits?.globalDailyLimit || 1) * 100)}%)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Maximum Single Bet</Label>
                  <Input 
                    type="number"
                    value={systemLimits?.maxSingleBet}
                    placeholder="5000"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Default User Limits</CardTitle>
                <CardDescription>
                  Default limits applied to new users
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Default Daily Limit</Label>
                  <Input 
                    type="number"
                    value={systemLimits?.defaultDailyLimit}
                    placeholder="1000"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Default Weekly Limit</Label>
                  <Input 
                    type="number"
                    value={systemLimits?.defaultWeeklyLimit}
                    placeholder="5000"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Default Monthly Limit</Label>
                  <Input 
                    type="number"
                    value={systemLimits?.defaultMonthlyLimit}
                    placeholder="15000"
                  />
                </div>

                <Button className="w-full">
                  Update Default Limits
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Risk Distribution</CardTitle>
                <CardDescription>Current user risk level distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Conservative Users</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '45%' }} />
                      </div>
                      <span className="text-sm">45%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Moderate Users</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '35%' }} />
                      </div>
                      <span className="text-sm">35%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Aggressive Users</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: '20%' }} />
                      </div>
                      <span className="text-sm">20%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Loss Tracking</CardTitle>
                <CardDescription>Platform loss metrics and limits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Daily Losses</span>
                      <span>€{riskMetrics?.currentDailyLoss} / €{riskMetrics?.dailyLossLimit}</span>
                    </div>
                    <Progress value={(riskMetrics?.currentDailyLoss || 0) / (riskMetrics?.dailyLossLimit || 1) * 100} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Weekly Losses</span>
                      <span>€{riskMetrics?.currentWeeklyLoss} / €{riskMetrics?.weeklyLossLimit}</span>
                    </div>
                    <Progress value={(riskMetrics?.currentWeeklyLoss || 0) / (riskMetrics?.weeklyLossLimit || 1) * 100} />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Monthly Losses</span>
                      <span>€{riskMetrics?.currentMonthlyLoss} / €{riskMetrics?.monthlyLossLimit}</span>
                    </div>
                    <Progress value={(riskMetrics?.currentMonthlyLoss || 0) / (riskMetrics?.monthlyLossLimit || 1) * 100} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}