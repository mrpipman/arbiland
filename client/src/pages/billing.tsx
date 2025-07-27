import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Wallet, 
  CreditCard, 
  Calendar, 
  TrendingUp, 
  Download,
  AlertCircle,
  CheckCircle,
  Crown
} from 'lucide-react';

export default function BillingPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data per demo
  const currentPlan = 'Premium Plan';
  const monthlyBudget = 5000;
  const usedBudget = 2450;
  const budgetPercentage = (usedBudget / monthlyBudget) * 100;

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <div className="ml-64 p-8">
        {/* Header Card - Separated from sidebar */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
          <CardHeader className="pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-[#00d4aa] rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-white">Billing & Budget</CardTitle>
                <p className="text-gray-300 mt-1">Manage your subscription, budget, and payment methods</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Billing Content */}
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-white/5 border border-white/10 p-1 rounded-xl">
              <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Overview</TabsTrigger>
              <TabsTrigger value="budget" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Budget Management</TabsTrigger>
              <TabsTrigger value="payment" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Payment Methods</TabsTrigger>
              <TabsTrigger value="history" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Billing History</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Current Plan */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center space-x-2">
                      <Crown className="w-5 h-5 text-[#00d4aa]" />
                      <span>Current Plan</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-white">{currentPlan}</h3>
                        <p className="text-gray-300">€599/month</p>
                      </div>
                      <Badge className="bg-[#00d4aa] text-black">Active</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-300">Next billing date</span>
                        <span className="text-white">Feb 26, 2025</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-300">Auto-renewal</span>
                        <span className="text-[#00d4aa]">Enabled</span>
                      </div>
                    </div>
                    <div className="pt-4 space-y-2">
                      <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/5">
                        Change Plan
                      </Button>
                      <Button variant="outline" className="w-full border-red-500/20 text-red-400 hover:bg-red-500/5">
                        Cancel Subscription
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Budget Overview */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-[#00d4aa]" />
                      <span>Monthly Budget</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-300">Used this month</span>
                        <span className="text-white font-semibold">€{usedBudget.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-300">Monthly limit</span>
                        <span className="text-white">€{monthlyBudget.toLocaleString()}</span>
                      </div>
                      <Progress value={budgetPercentage} className="h-2 bg-white/10" />
                      <p className="text-sm text-gray-300">
                        {budgetPercentage.toFixed(1)}% of monthly budget used
                      </p>
                    </div>
                    <div className="pt-4">
                      <Button className="w-full bg-[#00d4aa] hover:bg-[#00b894] text-black font-semibold">
                        Adjust Budget Limits
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                      <Download className="w-4 h-4 mr-2" />
                      Download Invoice
                    </Button>
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Update Payment
                    </Button>
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/5">
                      <Calendar className="w-4 h-4 mr-2" />
                      View Usage
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="budget" className="space-y-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Budget Management</span>
                  </CardTitle>
                  <p className="text-gray-300 mt-2">Set limits to control your betting budget and risk exposure</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-white font-medium">Monthly Limits</h4>
                      <div className="space-y-3">
                        <div>
                          <Label className="text-gray-300">Total Monthly Budget</Label>
                          <Input
                            type="number"
                            defaultValue={monthlyBudget}
                            className="bg-white/5 border-white/10 text-white mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-gray-300">Daily Limit</Label>
                          <Input
                            type="number"
                            defaultValue="200"
                            className="bg-white/5 border-white/10 text-white mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-gray-300">Per Bet Limit</Label>
                          <Input
                            type="number"
                            defaultValue="50"
                            className="bg-white/5 border-white/10 text-white mt-1"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="text-white font-medium">Risk Controls</h4>
                      <div className="space-y-3">
                        <div>
                          <Label className="text-gray-300">Loss Limit (Daily)</Label>
                          <Input
                            type="number"
                            defaultValue="100"
                            className="bg-white/5 border-white/10 text-white mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-gray-300">Cooldown Period (hours)</Label>
                          <Input
                            type="number"
                            defaultValue="2"
                            className="bg-white/5 border-white/10 text-white mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-gray-300">Maximum Simultaneous Bets</Label>
                          <Input
                            type="number"
                            defaultValue="5"
                            className="bg-white/5 border-white/10 text-white mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Button className="bg-[#00d4aa] hover:bg-[#00b894] text-black font-semibold">
                      Save Budget Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payment" className="space-y-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <CreditCard className="w-5 h-5" />
                    <span>Payment Methods</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-6 h-6 text-[#00d4aa]" />
                        <div>
                          <p className="text-white font-medium">•••• •••• •••• 4242</p>
                          <p className="text-gray-300 text-sm">Expires 12/26</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className="bg-[#00d4aa] text-black">Primary</Badge>
                        <Button variant="outline" size="sm" className="border-white/20 text-white">
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Button className="bg-[#00d4aa] hover:bg-[#00b894] text-black font-semibold">
                    Add New Payment Method
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Billing History</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { date: 'Jan 26, 2025', amount: '€599.00', status: 'Paid', invoice: 'INV-2025-001' },
                      { date: 'Dec 26, 2024', amount: '€599.00', status: 'Paid', invoice: 'INV-2024-012' },
                      { date: 'Nov 26, 2024', amount: '€599.00', status: 'Paid', invoice: 'INV-2024-011' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-center space-x-4">
                          <CheckCircle className="w-5 h-5 text-[#00d4aa]" />
                          <div>
                            <p className="text-white font-medium">{item.amount}</p>
                            <p className="text-gray-300 text-sm">{item.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge className="bg-[#00d4aa] text-black">{item.status}</Badge>
                          <Button variant="outline" size="sm" className="border-white/20 text-white">
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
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
  );
}