import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Share, Copy, DollarSign, Users, Gift, TrendingUp, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ReferralDashboard() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const { data: referralData, isLoading } = useQuery({
    queryKey: ['/api/referral/stats'],
  });

  const { data: transactions } = useQuery({
    queryKey: ['/api/referral/transactions'],
  });

  const { data: referralLink } = useQuery({
    queryKey: ['/api/referral/link'],
  });

  const generateLinkMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/referral/generate-link"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/referral/link'] });
      toast({
        title: "Success",
        description: "New referral link generated successfully!",
      });
    },
  });

  const requestPayoutMutation = useMutation({
    mutationFn: (data: { amount: number; method: string }) => 
      apiRequest("POST", "/api/referral/request-payout", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/referral/stats'] });
      toast({
        title: "Payout Requested",
        description: "Your payout request has been submitted for processing.",
      });
    },
  });

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Referral link copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy link",
        variant: "destructive",
      });
    }
  };

  const stats = referralData?.stats || {
    totalReferrals: 0,
    totalEarnings: 0,
    pendingEarnings: 0,
    availablePayout: 0,
    conversionRate: 0
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Referral Dashboard</h1>
          <p className="text-muted-foreground">
            Earn rewards by referring friends to our platform
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          Tier: Gold Partner
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Referrals</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalReferrals}</div>
            <p className="text-xs text-muted-foreground">
              {stats.conversionRate}% conversion rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalEarnings.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              All time earnings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.pendingEarnings.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Processing rewards
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.availablePayout.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Ready for payout
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="share">Share & Earn</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="payouts">Payouts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Referral Program</CardTitle>
              <CardDescription>
                Earn 20% commission on all referral subscriptions plus $10 signup bonus
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-600">$10</div>
                  <div className="text-sm text-muted-foreground">Signup Bonus</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">20%</div>
                  <div className="text-sm text-muted-foreground">Monthly Commission</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">∞</div>
                  <div className="text-sm text-muted-foreground">Lifetime Earnings</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="share" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Share className="h-5 w-5" />
                Your Referral Link
              </CardTitle>
              <CardDescription>
                Share this link to start earning commissions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input 
                  value={referralLink?.link || "Generating..."} 
                  readOnly 
                  className="font-mono"
                />
                <Button 
                  onClick={() => copyToClipboard(referralLink?.link || "")}
                  disabled={!referralLink?.link}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  onClick={() => generateLinkMutation.mutate()}
                  variant="outline"
                  disabled={generateLinkMutation.isPending}
                >
                  Generate New Link
                </Button>
                <Button 
                  onClick={() => {
                    const text = `Check out this amazing sports betting platform! ${referralLink?.link}`;
                    navigator.share?.({ text }) || copyToClipboard(text);
                  }}
                  disabled={!referralLink?.link}
                >
                  Share Link
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>
                All your referral earnings and bonuses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Referral</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions?.map((transaction: any) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant={transaction.type === 'signup_bonus' ? 'default' : 'secondary'}>
                          {transaction.type.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>{transaction.refereeEmail || 'N/A'}</TableCell>
                      <TableCell>${transaction.amount}</TableCell>
                      <TableCell>
                        <Badge variant={
                          transaction.status === 'paid' ? 'default' : 
                          transaction.status === 'pending' ? 'secondary' : 'destructive'
                        }>
                          {transaction.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  )) || (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground">
                        No transactions yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payouts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Request Payout</CardTitle>
              <CardDescription>
                Minimum payout amount is $50
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  onClick={() => requestPayoutMutation.mutate({ 
                    amount: stats.availablePayout, 
                    method: 'stripe' 
                  })}
                  disabled={stats.availablePayout < 50 || requestPayoutMutation.isPending}
                  className="w-full"
                >
                  Request Stripe Payout (${stats.availablePayout.toFixed(2)})
                </Button>
                <Button 
                  onClick={() => requestPayoutMutation.mutate({ 
                    amount: stats.availablePayout, 
                    method: 'paypal' 
                  })}
                  disabled={stats.availablePayout < 50 || requestPayoutMutation.isPending}
                  variant="outline"
                  className="w-full"
                >
                  Request PayPal Payout
                </Button>
              </div>
              {stats.availablePayout < 50 && (
                <p className="text-sm text-muted-foreground text-center">
                  You need ${(50 - stats.availablePayout).toFixed(2)} more to request a payout
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}