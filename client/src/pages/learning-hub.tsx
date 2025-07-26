import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  BookOpen, 
  Trophy, 
  Clock, 
  CheckCircle2, 
  Play, 
  FileText, 
  BarChart3,
  Brain,
  Target,
  Users,
  Star,
  Award,
  Video,
  GraduationCap
} from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useTranslation } from 'react-i18next';

interface LearningModule {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  duration: number; // minutes
  lessons: number;
  completed: boolean;
  progress: number;
  rating: number;
  enrolledUsers: number;
  prerequisites?: string[];
  skills: string[];
  hasVideo?: boolean;
  isCertification?: boolean;
  videoSources?: Array<{
    title: string;
    duration: string;
    thumbnail: string;
    completed: boolean;
  }>;
  examDetails?: {
    questions: number;
    passingScore: number;
    attempts: number;
    timeLimit: number;
    certificateTemplate: string;
  };
}

interface UserProgress {
  totalModulesCompleted: number;
  totalTimeSpent: number; // minutes
  currentStreak: number;
  skillLevel: string;
  certificatesEarned: number;
  totalXP: number;
  rank: number;
  recentAchievements: Array<{
    id: string;
    title: string;
    earnedAt: string;
    icon: string;
  }>;
}

export default function LearningHub() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  // Fetch learning modules
  const { data: modulesData } = useQuery({
    queryKey: ['/api/learning-modules'],
    queryFn: () => ({
      modules: [
        {
          id: '1',
          title: 'Arbitrage Fundamentals',
          description: 'Learn the basics of sports betting arbitrage, including how to identify opportunities and calculate stakes.',
          category: 'basics',
          difficulty: 'beginner' as const,
          duration: 45,
          lessons: 8,
          completed: true,
          progress: 100,
          rating: 4.8,
          enrolledUsers: 1247,
          skills: ['Basic Arbitrage', 'Stake Calculation', 'Risk Management']
        },
        {
          id: '2',
          title: 'Advanced Kelly Criterion',
          description: 'Master the Kelly Criterion for optimal stake sizing and bankroll management in arbitrage betting.',
          category: 'strategy',
          difficulty: 'advanced' as const,
          duration: 90,
          lessons: 12,
          completed: false,
          progress: 65,
          rating: 4.9,
          enrolledUsers: 834,
          prerequisites: ['Arbitrage Fundamentals'],
          skills: ['Kelly Criterion', 'Bankroll Management', 'Risk Assessment']
        },
        {
          id: '3',
          title: 'ML-Powered Predictions',
          description: 'Understand how machine learning models predict true probabilities and enhance arbitrage detection.',
          category: 'technology',
          difficulty: 'intermediate' as const,
          duration: 75,
          lessons: 10,
          completed: false,
          progress: 0,
          rating: 4.7,
          enrolledUsers: 612,
          prerequisites: ['Arbitrage Fundamentals'],
          skills: ['Machine Learning', 'Statistical Analysis', 'Prediction Models']
        },
        {
          id: '4',
          title: 'Video Masterclass: Live Trading',
          description: 'Watch professional traders execute live arbitrage opportunities in real-time.',
          category: 'advanced',
          difficulty: 'advanced' as const,
          duration: 120,
          lessons: 6,
          completed: false,
          progress: 0,
          rating: 4.9,
          enrolledUsers: 423,
          prerequisites: ['Kelly Criterion', 'ML-Powered Predictions'],
          skills: ['Live Trading', 'Quick Decision Making', 'Market Analysis'],
          hasVideo: true,
          videoSources: [
            {
              title: 'Session 1: Morning Market Analysis',
              duration: '18:32',
              thumbnail: '/videos/session1-thumb.jpg',
              completed: false
            },
            {
              title: 'Session 2: Execution Under Pressure',
              duration: '22:15',
              thumbnail: '/videos/session2-thumb.jpg',
              completed: false
            }
          ]
        },
        {
          id: '5',
          title: 'Certification Exam: Pro Arbitrage Trader',
          description: 'Comprehensive exam covering all aspects of professional arbitrage trading. Earn your certification.',
          category: 'certification',
          difficulty: 'expert' as const,
          duration: 90,
          lessons: 1,
          completed: false,
          progress: 0,
          rating: 4.8,
          enrolledUsers: 156,
          prerequisites: ['Advanced Kelly Criterion', 'Video Masterclass: Live Trading'],
          skills: ['Professional Trading', 'Risk Management', 'Advanced Analytics'],
          isCertification: true,
          examDetails: {
            questions: 75,
            passingScore: 85,
            attempts: 3,
            timeLimit: 90,
            certificateTemplate: 'pro-trader-cert.pdf'
          }
        },
        {
          id: '6',
          title: 'Case Studies: Million Dollar Opportunities',
          description: 'Analyze real case studies of major arbitrage opportunities and learn from professional trading decisions.',
          category: 'strategy',
          difficulty: 'intermediate' as const,
          duration: 75,
          lessons: 10,
          completed: false,
          progress: 20,
          rating: 4.7,
          enrolledUsers: 612,
          skills: ['Machine Learning', 'Data Analysis', 'Probability Theory']
        },
        {
          id: '4',
          title: 'Multi-Market Dutch Betting',
          description: 'Advanced techniques for dutching across multiple markets and outcomes for guaranteed profits.',
          category: 'strategy',
          difficulty: 'advanced' as const,
          duration: 60,
          lessons: 9,
          completed: false,
          progress: 0,
          rating: 4.6,
          enrolledUsers: 456,
          prerequisites: ['Arbitrage Fundamentals'],
          skills: ['Dutch Betting', 'Multi-Market Analysis', 'Complex Stakes']
        },
        {
          id: '5',
          title: 'Live Betting Strategies',
          description: 'Real-time arbitrage techniques for live betting markets with dynamic odds.',
          category: 'live-betting',
          difficulty: 'intermediate' as const,
          duration: 55,
          lessons: 7,
          completed: false,
          progress: 0,
          rating: 4.5,
          enrolledUsers: 789,
          skills: ['Live Betting', 'Speed Trading', 'Market Timing']
        },
        {
          id: '6',
          title: 'Regulatory Compliance',
          description: 'Navigate legal requirements and tax implications in different jurisdictions.',
          category: 'compliance',
          difficulty: 'beginner' as const,
          duration: 40,
          lessons: 6,
          completed: false,
          progress: 0,
          rating: 4.4,
          enrolledUsers: 923,
          skills: ['Legal Compliance', 'Tax Planning', 'Jurisdiction Analysis']
        }
      ] as LearningModule[]
    })
  });

  // Fetch user progress
  const { data: progressData } = useQuery({
    queryKey: ['/api/user/learning-progress'],
    queryFn: () => ({
      totalModulesCompleted: 1,
      totalTimeSpent: 45,
      currentStreak: 3,
      skillLevel: 'Intermediate Trader',
      certificatesEarned: 1,
      totalXP: 1250,
      rank: 147,
      recentAchievements: [
        {
          id: '1',
          title: 'First Module Complete',
          earnedAt: '2025-01-20T10:30:00Z',
          icon: '🎯'
        },
        {
          id: '2',
          title: '3-Day Streak',
          earnedAt: '2025-01-22T14:15:00Z',
          icon: '🔥'
        }
      ]
    } as UserProgress)
  });

  // Fetch learning stats
  const { data: statsData } = useQuery({
    queryKey: ['/api/user/learning-stats'],
    queryFn: () => ({
      weeklyMinutes: [45, 0, 30, 60, 0, 15, 0],
      skillProgress: {
        'Basic Arbitrage': 100,
        'Stake Calculation': 100,
        'Risk Management': 80,
        'Kelly Criterion': 65,
        'Bankroll Management': 50,
        'Machine Learning': 20
      },
      learningGoals: {
        weeklyMinutes: 120,
        monthlyModules: 2,
        skillMastery: 3
      }
    })
  });

  const categories = [
    { id: 'all', name: 'All Categories', icon: BookOpen },
    { id: 'basics', name: 'Basics', icon: Target },
    { id: 'strategy', name: 'Strategy', icon: Brain },
    { id: 'technology', name: 'Technology', icon: BarChart3 },
    { id: 'live-betting', name: 'Live Betting', icon: Clock },
    { id: 'compliance', name: 'Compliance', icon: FileText }
  ];

  const difficulties = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner', color: 'bg-green-100 text-green-800' },
    { id: 'intermediate', name: 'Intermediate', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'advanced', name: 'Advanced', color: 'bg-red-100 text-red-800' }
  ];

  const filteredModules = modulesData?.modules?.filter(module => {
    if (selectedCategory !== 'all' && module.category !== selectedCategory) return false;
    if (selectedDifficulty !== 'all' && module.difficulty !== selectedDifficulty) return false;
    return true;
  }) || [];

  const getDifficultyColor = (difficulty: string) => {
    const difficultyObj = difficulties.find(d => d.id === difficulty);
    return difficultyObj?.color || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Learning Hub</h1>
        <p className="text-gray-600">
          Master arbitrage trading with our comprehensive courses and ML-powered modules
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Modules Completed</p>
                <p className="text-2xl font-bold text-primary-600">
                  {progressData?.totalModulesCompleted || 0}
                </p>
              </div>
              <Trophy className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Learning Time</p>
                <p className="text-2xl font-bold text-success-600">
                  {progressData?.totalTimeSpent || 0}m
                </p>
              </div>
              <Clock className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Current Streak</p>
                <p className="text-2xl font-bold text-warning-600">
                  {progressData?.currentStreak || 0} days
                </p>
              </div>
              <Star className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Global Rank</p>
                <p className="text-2xl font-bold text-purple-600">
                  #{progressData?.rank || 0}
                </p>
              </div>
              <Award className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="courses" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="progress">My Progress</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="flex gap-2">
              {categories.map(category => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center gap-2"
                >
                  <category.icon className="w-4 h-4" />
                  {category.name}
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              {difficulties.map(difficulty => (
                <Button
                  key={difficulty.id}
                  variant={selectedDifficulty === difficulty.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty(difficulty.id)}
                >
                  {difficulty.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map(module => (
              <Card key={module.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge className={getDifficultyColor(module.difficulty)}>
                          {module.difficulty}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock className="w-4 h-4 mr-1" />
                          {module.duration}m
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <BookOpen className="w-4 h-4 mr-1" />
                          {module.lessons} lessons
                        </div>
                      </div>
                    </div>
                    {module.completed && (
                      <CheckCircle2 className="w-5 h-5 text-success-500" />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription>{module.description}</CardDescription>
                  
                  {/* Progress */}
                  {module.progress > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{module.progress}%</span>
                      </div>
                      <Progress value={module.progress} className="h-2" />
                    </div>
                  )}

                  {/* Skills */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Skills you'll learn:</p>
                    <div className="flex flex-wrap gap-1">
                      {module.skills.map(skill => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {module.rating}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {module.enrolledUsers.toLocaleString()}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button className="w-full" variant={module.progress > 0 ? "outline" : "default"}>
                    <Play className="w-4 h-4 mr-2" />
                    {module.completed ? 'Review' : module.progress > 0 ? 'Continue' : 'Start Course'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="progress" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Learning Activity</CardTitle>
                <CardDescription>Minutes spent learning this week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                    <div key={day} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{day}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary-500 h-2 rounded-full"
                            style={{ width: `${(statsData?.weeklyMinutes[index] || 0) / 60 * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 w-8">
                          {statsData?.weeklyMinutes[index] || 0}m
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skill Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Skill Mastery</CardTitle>
                <CardDescription>Your progress in key trading skills</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(statsData?.skillProgress || {}).map(([skill, progress]) => (
                    <div key={skill} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{skill}</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Recent Achievements */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recent Achievements</CardTitle>
                <CardDescription>Your latest learning milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {progressData?.recentAchievements?.map(achievement => (
                    <div key={achievement.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-medium">{achievement.title}</h4>
                        <p className="text-sm text-gray-600">
                          Earned on {new Date(achievement.earnedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Goals */}
            <Card>
              <CardHeader>
                <CardTitle>Learning Goals</CardTitle>
                <CardDescription>Your targets for this month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Weekly Minutes</span>
                    <span>45/{statsData?.learningGoals.weeklyMinutes || 120}</span>
                  </div>
                  <Progress value={45 / (statsData?.learningGoals.weeklyMinutes || 120) * 100} />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Monthly Modules</span>
                    <span>1/{statsData?.learningGoals.monthlyModules || 2}</span>
                  </div>
                  <Progress value={50} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Skill Mastery</span>
                    <span>2/{statsData?.learningGoals.skillMastery || 3}</span>
                  </div>
                  <Progress value={66} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}