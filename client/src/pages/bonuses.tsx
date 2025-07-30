import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Gift, 
  TrendingUp, 
  DollarSign,
  Clock,
  Target,
  Star,
  CheckCircle,
  Calendar
} from 'lucide-react'

export default function Bonuses() {
  const [activeTab, setActiveTab] = useState('available')

  const mockBonuses = [
    {
      id: 1,
      bookmaker: 'Bet365',
      title: 'Welcome Bonus',
      description: 'Get up to €100 in free bets',
      value: 100,
      progress: 75,
      status: 'active',
      expiresIn: '15 days',
      requirements: 'Deposit €20, bet €50'
    },
    {
      id: 2,
      bookmaker: 'Pinnacle',
      title: 'Loyalty Cashback',
      description: '5% cashback on all losses',
      value: 45,
      progress: 100,
      status: 'completed',
      expiresIn: 'Claimed',
      requirements: 'Complete 10 bets'
    }
  ]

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
                    <Gift className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Bonus Tracker <Badge className="bg-orange-500 text-white ml-2">HOT</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Track and optimize your bookmaker bonuses and promotions
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">€8,450</p>
                    <p className="text-sm text-gray-400">Total Earned</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">12</p>
                    <p className="text-sm text-gray-400">Active Bonuses</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="space-y-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-gray-900/50 border-gray-700">
            <TabsTrigger value="available" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Available</TabsTrigger>
            <TabsTrigger value="active" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Active</TabsTrigger>
            <TabsTrigger value="completed" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Completed</TabsTrigger>
          </TabsList>

          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Total Earned</CardTitle>
                <DollarSign className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">€8,450</div>
                <p className="text-xs text-gray-300">+€340 this month</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Active Bonuses</CardTitle>
                <Target className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">12</div>
                <p className="text-xs text-gray-300">Across 8 bookmakers</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Completion Rate</CardTitle>
                <CheckCircle className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">87%</div>
                <p className="text-xs text-gray-300">Above average</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-white">Expiring Soon</CardTitle>
                <Clock className="h-4 w-4 text-[#00d4aa]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-400">3</div>
                <p className="text-xs text-gray-300">Within 7 days</p>
              </CardContent>
            </Card>
          </div>

          <TabsContent value="available" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Available Bonuses</CardTitle>
                <CardDescription className="text-gray-300">
                  New bonuses you can claim from your connected bookmakers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockBonuses.filter(b => b.status === 'available').length === 0 ? (
                    <div className="text-center py-8">
                      <Gift className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-400">No new bonuses available</p>
                      <p className="text-sm text-gray-500">Check back later for new promotions</p>
                    </div>
                  ) : (
                    mockBonuses.filter(b => b.status === 'available').map((bonus) => (
                      <div key={bonus.id} className="p-4 border border-white/10 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-medium text-white">{bonus.title}</h3>
                            <p className="text-sm text-gray-300">{bonus.bookmaker}</p>
                          </div>
                          <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                            Claim Bonus
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="active" className="space-y-6">
            <div className="space-y-4">
              {mockBonuses.filter(b => b.status === 'active').map((bonus) => (
                <Card key={bonus.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          {bonus.title}
                          <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                            €{bonus.value}
                          </Badge>
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                          {bonus.bookmaker} • Expires in {bonus.expiresIn}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#00d4aa]">{bonus.progress}%</div>
                        <p className="text-sm text-gray-300">Complete</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-300">Progress</span>
                          <span className="text-white">{bonus.progress}%</span>
                        </div>
                        <Progress value={bonus.progress} className="h-2" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-300 mb-1">Requirements:</p>
                        <p className="text-white">{bonus.requirements}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-300">{bonus.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <div className="space-y-4">
              {mockBonuses.filter(b => b.status === 'completed').map((bonus) => (
                <Card key={bonus.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          {bonus.title}
                          <Badge className="bg-green-600 text-white">
                            Completed
                          </Badge>
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                          {bonus.bookmaker} • {bonus.description}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#00d4aa]">€{bonus.value}</div>
                        <p className="text-sm text-gray-300">Earned</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm text-green-400">
                      <CheckCircle className="h-4 w-4" />
                      <span>Bonus successfully claimed and credited</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    )
}