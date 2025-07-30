import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  GraduationCap, 
  Play, 
  BookOpen, 
  Trophy, 
  Star,
  Clock,
  CheckCircle,
  Lock,
  Target,
  TrendingUp
} from 'lucide-react'

export default function Learning() {
  const [activeTab, setActiveTab] = useState('courses')

  const courses = [
    {
      id: 1,
      title: 'Arbitrage Fundamentals',
      description: 'Learn the basics of sports betting arbitrage',
      duration: '2h 30m',
      lessons: 12,
      progress: 75,
      difficulty: 'Beginner',
      status: 'in-progress',
      instructor: 'Dr. Sarah Johnson'
    },
    {
      id: 2,
      title: 'Advanced Risk Management',
      description: 'Master portfolio optimization and risk control',
      duration: '4h 15m',
      lessons: 18,
      progress: 0,
      difficulty: 'Advanced',
      status: 'locked',
      instructor: 'Prof. Michael Chen'
    },
    {
      id: 3,
      title: 'ML Prediction Models',
      description: 'Understanding AI-powered betting predictions',
      duration: '3h 45m',
      lessons: 15,
      progress: 100,
      difficulty: 'Intermediate',
      status: 'completed',
      instructor: 'Dr. Emma Rodriguez'
    }
  ]

  const achievements = [
    {
      id: 1,
      title: 'First Steps',
      description: 'Complete your first arbitrage course',
      icon: GraduationCap,
      earned: true,
      points: 100,
      rarity: 'Common'
    },
    {
      id: 2,
      title: 'Scholar',
      description: 'Complete 5 courses with 90% score',
      icon: BookOpen,
      earned: true,
      points: 500,
      rarity: 'Rare'
    },
    {
      id: 3,
      title: 'Expert Trader',
      description: 'Achieve 95% success rate in 100 trades',
      icon: Trophy,
      earned: false,
      points: 1000,
      rarity: 'Epic'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-600'
      case 'in-progress': return 'bg-[#00d4aa]'
      case 'locked': return 'bg-gray-600'
      default: return 'bg-blue-600'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-500'
      case 'Intermediate': return 'text-yellow-500'
      case 'Advanced': return 'text-red-500'
      default: return 'text-gray-500'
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
                    <GraduationCap className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Learning Hub
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Master arbitrage trading with expert-led courses and gamified learning
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">1,750</p>
                    <p className="text-sm text-gray-400">Learning Points</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">Level 12</p>
                    <p className="text-sm text-gray-400">Expert Trader</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <BookOpen className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">3</div>
                <div className="text-sm text-gray-400">Courses Enrolled</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">1</div>
                <div className="text-sm text-gray-400">Completed</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Trophy className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">7</div>
                <div className="text-sm text-gray-400">Achievements</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">92%</div>
                <div className="text-sm text-gray-400">Average Score</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="courses" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <BookOpen className="h-4 w-4 mr-2" />
                Courses
              </TabsTrigger>
              <TabsTrigger value="achievements" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Trophy className="h-4 w-4 mr-2" />
                Achievements
              </TabsTrigger>
              <TabsTrigger value="progress" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <TrendingUp className="h-4 w-4 mr-2" />
                Progress
              </TabsTrigger>
            </TabsList>

            <TabsContent value="courses" className="mt-6">
              <div className="grid gap-6">
                {courses.map((course) => (
                  <Card key={course.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-[#00d4aa]/50 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Badge className={`${getStatusColor(course.status)} text-white`}>
                              {course.status.replace('-', ' ').toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className={`border-gray-600 ${getDifficultyColor(course.difficulty)}`}>
                              {course.difficulty}
                            </Badge>
                          </div>
                          
                          <h3 className="text-xl font-semibold text-white mb-2">{course.title}</h3>
                          <p className="text-gray-400 mb-3">{course.description}</p>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-300">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {course.duration}
                            </div>
                            <div className="flex items-center">
                              <BookOpen className="h-4 w-4 mr-1" />
                              {course.lessons} lessons
                            </div>
                            <div className="flex items-center">
                              <GraduationCap className="h-4 w-4 mr-1" />
                              {course.instructor}
                            </div>
                          </div>
                        </div>

                        <div className="text-center mx-6">
                          <div className="mb-2">
                            <div className="text-2xl font-bold text-[#00d4aa]">{course.progress}%</div>
                            <div className="text-sm text-gray-400">Progress</div>
                          </div>
                          <Progress value={course.progress} className="w-24" />
                        </div>

                        <div className="text-right">
                          {course.status === 'locked' ? (
                            <Button disabled className="bg-gray-600 text-gray-400">
                              <Lock className="h-4 w-4 mr-2" />
                              Locked
                            </Button>
                          ) : course.status === 'completed' ? (
                            <Button className="bg-green-600 text-white hover:bg-green-700">
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Review
                            </Button>
                          ) : (
                            <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                              <Play className="h-4 w-4 mr-2" />
                              Continue
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="achievements" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement) => (
                  <Card key={achievement.id} className={`bg-gray-900/50 backdrop-blur-sm border-gray-700 ${
                    achievement.earned ? 'ring-2 ring-[#00d4aa]/50' : 'opacity-60'
                  }`}>
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                        achievement.earned ? 'bg-[#00d4aa]' : 'bg-gray-700'
                      }`}>
                        <achievement.icon className={`h-8 w-8 ${
                          achievement.earned ? 'text-black' : 'text-gray-400'
                        }`} />
                      </div>
                      
                      <h3 className="text-lg font-semibold text-white mb-2">{achievement.title}</h3>
                      <p className="text-gray-400 text-sm mb-3">{achievement.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <Badge className={`${
                          achievement.rarity === 'Epic' ? 'bg-purple-600' :
                          achievement.rarity === 'Rare' ? 'bg-blue-600' : 'bg-gray-600'
                        } text-white`}>
                          {achievement.rarity}
                        </Badge>
                        <div className="text-[#00d4aa] font-semibold">
                          +{achievement.points} pts
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="progress" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Learning Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-400">Overall Progress</span>
                          <span className="text-white">58%</span>
                        </div>
                        <Progress value={58} className="h-3" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-400">Arbitrage Fundamentals</span>
                          <span className="text-white">75%</span>
                        </div>
                        <Progress value={75} className="h-2" />
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-400">ML Prediction Models</span>
                          <span className="text-white">100%</span>
                        </div>
                        <Progress value={100} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <div>
                          <p className="text-white font-medium">Completed Lesson 12</p>
                          <p className="text-sm text-gray-400">Arbitrage Fundamentals</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg">
                        <Trophy className="h-5 w-5 text-[#00d4aa]" />
                        <div>
                          <p className="text-white font-medium">Earned Achievement</p>
                          <p className="text-sm text-gray-400">Scholar Badge</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg">
                        <Star className="h-5 w-5 text-yellow-500" />
                        <div>
                          <p className="text-white font-medium">Perfect Score</p>
                          <p className="text-sm text-gray-400">Risk Management Quiz</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}