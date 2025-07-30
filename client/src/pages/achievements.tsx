import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Trophy, 
  Star, 
  Target, 
  Crown,
  Medal,
  Award,
  TrendingUp,
  Calendar,
  CheckCircle
} from 'lucide-react'

export default function Achievements() {
  const achievements = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Complete your first arbitrage trade',
      icon: Target,
      category: 'Getting Started',
      points: 100,
      rarity: 'Common',
      earned: true,
      earnedDate: '2024-01-15',
      requirement: '1 trade'
    },
    {
      id: 2,
      title: 'Rising Star',
      description: 'Achieve 10 consecutive winning trades',
      icon: Star,
      category: 'Performance',
      points: 500,
      rarity: 'Rare',
      earned: true,
      earnedDate: '2024-01-22',
      requirement: '10 wins in a row'
    },
    {
      id: 3,
      title: 'Expert Trader',
      description: 'Reach 95% success rate with 100+ trades',
      icon: Crown,
      category: 'Mastery',
      points: 1500,
      rarity: 'Epic',
      earned: false,
      earnedDate: null,
      requirement: '95% success, 100 trades',
      progress: 87
    },
    {
      id: 4,
      title: 'Profit King',
      description: 'Generate €50,000 in total profits',
      icon: Trophy,
      category: 'Financial',
      points: 2000,
      rarity: 'Legendary',
      earned: false,
      earnedDate: null,
      requirement: '€50,000 profit',
      progress: 64
    },
    {
      id: 5,
      title: 'Speed Demon',
      description: 'Execute 5 trades in under 1 hour',
      icon: Medal,
      category: 'Speed',
      points: 750,
      rarity: 'Rare',
      earned: true,
      earnedDate: '2024-01-28',
      requirement: '5 trades in 1 hour'
    },
    {
      id: 6,
      title: 'Scholar',
      description: 'Complete all learning courses with 90%+ score',
      icon: Award,
      category: 'Education',
      points: 1000,
      rarity: 'Epic',
      earned: false,
      earnedDate: null,
      requirement: 'All courses 90%+',
      progress: 33
    }
  ]

  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = ['All', 'Getting Started', 'Performance', 'Mastery', 'Financial', 'Speed', 'Education']

  const filteredAchievements = achievements.filter(achievement => 
    selectedCategory === 'All' || achievement.category === selectedCategory
  )

  const earnedCount = achievements.filter(a => a.earned).length
  const totalPoints = achievements.filter(a => a.earned).reduce((sum, a) => sum + a.points, 0)

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'bg-gray-600'
      case 'Rare': return 'bg-blue-600'
      case 'Epic': return 'bg-purple-600'
      case 'Legendary': return 'bg-yellow-600'
      default: return 'bg-gray-600'
    }
  }

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'border-gray-500'
      case 'Rare': return 'border-blue-500'
      case 'Epic': return 'border-purple-500'
      case 'Legendary': return 'border-yellow-500'
      default: return 'border-gray-500'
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
                    <Trophy className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Achievements
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Track your progress and unlock rewards as you master arbitrage trading
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">{earnedCount}/{achievements.length}</p>
                    <p className="text-sm text-gray-400">Unlocked</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">{totalPoints}</p>
                    <p className="text-sm text-gray-400">Total Points</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{earnedCount}</div>
                <div className="text-sm text-gray-400">Achievements Earned</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{totalPoints}</div>
                <div className="text-sm text-gray-400">Achievement Points</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{Math.round((earnedCount / achievements.length) * 100)}%</div>
                <div className="text-sm text-gray-400">Completion Rate</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Crown className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">Level 12</div>
                <div className="text-sm text-gray-400">Achievement Level</div>
              </CardContent>
            </Card>
          </div>

          {/* Category Filter */}
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              {categories.map((category) => (
                <TabsTrigger 
                  key={category} 
                  value={category}
                  className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={selectedCategory} className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAchievements.map((achievement) => (
                  <Card 
                    key={achievement.id} 
                    className={`bg-gray-900/50 backdrop-blur-sm border-2 ${
                      achievement.earned 
                        ? `${getRarityBorder(achievement.rarity)} ring-2 ring-[#00d4aa]/30` 
                        : 'border-gray-700 opacity-75'
                    } hover:border-[#00d4aa]/50 transition-all duration-300`}
                  >
                    <CardContent className="p-6">
                      <div className="text-center">
                        {/* Achievement Icon */}
                        <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center border-2 ${
                          achievement.earned 
                            ? `bg-[#00d4aa] ${getRarityBorder(achievement.rarity)}` 
                            : 'bg-gray-700 border-gray-600'
                        }`}>
                          <achievement.icon className={`h-8 w-8 ${
                            achievement.earned ? 'text-black' : 'text-gray-400'
                          }`} />
                        </div>

                        {/* Achievement Details */}
                        <h3 className="text-lg font-semibold text-white mb-2">{achievement.title}</h3>
                        <p className="text-gray-400 text-sm mb-3">{achievement.description}</p>

                        {/* Rarity Badge */}
                        <div className="flex justify-center mb-3">
                          <Badge className={`${getRarityColor(achievement.rarity)} text-white`}>
                            {achievement.rarity}
                          </Badge>
                        </div>

                        {/* Progress or Completion */}
                        {achievement.earned ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-center text-green-500">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              <span className="text-sm">Completed</span>
                            </div>
                            <p className="text-xs text-gray-400">
                              Earned on {achievement.earnedDate}
                            </p>
                            <div className="text-[#00d4aa] font-semibold">
                              +{achievement.points} pts
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <p className="text-xs text-gray-400">{achievement.requirement}</p>
                            {achievement.progress && (
                              <div>
                                <Progress value={achievement.progress} className="h-2 mb-1" />
                                <p className="text-xs text-gray-400">{achievement.progress}% Complete</p>
                              </div>
                            )}
                            <div className="text-gray-400">
                              +{achievement.points} pts
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Recent Activity */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mt-8">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">Recent Achievement Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-3 bg-gray-800/50 rounded-lg">
                  <div className="bg-[#00d4aa] p-2 rounded-full">
                    <Medal className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Speed Demon Unlocked!</h4>
                    <p className="text-sm text-gray-400">Executed 5 trades in under 1 hour</p>
                    <p className="text-xs text-gray-500">Earned on Jan 28, 2024 • +750 points</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-gray-800/50 rounded-lg">
                  <div className="bg-blue-600 p-2 rounded-full">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Rising Star Achieved!</h4>
                    <p className="text-sm text-gray-400">Completed 10 consecutive winning trades</p>
                    <p className="text-xs text-gray-500">Earned on Jan 22, 2024 • +500 points</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-gray-800/50 rounded-lg">
                  <div className="bg-gray-600 p-2 rounded-full">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">First Steps Completed!</h4>
                    <p className="text-sm text-gray-400">Completed your first arbitrage trade</p>
                    <p className="text-xs text-gray-500">Earned on Jan 15, 2024 • +100 points</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}