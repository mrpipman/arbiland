import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Gift, Star, Clock, CheckCircle, TrendingUp } from 'lucide-react'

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

              <TabsContent value="available" className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {mockBonuses.filter(b => b.status === 'active').map((bonus) => (
                    <Card key={bonus.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-white flex items-center gap-2">
                              {bonus.title}
                              <Badge className="bg-blue-600 text-white">
                                {bonus.progress}% Complete
                              </Badge>
                            </CardTitle>
                            <CardDescription className="text-gray-300">
                              {bonus.bookmaker} • {bonus.description}
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-[#00d4aa]">€{bonus.value}</div>
                            <p className="text-sm text-gray-300">Value</p>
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
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-300">Requirements:</span>
                            <span className="text-white">{bonus.requirements}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-300">Expires in:</span>
                            <span className="text-orange-400">{bonus.expiresIn}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="completed" className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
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
    </div>
  )
}