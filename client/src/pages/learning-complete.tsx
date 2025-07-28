import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  GraduationCap, 
  BookOpen, 
  Trophy, 
  Star,
  Play,
  Clock,
  Users,
  CheckCircle,
  Award,
  Target
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface Course {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
  lessons: number;
  progress: number; // percentage
  difficulty: number; // 1-5 stars
  category: string;
  instructor: string;
  students: number;
  rating: number;
  completed: boolean;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  reward: string;
}

export default function Learning() {
  const [activeTab, setActiveTab] = useState('courses');
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  // Fetch learning data
  const { data: learningData, isLoading } = useQuery({
    queryKey: ['/api/learning', filterLevel, filterCategory],
    refetchInterval: 60000, // 1 minute refresh
  });

  // Enhanced mock courses data
  const mockCourses: Course[] = [
    {
      id: '1',
      title: 'Arbitrage Betting Fundamentals',
      description: 'Master the basics of arbitrage betting, from identifying opportunities to calculating stakes.',
      level: 'beginner',
      duration: 120,
      lessons: 8,
      progress: 100,
      difficulty: 2,
      category: 'Fundamentals',
      instructor: 'Dr. Sarah Thompson',
      students: 2847,
      rating: 4.9,
      completed: true
    },
    {
      id: '2',
      title: 'Advanced Stake Calculation',
      description: 'Learn sophisticated staking strategies including Kelly Criterion and bankroll management.',
      level: 'advanced',
      duration: 180,
      lessons: 12,
      progress: 67,
      difficulty: 4,
      category: 'Mathematics',
      instructor: 'Prof. Michael Chen',
      students: 1234,
      rating: 4.8,
      completed: false
    },
    {
      id: '3',
      title: 'Risk Management Strategies',
      description: 'Comprehensive guide to managing risk in arbitrage betting and protecting your bankroll.',
      level: 'intermediate',
      duration: 150,
      lessons: 10,
      progress: 23,
      difficulty: 3,
      category: 'Risk Management',
      instructor: 'Emma Rodriguez',
      students: 1876,
      rating: 4.7,
      completed: false
    },
    {
      id: '4',
      title: 'Market Analysis & Psychology',
      description: 'Understanding betting markets, odds movements, and the psychology behind profitable decisions.',
      level: 'intermediate',
      duration: 200,
      lessons: 15,
      progress: 0,
      difficulty: 3,
      category: 'Psychology',
      instructor: 'Dr. James Wilson',
      students: 956,
      rating: 4.6,
      completed: false
    }
  ];

  // Enhanced mock achievements data
  const mockAchievements: Achievement[] = [
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first arbitrage betting course',
      icon: '🎯',
      unlocked: true,
      progress: 1,
      maxProgress: 1,
      reward: '50 ARB tokens'
    },
    {
      id: '2',
      title: 'Knowledge Seeker',
      description: 'Complete 5 courses in the Learning Hub',
      icon: '📚',
      unlocked: false,
      progress: 1,
      maxProgress: 5,
      reward: '200 ARB tokens'
    },
    {
      id: '3',
      title: 'Expert Level',
      description: 'Complete all advanced courses',
      icon: '🏆',
      unlocked: false,
      progress: 0,
      maxProgress: 3,
      reward: '500 ARB tokens + Expert Badge'
    },
    {
      id: '4',
      title: 'Perfect Score',
      description: 'Achieve 100% in 3 courses',
      icon: '⭐',
      unlocked: false,
      progress: 1,
      maxProgress: 3,
      reward: '300 ARB tokens'
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'text-green-400 border-green-400';
      case 'intermediate': return 'text-yellow-400 border-yellow-400';
      case 'advanced': return 'text-red-400 border-red-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getDifficultyStars = (difficulty: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < difficulty ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
      />
    ));
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
      />
    ));
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <GraduationCap className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Learning Hub</CardTitle>
                  <p className="text-gray-300">Master arbitrage betting • Expert courses • Achievement system</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-blue-400 text-blue-400">
                  <BookOpen className="w-3 h-3 mr-1" />
                  4 COURSES
                </Badge>
                <Badge variant="outline" className="border-yellow-400 text-yellow-400">
                  <Trophy className="w-3 h-3 mr-1" />
                  1/4 ACHIEVEMENTS
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Courses Completed</p>
                  <p className="text-2xl font-bold text-green-400">1/4</p>
                  <p className="text-green-400 text-sm">25% completion rate</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Study Time</p>
                  <p className="text-2xl font-bold text-blue-400">12h 30m</p>
                  <p className="text-blue-400 text-sm">This month</p>
                </div>
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">ARB Tokens</p>
                  <p className="text-2xl font-bold text-yellow-400">250</p>
                  <p className="text-yellow-400 text-sm">From achievements</p>
                </div>
                <Award className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Current Level</p>
                  <p className="text-2xl font-bold text-purple-400">Novice</p>
                  <p className="text-purple-400 text-sm">Next: Intermediate</p>
                </div>
                <Target className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="courses" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Courses
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Achievements
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Progress
            </TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6">
            {/* Filters */}
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div>
                    <label className="text-white text-sm font-medium">Level:</label>
                    <select 
                      value={filterLevel} 
                      onChange={(e) => setFilterLevel(e.target.value)}
                      className="ml-2 bg-white/5 border border-white/10 text-white rounded px-3 py-1"
                    >
                      <option value="all">All Levels</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-white text-sm font-medium">Category:</label>
                    <select 
                      value={filterCategory} 
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="ml-2 bg-white/5 border border-white/10 text-white rounded px-3 py-1"
                    >
                      <option value="all">All Categories</option>
                      <option value="fundamentals">Fundamentals</option>
                      <option value="mathematics">Mathematics</option>
                      <option value="risk">Risk Management</option>
                      <option value="psychology">Psychology</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockCourses.map((course) => (
                <Card key={course.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-2">{course.title}</h3>
                        <p className="text-gray-300 text-sm mb-3">{course.description}</p>
                      </div>
                      {course.completed && (
                        <CheckCircle className="w-6 h-6 text-green-400 ml-2" />
                      )}
                    </div>

                    <div className="flex items-center space-x-4 mb-4">
                      <Badge variant="outline" className={getLevelColor(course.level)}>
                        {course.level.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className="border-blue-400 text-blue-400">
                        {course.category}
                      </Badge>
                      <div className="flex items-center">
                        {getDifficultyStars(course.difficulty)}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center">
                        <div className="text-sm text-gray-400">Duration</div>
                        <div className="text-white font-medium">{Math.floor(course.duration / 60)}h {course.duration % 60}m</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-gray-400">Lessons</div>
                        <div className="text-white font-medium">{course.lessons}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-400 text-sm">Progress</span>
                        <span className="text-white text-sm">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          {getRatingStars(course.rating)}
                        </div>
                        <span className="text-gray-400 text-sm">({course.rating})</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-400 text-sm">
                        <Users className="w-4 h-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-gray-400 text-sm">
                        Instructor: <span className="text-white">{course.instructor}</span>
                      </div>
                      <Button 
                        size="sm" 
                        className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
                      >
                        {course.progress > 0 ? (
                          <>
                            <Play className="w-4 h-4 mr-1" />
                            Continue
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-1" />
                            Start Course
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockAchievements.map((achievement) => (
                <Card key={achievement.id} className={`border rounded-xl shadow-lg backdrop-blur-sm transition-all ${
                  achievement.unlocked 
                    ? 'bg-green-500/10 border-green-400/20' 
                    : 'bg-white/5 border-white/10'
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="text-4xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h3 className={`text-lg font-semibold mb-2 ${
                          achievement.unlocked ? 'text-green-400' : 'text-white'
                        }`}>
                          {achievement.title}
                        </h3>
                        <p className="text-gray-300 text-sm mb-3">{achievement.description}</p>
                        
                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-400 text-sm">Progress</span>
                            <span className="text-white text-sm">
                              {achievement.progress}/{achievement.maxProgress}
                            </span>
                          </div>
                          <Progress 
                            value={(achievement.progress / achievement.maxProgress) * 100} 
                            className="h-2" 
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-yellow-400 text-sm font-medium">
                            Reward: {achievement.reward}
                          </span>
                          {achievement.unlocked && (
                            <Badge variant="outline" className="border-green-400 text-green-400">
                              UNLOCKED
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="progress">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Learning Progress Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">67%</div>
                    <div className="text-gray-300">Overall Progress</div>
                    <div className="text-gray-400 text-sm">Across all courses</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">12.5h</div>
                    <div className="text-gray-300">Study Time</div>
                    <div className="text-gray-400 text-sm">Total hours invested</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">250</div>
                    <div className="text-gray-300">ARB Tokens</div>
                    <div className="text-gray-400 text-sm">Earned from learning</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}