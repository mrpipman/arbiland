import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Gift, 
  TrendingUp, 
  Clock,
  Target,
  DollarSign,
  Calendar,
  ExternalLink,
  CheckCircle
} from 'lucide-react'

export default function Bonuses() {
  const [activeTab, setActiveTab] = useState('available')

  const bonusStats = {
    totalEarned: 8450.00,
    activeBonuses: 12,
    completedBonuses: 38,
    pendingValue: 2340.00
  }

  const availableBonuses = [
    {
      id: 1,
      bookmaker: 'Bet365',
      title: 'Welcome Bonus',
      description: 'Get up to €100 in free bets when you deposit €20 or more',
      value: 100.00,
      type: 'Deposit Match',
      requirements: 'Minimum deposit €20, 1x rollover',
      expiry: '2024-02-15',
      status: 'Available',
      difficulty: 'Easy',
      wagering: '1x',
      logo: '🎯'
    },
    {
      id: 2,
      bookmaker: 'William Hill',
      title: 'Risk-Free Bet',
      description: 'Place your first bet up to €50, get refund if it loses',
      value: 50.00,
      type: 'Risk Free',
      requirements: 'First bet only, minimum odds 1.50',
      expiry: '2024-02-20',
      status: 'Available',
      difficulty: 'Easy',
      wagering: 'None',
      logo: '🏆'
    },
    {
      id: 3,
      bookmaker: 'Pinnacle',
      title: 'Reduced Margin Offer',
      description: 'Get 0.5% reduced margin on football matches this weekend',
      value: 75.00,
      type: 'Margin Reduction',
      requirements: 'Football bets only, minimum stake €100',
      expiry: '2024-02-05',
      status: 'Hot',
      difficulty: 'Medium',
      wagering: 'None',
      logo: '⚽'
    }
  ]

  const activeBonuses = [
    {
      id: 4,
      bookmaker: 'Betfair',
      title: 'Loyalty Cashback',
      description: '5% cashback on all losing bets this month',
      value: 150.00,
      progress: 65,
      requirements: 'Minimum bet €10, maximum cashback €200',
      expiry: '2024-01-31',
      status: 'In Progress',
      wagering: 'None'
    },
    {
      id: 5,
      bookmaker: 'Unibet',
      title: 'Accumulator Insurance',
      description: 'Get your stake back if one leg fails on 5+ fold accas',
      value: 25.00,
      progress: 80,
      requirements: '5+ selections, minimum odds 1.30 each',
      expiry: '2024-02-10',
      status: 'Almost Complete',
      wagering: '1x'
    }
  ]

  const completedBonuses = [
    {
      id: 6,
      bookmaker: 'Betway',
      title: 'New Customer Offer',
      description: 'Welcome bonus successfully claimed and wagered',
      value: 75.00,
      completedDate: '2024-01-20',
      status: 'Completed',
      profit: 68.50
    },
    {
      id: 7,
      bookmaker: 'Paddy Power',
      title: 'Money Back Special',
      description: 'Premier League money back offer completed',
      value: 40.00,
      completedDate: '2024-01-15',
      status: 'Completed',
      profit: 35.20
    }
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-600'
      case 'Medium': return 'bg-yellow-600'
      case 'Hard': return 'bg-red-600'
      default: return 'bg-gray-600'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-blue-600'
      case 'Hot': return 'bg-red-600'
      case 'In Progress': return 'bg-yellow-600'
      case 'Almost Complete': return 'bg-orange-600'
      case 'Completed': return 'bg-green-600'
      default: return 'bg-gray-600'
    }
  }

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
                    Bonus Tracker
                    <Badge className="ml-3 bg-orange-600 text-white text-xs">HOT</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Track and optimize bookmaker bonuses for maximum profit
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">€{bonusStats.totalEarned.toLocaleString()}</p>
                    <p className="text-sm text-gray-400">Total Earned</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{bonusStats.activeBonuses}</p>
                    <p className="text-sm text-gray-400">Active Bonuses</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Bonus Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">€{bonusStats.totalEarned.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Total Bonus Profit</div>
                <div className="text-xs text-gray-500 mt-1">All time</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{bonusStats.activeBonuses}</div>
                <div className="text-sm text-gray-400">Active Bonuses</div>
                <div className="text-xs text-gray-500 mt-1">In progress</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{bonusStats.completedBonuses}</div>
                <div className="text-sm text-gray-400">Completed</div>
                <div className="text-xs text-gray-500 mt-1">Successfully claimed</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">€{bonusStats.pendingValue.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Pending Value</div>
                <div className="text-xs text-gray-500 mt-1">To be unlocked</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="available" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Gift className="h-4 w-4 mr-2" />
                Available Bonuses
              </TabsTrigger>
              <TabsTrigger value="active" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Clock className="h-4 w-4 mr-2" />
                Active Bonuses
              </TabsTrigger>
              <TabsTrigger value="completed" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <CheckCircle className="h-4 w-4 mr-2" />
                Completed
              </TabsTrigger>
            </TabsList>

            <TabsContent value="available" className="mt-6">
              <div className="grid gap-6">
                {availableBonuses.map((bonus) => (
                  <Card key={bonus.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="text-3xl">{bonus.logo}</div>
                          <div>
                            <h3 className="text-lg font-semibold text-white">{bonus.bookmaker}</h3>
                            <p className="text-xl font-bold text-[#00d4aa]">{bonus.title}</p>
                            <p className="text-gray-400 text-sm mt-1">{bonus.description}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <Badge className={`${getDifficultyColor(bonus.difficulty)} text-white text-xs`}>
                            {bonus.difficulty}
                          </Badge>
                          <Badge className={`${getStatusColor(bonus.status)} text-white text-xs`}>
                            {bonus.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                        <div>
                          <p className="text-gray-400 text-sm">Bonus Value</p>
                          <p className="text-white font-semibold">€{bonus.value}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Type</p>
                          <p className="text-white text-sm">{bonus.type}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Wagering</p>
                          <p className="text-white text-sm">{bonus.wagering}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Expires</p>
                          <p className="text-white text-sm">{bonus.expiry}</p>
                        </div>
                        <div className="flex justify-end">
                          <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Claim Now
                          </Button>
                        </div>
                      </div>
                      
                      <div className="bg-gray-800/50 p-3 rounded-lg">
                        <p className="text-gray-300 text-sm">
                          <strong>Requirements:</strong> {bonus.requirements}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="active" className="mt-6">
              <div className="grid gap-6">
                {activeBonuses.map((bonus) => (
                  <Card key={bonus.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{bonus.bookmaker}</h3>
                          <p className="text-xl font-bold text-[#00d4aa]">{bonus.title}</p>
                          <p className="text-gray-400 text-sm mt-1">{bonus.description}</p>
                        </div>
                        
                        <Badge className={`${getStatusColor(bonus.status)} text-white text-xs`}>
                          {bonus.status}
                        </Badge>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-400 text-sm">Progress</span>
                          <span className="text-white text-sm">{bonus.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-[#00d4aa] h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${bonus.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-gray-400 text-sm">Bonus Value</p>
                          <p className="text-white font-semibold">€{bonus.value}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Wagering</p>
                          <p className="text-white text-sm">{bonus.wagering}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Expires</p>
                          <p className="text-white text-sm">{bonus.expiry}</p>
                        </div>
                        <div className="flex justify-end">
                          <Button variant="outline" className="border-gray-600">
                            View Details
                          </Button>
                        </div>
                      </div>
                      
                      <div className="bg-gray-800/50 p-3 rounded-lg">
                        <p className="text-gray-300 text-sm">
                          <strong>Requirements:</strong> {bonus.requirements}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="completed" className="mt-6">
              <div className="grid gap-6">
                {completedBonuses.map((bonus) => (
                  <Card key={bonus.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{bonus.bookmaker}</h3>
                          <p className="text-xl font-bold text-gray-400">{bonus.title}</p>
                          <p className="text-gray-500 text-sm mt-1">{bonus.description}</p>
                        </div>
                        
                        <Badge className={`${getStatusColor(bonus.status)} text-white text-xs`}>
                          {bonus.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-gray-400 text-sm">Bonus Value</p>
                          <p className="text-white font-semibold">€{bonus.value}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Actual Profit</p>
                          <p className="text-[#00d4aa] font-semibold">€{bonus.profit}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Completed Date</p>
                          <p className="text-white text-sm">{bonus.completedDate}</p>
                        </div>
                        <div className="flex justify-end">
                          <Button variant="outline" className="border-gray-600" disabled>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Completed
                          </Button>
                        </div>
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