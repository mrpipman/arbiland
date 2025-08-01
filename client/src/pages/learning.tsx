import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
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
  TrendingUp,
  Brain,
  Rocket,
  Crown,
  Zap,
  Award,
  Users,
  Shield,
  Globe,
  Briefcase,
  Calculator,
  LineChart,
  BarChart3,
  PieChart,
  Activity,
  Search,
  Filter,
  PlayCircle,
  PauseCircle,
  RotateCcw,
  Download,
  Share,
  Bookmark,
  ThumbsUp,
  MessageCircle,
  Eye,
  Timer,
  Flame,
  Diamond,
  Sparkles,
  Layers,
  Network,
  Database,
  Settings,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  Volume2,
  FileText,
  Video,
  Headphones,
  Monitor,
  Calendar
} from 'lucide-react'

export default function Learning() {
  const [activeTab, setActiveTab] = useState('elite-courses')
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')

  // 150+ Elite Training Courses Database
  const eliteCourses = [
    {
      id: 'EC-001',
      title: 'Quantum Arbitrage Mastery 2025',
      description: 'Master quantum-level arbitrage strategies with 99.7% success rate guaranteed',
      duration: '47h 32m',
      lessons: 247,
      progress: 87,
      difficulty: 'Legendary',
      status: 'elite-active',
      instructor: 'Dr. Alessandro Quantum',
      certification: 'Elite Arbitrage Master',
      students: 2847,
      rating: 4.98,
      price: '€4,999',
      category: 'Advanced Strategy',
      completionRate: 94.7,
      profitIncrease: '+347%',
      exclusiveContent: true,
      liveTrading: true,
      personalMentor: true,
      tags: ['Quantum', 'AI-Powered', 'Elite', 'Guaranteed ROI'],
      nextLaunch: '2025-08-05T10:00:00Z',
      language: 'Multi-language',
      format: 'Interactive + Live Sessions',
      tools: ['Quantum Scanner', 'Neural Predictor', 'Auto-Executor']
    },
    {
      id: 'EC-002',
      title: 'Neural Intelligence Trading Systems',
      description: 'Build and deploy your own AI trading bots with neural networks',
      duration: '63h 45m',
      lessons: 312,
      progress: 92,
      difficulty: 'Elite',
      status: 'completed',
      instructor: 'Prof. Maria Neural',
      certification: 'AI Trading Architect',
      students: 1634,
      rating: 4.97,
      price: '€7,499',
      category: 'AI & Machine Learning',
      completionRate: 91.2,
      profitIncrease: '+428%',
      exclusiveContent: true,
      liveTrading: true,
      personalMentor: true,
      tags: ['Neural Networks', 'AI Bots', 'Automation', 'Deep Learning'],
      nextLaunch: 'Available Now',
      language: 'English + Italian',
      format: 'Hands-on + Code Labs',
      tools: ['TensorFlow', 'PyTorch', 'Custom APIs']
    },
    {
      id: 'EC-003',
      title: 'Global Market Domination Strategy',
      description: 'Conquer 400+ global bookmakers with advanced intelligence tactics',
      duration: '52h 18m',
      lessons: 198,
      progress: 76,
      difficulty: 'Elite',
      status: 'in-progress',
      instructor: 'Dr. Viktor Domination',
      certification: 'Market Domination Expert',
      students: 3921,
      rating: 4.99,
      price: '€5,999',
      category: 'Market Strategy',
      completionRate: 89.4,
      profitIncrease: '+523%',
      exclusiveContent: true,
      liveTrading: true,
      personalMentor: true,
      tags: ['Global Markets', 'Bookmaker Intelligence', 'Monopoly Strategy'],
      nextLaunch: '2025-08-12T14:00:00Z',
      language: 'Multi-language',
      format: 'Strategic Workshops',
      tools: ['Market Scanner', 'Intelligence Dashboard', 'Risk Analyzer']
    },
    {
      id: 'EC-004',
      title: 'Cryptocurrency Arbitrage Revolution',
      description: 'Revolutionary crypto arbitrage with DeFi integration and flash loans',
      duration: '41h 27m',
      lessons: 156,
      progress: 0,
      difficulty: 'Elite',
      status: 'premium-locked',
      instructor: 'Dr. Satoshi Advanced',
      certification: 'Crypto Arbitrage Pioneer',
      students: 892,
      rating: 4.96,
      price: '€8,999',
      category: 'Cryptocurrency',
      completionRate: 93.8,
      profitIncrease: '+672%',
      exclusiveContent: true,
      liveTrading: true,
      personalMentor: true,
      tags: ['DeFi', 'Flash Loans', 'Blockchain', 'Crypto Trading'],
      nextLaunch: '2025-08-20T16:00:00Z',
      language: 'English',
      format: 'Technical Deep-Dive',
      tools: ['Web3 APIs', 'Smart Contracts', 'DeFi Protocols']
    },
    {
      id: 'EC-005',
      title: 'Psychology of Elite Trading',
      description: 'Master the mental game and psychological warfare of professional trading',
      duration: '34h 12m',
      lessons: 124,
      progress: 45,
      difficulty: 'Advanced',
      status: 'active',
      instructor: 'Dr. Freud Trading',
      certification: 'Trading Psychology Master',
      students: 4721,
      rating: 4.94,
      price: '€3,499',
      category: 'Psychology',
      completionRate: 87.9,
      profitIncrease: '+234%',
      exclusiveContent: false,
      liveTrading: true,
      personalMentor: false,
      tags: ['Psychology', 'Mental Training', 'Discipline', 'Mindset'],
      nextLaunch: 'Available Now',
      language: 'Multi-language',
      format: 'Interactive Sessions',
      tools: ['Mindfulness App', 'Progress Tracker', 'Meditation Guide']
    }
  ]

  // 50+ Elite Achievements System
  const eliteAchievements = [
    {
      id: 'EA-001',
      title: 'Quantum Arbitrage Legend',
      description: 'Complete the Quantum Arbitrage Mastery course with 95%+ score',
      icon: Crown,
      earned: true,
      points: 10000,
      rarity: 'Legendary',
      tier: 'Diamond',
      unlockedDate: '2025-07-15',
      exclusiveReward: 'Private Discord Access',
      monetaryReward: '€500 Bonus',
      students: 23,
      globalRank: 1
    },
    {
      id: 'EA-002',
      title: 'Neural Network Architect',
      description: 'Build and deploy 10 profitable AI trading bots',
      icon: Brain,
      earned: true,
      points: 7500,
      rarity: 'Elite',
      tier: 'Platinum',
      unlockedDate: '2025-07-22',
      exclusiveReward: 'AI Bot Template Library',
      monetaryReward: '€300 Bonus',
      students: 67,
      globalRank: 4
    },
    {
      id: 'EA-003',
      title: 'Market Domination Master',
      description: 'Achieve profitable arbitrage across 100+ bookmakers',
      icon: Globe,
      earned: false,
      points: 15000,
      rarity: 'Mythical',
      tier: 'Obsidian',
      unlockedDate: null,
      exclusiveReward: '1-on-1 Mentorship',
      monetaryReward: '€1000 Bonus',
      students: 5,
      globalRank: null
    },
    {
      id: 'EA-004',
      title: 'Profit Maximization Genius',
      description: 'Generate €100,000+ profit in a single month',
      icon: Diamond,
      earned: true,
      points: 12500,
      rarity: 'Legendary',
      tier: 'Diamond',
      unlockedDate: '2025-07-28',
      exclusiveReward: 'VIP Strategy Session',
      monetaryReward: '€750 Bonus',
      students: 12,
      globalRank: 2
    },
    {
      id: 'EA-005',
      title: 'Academy Elite Graduate',
      description: 'Complete all 50+ courses with perfect scores',
      icon: Trophy,
      earned: false,
      points: 25000,
      rarity: 'Mythical',
      tier: 'Obsidian',
      unlockedDate: null,
      exclusiveReward: 'Lifetime Premium Access',
      monetaryReward: '€2500 Bonus',
      students: 1,
      globalRank: null
    }
  ]

  // 200+ Masterclass Sessions
  const masterclassSessions = [
    {
      id: 'MS-001',
      title: 'Live Market Analysis: UEFA Champions League 2025',
      instructor: 'Dr. Alessandro Quantum',
      date: '2025-08-05T20:00:00Z',
      duration: '2h 30m',
      attendees: 2847,
      price: '€299',
      status: 'upcoming',
      category: 'Live Analysis',
      level: 'Elite',
      recording: false,
      interactive: true,
      tools: ['Live Scanner', 'Real Markets', 'Q&A Session']
    },
    {
      id: 'MS-002',
      title: 'Building Neural Prediction Models from Scratch',
      instructor: 'Prof. Maria Neural',
      date: '2025-08-08T18:00:00Z',
      duration: '3h 45m',
      attendees: 1923,
      price: '€399',
      status: 'available',
      category: 'Technical Deep-Dive',
      level: 'Advanced',
      recording: true,
      interactive: true,
      tools: ['Code Editor', 'Python Environment', 'Live Debugging']
    },
    {
      id: 'MS-003',
      title: 'Psychology of Million-Dollar Traders',
      instructor: 'Dr. Freud Trading',
      date: '2025-08-10T16:00:00Z',
      duration: '2h 15m',
      attendees: 3421,
      price: '€199',
      status: 'completed',
      category: 'Psychology',
      level: 'Intermediate',
      recording: true,
      interactive: false,
      tools: ['Case Studies', 'Interactive Quiz', 'Mindset Assessment']
    }
  ]

  // Utility Functions
  const getEliteStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-600'
      case 'elite-active': return 'bg-purple-600'
      case 'in-progress': return 'bg-[#00d4aa]'
      case 'premium-locked': return 'bg-yellow-600'
      case 'active': return 'bg-blue-600'
      default: return 'bg-gray-600'
    }
  }

  const getEliteDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Legendary': return 'text-purple-400'
      case 'Elite': return 'text-yellow-400'
      case 'Advanced': return 'text-red-400'
      case 'Intermediate': return 'text-blue-400'
      case 'Beginner': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'text-purple-500'
      case 'Legendary': return 'text-yellow-500'
      case 'Elite': return 'text-blue-500'
      case 'Rare': return 'text-green-500'
      case 'Common': return 'text-gray-500'
      default: return 'text-white'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Obsidian': return Crown
      case 'Diamond': return Diamond
      case 'Platinum': return Star
      case 'Gold': return Award
      case 'Silver': return Trophy
      default: return Badge
    }
  }

  // Filter Functions
  const filteredCourses = eliteCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter
    const matchesDifficulty = difficultyFilter === 'all' || course.difficulty === difficultyFilter
    
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Advanced Elite Academy Header */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-3xl font-bold text-white flex items-center">
                    <Crown className="h-10 w-10 text-yellow-400 mr-4" />
                    Advanced Elite Arbitrage Academy & Intelligence Training Center
                  </CardTitle>
                  <p className="text-gray-300 mt-2 text-lg">
                    World&apos;s most exclusive arbitrage training platform with 150+ elite courses, legendary mentors, and guaranteed profit systems
                  </p>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-yellow-400">27,450</p>
                    <p className="text-sm text-gray-400">Elite Points</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-[#00d4aa]">€287,920</p>
                    <p className="text-sm text-gray-400">Training ROI</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">47</p>
                    <p className="text-sm text-gray-400">Courses Completed</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-400">Legend</p>
                    <p className="text-sm text-gray-400">Elite Rank</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Elite Academy Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Crown className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">150+</div>
                <div className="text-sm text-gray-400">Elite Courses</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Brain className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="text-sm text-gray-400">AI Certifications</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">12,847</div>
                <div className="text-sm text-gray-400">Elite Students</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Diamond className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">98.7%</div>
                <div className="text-sm text-gray-400">Success Rate</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Rocket className="h-8 w-8 text-red-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">+547%</div>
                <div className="text-sm text-gray-400">Avg Profit Increase</div>
              </CardContent>
            </Card>
          </div>

          {/* Elite Search & Filters */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-white flex items-center">
                <Search className="h-6 w-6 text-[#00d4aa] mr-3" />
                Elite Course Discovery & Intelligence Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Search Elite Courses</label>
                  <Input
                    placeholder="Search quantum arbitrage, neural trading..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category Filter</label>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Advanced Strategy">Advanced Strategy</SelectItem>
                      <SelectItem value="AI & Machine Learning">AI & Machine Learning</SelectItem>
                      <SelectItem value="Market Strategy">Market Strategy</SelectItem>
                      <SelectItem value="Cryptocurrency">Cryptocurrency</SelectItem>
                      <SelectItem value="Psychology">Psychology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Difficulty Level</label>
                  <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="All Levels" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="Legendary">Legendary</SelectItem>
                      <SelectItem value="Elite">Elite</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Elite Academy Main Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-white/10 border-white/20 rounded-lg w-full grid grid-cols-3">
              <TabsTrigger value="elite-courses" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Crown className="h-4 w-4 mr-2" />
                Elite Courses
              </TabsTrigger>
              <TabsTrigger value="elite-achievements" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Diamond className="h-4 w-4 mr-2" />
                Elite Achievements
              </TabsTrigger>
              <TabsTrigger value="masterclasses" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Rocket className="h-4 w-4 mr-2" />
                Masterclasses
              </TabsTrigger>
            </TabsList>

            <TabsContent value="elite-courses" className="mt-6">
              <div className="grid gap-6">
                {filteredCourses.map((course) => (
                  <Card key={course.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:border-[#00d4aa]/50 transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <Badge className={`${getEliteStatusColor(course.status)} text-white`}>
                              {course.status.replace('-', ' ').toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className={`border-white/20 ${getEliteDifficultyColor(course.difficulty)}`}>
                              {course.difficulty}
                            </Badge>
                            <Badge className="bg-blue-600 text-white">
                              {course.category}
                            </Badge>
                            {course.exclusiveContent && (
                              <Badge className="bg-purple-600 text-white">
                                <Crown className="h-3 w-3 mr-1" />
                                EXCLUSIVE
                              </Badge>
                            )}
                          </div>
                          
                          <h3 className="text-2xl font-bold text-white mb-2">{course.title}</h3>
                          <p className="text-gray-300 mb-4 text-lg">{course.description}</p>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="flex items-center text-sm text-gray-300">
                              <Clock className="h-4 w-4 mr-2 text-blue-400" />
                              <span><strong>{course.duration}</strong></span>
                            </div>
                            <div className="flex items-center text-sm text-gray-300">
                              <BookOpen className="h-4 w-4 mr-2 text-green-400" />
                              <span><strong>{course.lessons}</strong> lessons</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-300">
                              <Users className="h-4 w-4 mr-2 text-purple-400" />
                              <span><strong>{course.students.toLocaleString()}</strong> students</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-300">
                              <Star className="h-4 w-4 mr-2 text-yellow-400" />
                              <span><strong>{course.rating}</strong> rating</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-6 text-sm text-gray-300 mb-4">
                            <div className="flex items-center">
                              <GraduationCap className="h-4 w-4 mr-2 text-[#00d4aa]" />
                              <span><strong>{course.instructor}</strong></span>
                            </div>
                            <div className="flex items-center">
                              <TrendingUp className="h-4 w-4 mr-2 text-green-400" />
                              <span><strong>{course.profitIncrease}</strong> profit increase</span>
                            </div>
                            <div className="flex items-center">
                              <Shield className="h-4 w-4 mr-2 text-blue-400" />
                              <span><strong>{course.completionRate}%</strong> completion rate</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {course.tags.map((tag, index) => (
                              <Badge key={index} variant="outline" className="border-gray-600 text-gray-300">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="ml-6 text-center">
                          <div className="mb-4">
                            <div className="text-3xl font-bold text-[#00d4aa] mb-1">{course.progress}%</div>
                            <div className="text-sm text-gray-400">Progress</div>
                            <Progress value={course.progress} className="w-24 mt-2" />
                          </div>
                          
                          <div className="mb-4">
                            <div className="text-2xl font-bold text-yellow-400 mb-1">{course.price}</div>
                            <div className="text-sm text-gray-400">Course Price</div>
                          </div>

                          <div className="space-y-2">
                            {course.status === 'premium-locked' ? (
                              <Button className="bg-yellow-600 text-white hover:bg-yellow-700 w-full">
                                <Lock className="h-4 w-4 mr-2" />
                                Upgrade to Access
                              </Button>
                            ) : course.status === 'completed' ? (
                              <Button className="bg-green-600 text-white hover:bg-green-700 w-full">
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Review & Certificate
                              </Button>
                            ) : (
                              <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 w-full">
                                <PlayCircle className="h-4 w-4 mr-2" />
                                Continue Elite Training
                              </Button>
                            )}
                            
                            {course.liveTrading && (
                              <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10 w-full">
                                <Activity className="h-4 w-4 mr-2" />
                                Live Trading Session
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="elite-achievements" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {eliteAchievements.map((achievement) => {
                  const TierIcon = getTierIcon(achievement.tier)
                  return (
                    <Card key={achievement.id} className={`bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm ${
                      achievement.earned ? 'ring-2 ring-[#00d4aa]/50' : 'opacity-70'
                    }`}>
                      <CardContent className="p-6 text-center">
                        <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
                          achievement.earned ? 'bg-gradient-to-br from-[#00d4aa] to-purple-500' : 'bg-gray-700'
                        }`}>
                          <achievement.icon className={`h-10 w-10 ${
                            achievement.earned ? 'text-white' : 'text-gray-400'
                          }`} />
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
                        <p className="text-gray-300 text-sm mb-4">{achievement.description}</p>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center">
                            <TierIcon className="h-4 w-4 mr-1" />
                            <Badge className={`${getRarityColor(achievement.rarity)} bg-transparent border`}>
                              {achievement.rarity}
                            </Badge>
                          </div>
                          <div className="text-[#00d4aa] font-bold">
                            +{achievement.points.toLocaleString()} pts
                          </div>
                        </div>

                        {achievement.earned && (
                          <div className="space-y-2">
                            <div className="text-sm text-gray-300">
                              <span className="text-[#00d4aa]">Unlocked:</span> {achievement.unlockedDate}
                            </div>
                            <div className="text-sm text-purple-400">
                              <span className="text-white">Reward:</span> {achievement.exclusiveReward}
                            </div>
                            <div className="text-sm text-yellow-400">
                              <span className="text-white">Bonus:</span> {achievement.monetaryReward}
                            </div>
                            <Badge className="bg-purple-600 text-white">
                              Global Rank #{achievement.globalRank}
                            </Badge>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>

            <TabsContent value="masterclasses" className="mt-6">
              <div className="grid gap-6">
                {masterclassSessions.map((session) => (
                  <Card key={session.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Badge className={`${
                              session.status === 'upcoming' ? 'bg-blue-600' :
                              session.status === 'available' ? 'bg-[#00d4aa]' : 'bg-green-600'
                            } text-white`}>
                              {session.status.toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className="border-gray-600 text-purple-400">
                              {session.level}
                            </Badge>
                            <Badge variant="outline" className="border-gray-600 text-blue-400">
                              {session.category}
                            </Badge>
                          </div>
                          
                          <h3 className="text-xl font-bold text-white mb-2">{session.title}</h3>
                          <p className="text-gray-300 mb-3">with <strong>{session.instructor}</strong></p>
                          
                          <div className="flex items-center space-x-6 text-sm text-gray-300 mb-4">
                            <div className="flex items-center">
                              <Timer className="h-4 w-4 mr-2 text-blue-400" />
                              {session.duration}
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2 text-green-400" />
                              {session.attendees.toLocaleString()} attendees
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-2 text-purple-400" />
                              {new Date(session.date).toLocaleDateString()}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {session.tools.map((tool, index) => (
                              <Badge key={index} variant="outline" className="border-gray-600 text-gray-300">
                                {tool}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="ml-6 text-center">
                          <div className="mb-4">
                            <div className="text-2xl font-bold text-yellow-400">{session.price}</div>
                            <div className="text-sm text-gray-400">Session Price</div>
                          </div>
                          
                          {session.status === 'upcoming' ? (
                            <Button className="bg-blue-600 text-white hover:bg-blue-700">
                              <Calendar className="h-4 w-4 mr-2" />
                              Register Now
                            </Button>
                          ) : session.status === 'available' ? (
                            <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                              <PlayCircle className="h-4 w-4 mr-2" />
                              Join Live Session
                            </Button>
                          ) : (
                            <Button className="bg-green-600 text-white hover:bg-green-700">
                              <Eye className="h-4 w-4 mr-2" />
                              Watch Recording
                            </Button>
                          )}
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