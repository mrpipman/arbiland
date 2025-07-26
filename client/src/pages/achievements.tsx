import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Trophy, 
  Target, 
  Zap, 
  Crown, 
  Star, 
  TrendingUp, 
  Clock, 
  Users, 
  Award,
  Medal,
  Gift,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Achievement {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'progress' | 'milestone' | 'streak' | 'social' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  icon: string;
  points: number;
  unlockedAt?: string;
  progress?: {
    current: number;
    total: number;
  };
  requirements: string[];
  reward?: {
    type: 'xp' | 'feature' | 'badge' | 'title';
    value: string;
  };
}

interface UserAchievements {
  unlockedCount: number;
  totalPoints: number;
  currentTitle: string;
  nextTitle: string;
  pointsToNextTitle: number;
  recentUnlocks: Achievement[];
  categoryProgress: Record<string, { unlocked: number; total: number }>;
}

export default function AchievementsPage() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fetch achievements data
  const { data: achievementsData } = useQuery({
    queryKey: ['/api/achievements'],
    queryFn: () => ({
      achievements: [
        {
          id: '1',
          title: 'First Steps',
          description: 'Complete your first arbitrage calculation',
          category: 'trading',
          type: 'milestone' as const,
          rarity: 'common' as const,
          icon: '🎯',
          points: 50,
          unlockedAt: '2025-01-20T10:30:00Z',
          requirements: ['Complete first arbitrage calculation'],
          reward: { type: 'xp' as const, value: '50 XP' }
        },
        {
          id: '2',
          title: 'Quick Draw',
          description: 'Place a bet within 30 seconds of opportunity detection',
          category: 'speed',
          type: 'milestone' as const,
          rarity: 'rare' as const,
          icon: '⚡',
          points: 100,
          unlockedAt: '2025-01-22T14:15:00Z',
          requirements: ['Place bet within 30 seconds'],
          reward: { type: 'feature' as const, value: 'Speed notifications' }
        },
        {
          id: '3',
          title: 'Profit Hunter',
          description: 'Find opportunities with 5%+ profit margin',
          category: 'trading',
          type: 'progress' as const,
          rarity: 'rare' as const,
          icon: '💰',
          points: 150,
          progress: { current: 7, total: 10 },
          requirements: ['Find 10 opportunities with 5%+ margin'],
          reward: { type: 'title' as const, value: 'Profit Hunter' }
        },
        {
          id: '4',
          title: 'Learning Enthusiast',
          description: 'Complete 3 learning modules',
          category: 'learning',
          type: 'progress' as const,
          rarity: 'common' as const,
          icon: '📚',
          points: 75,
          progress: { current: 1, total: 3 },
          requirements: ['Complete 3 learning modules'],
          reward: { type: 'xp' as const, value: '75 XP' }
        },
        {
          id: '5',
          title: 'Streak Master',
          description: 'Maintain a 7-day trading streak',
          category: 'consistency',
          type: 'streak' as const,
          rarity: 'epic' as const,
          icon: '🔥',
          points: 200,
          progress: { current: 3, total: 7 },
          requirements: ['Trade for 7 consecutive days'],
          reward: { type: 'badge' as const, value: 'Streak Master Badge' }
        },
        {
          id: '6',
          title: 'Community Helper',
          description: 'Help 5 other traders in the community forum',
          category: 'social',
          type: 'social' as const,
          rarity: 'rare' as const,
          icon: '🤝',
          points: 125,
          progress: { current: 2, total: 5 },
          requirements: ['Help 5 traders in forum'],
          reward: { type: 'title' as const, value: 'Community Helper' }
        },
        {
          id: '7',
          title: 'Risk Manager',
          description: 'Use Kelly Criterion for 20 consecutive bets',
          category: 'strategy',
          type: 'progress' as const,
          rarity: 'epic' as const,
          icon: '🛡️',
          points: 250,
          progress: { current: 12, total: 20 },
          requirements: ['Use Kelly Criterion for 20 bets'],
          reward: { type: 'feature' as const, value: 'Advanced risk tools' }
        },
        {
          id: '8',
          title: 'Multi-Sport Expert',
          description: 'Place successful arbitrage bets in 5 different sports',
          category: 'trading',
          type: 'progress' as const,
          rarity: 'epic' as const,
          icon: '🏆',
          points: 300,
          progress: { current: 2, total: 5 },
          requirements: ['Trade in 5 different sports'],
          reward: { type: 'title' as const, value: 'Multi-Sport Expert' }
        },
        {
          id: '9',
          title: 'Perfect Month',
          description: 'Achieve positive ROI for an entire month',
          category: 'performance',
          type: 'milestone' as const,
          rarity: 'legendary' as const,
          icon: '👑',
          points: 500,
          requirements: ['Positive ROI for 30 days'],
          reward: { type: 'title' as const, value: 'Trading Royalty' }
        },
        {
          id: '10',
          title: 'High Roller',
          description: 'Place a single bet worth over €1000',
          category: 'trading',
          type: 'milestone' as const,
          rarity: 'legendary' as const,
          icon: '💎',
          points: 400,
          requirements: ['Place bet > €1000'],
          reward: { type: 'feature' as const, value: 'VIP support access' }
        }
      ] as Achievement[]
    })
  });

  // Fetch user achievements stats
  const { data: userStats } = useQuery({
    queryKey: ['/api/user/achievements-stats'],
    queryFn: () => ({
      unlockedCount: 2,
      totalPoints: 150,
      currentTitle: 'Novice Trader',
      nextTitle: 'Skilled Trader',
      pointsToNextTitle: 350,
      recentUnlocks: [
        {
          id: '2',
          title: 'Quick Draw',
          unlockedAt: '2025-01-22T14:15:00Z',
          icon: '⚡'
        },
        {
          id: '1',
          title: 'First Steps',
          unlockedAt: '2025-01-20T10:30:00Z',
          icon: '🎯'
        }
      ],
      categoryProgress: {
        trading: { unlocked: 1, total: 4 },
        speed: { unlocked: 1, total: 1 },
        learning: { unlocked: 0, total: 1 },
        consistency: { unlocked: 0, total: 1 },
        social: { unlocked: 0, total: 1 },
        strategy: { unlocked: 0, total: 1 },
        performance: { unlocked: 0, total: 1 }
      }
    } as UserAchievements)
  });

  const categories = [
    { id: 'all', name: 'All Categories', icon: Trophy },
    { id: 'trading', name: 'Trading', icon: TrendingUp },
    { id: 'speed', name: 'Speed', icon: Zap },
    { id: 'learning', name: 'Learning', icon: Target },
    { id: 'consistency', name: 'Consistency', icon: Clock },
    { id: 'social', name: 'Social', icon: Users },
    { id: 'strategy', name: 'Strategy', icon: Award },
    { id: 'performance', name: 'Performance', icon: Crown }
  ];

  const rarityColors = {
    common: 'bg-gray-100 text-gray-800 border-gray-200',
    rare: 'bg-blue-100 text-blue-800 border-blue-200',
    epic: 'bg-purple-100 text-purple-800 border-purple-200',
    legendary: 'bg-yellow-100 text-yellow-800 border-yellow-200'
  };

  const filteredAchievements = achievementsData?.achievements?.filter(achievement => {
    if (selectedCategory !== 'all' && achievement.category !== selectedCategory) return false;
    return true;
  }) || [];

  const unlockedAchievements = filteredAchievements.filter(a => a.unlockedAt);
  const lockedAchievements = filteredAchievements.filter(a => !a.unlockedAt);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Achievements</h1>
        <p className="text-gray-600">
          Track your trading progress and unlock exclusive rewards
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Unlocked</p>
                <p className="text-2xl font-bold text-primary-600">
                  {userStats?.unlockedCount || 0}
                </p>
                <p className="text-xs text-gray-500">
                  of {achievementsData?.achievements?.length || 0} total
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
                <p className="text-sm font-medium text-gray-600">Total Points</p>
                <p className="text-2xl font-bold text-success-600">
                  {userStats?.totalPoints || 0}
                </p>
              </div>
              <Star className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Current Title</p>
                <p className="text-lg font-bold text-warning-600">
                  {userStats?.currentTitle || 'Novice'}
                </p>
              </div>
              <Medal className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Next Title</p>
                <p className="text-sm font-medium text-purple-600">
                  {userStats?.nextTitle || 'Skilled Trader'}
                </p>
                <div className="mt-2">
                  <Progress 
                    value={(userStats?.totalPoints || 0) / ((userStats?.totalPoints || 0) + (userStats?.pointsToNextTitle || 350)) * 100} 
                    className="h-2" 
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {userStats?.pointsToNextTitle || 350} points to go
                  </p>
                </div>
              </div>
              <Crown className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="achievements" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="achievements">All Achievements</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        <TabsContent value="achievements" className="space-y-6">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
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

          {/* Unlocked Achievements */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-success-600">
              Unlocked ({unlockedAchievements.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {unlockedAchievements.map(achievement => (
                <Card key={achievement.id} className="border-success-200 bg-success-50">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div>
                          <CardTitle className="text-base">{achievement.title}</CardTitle>
                          <Badge className={`${rarityColors[achievement.rarity]} text-xs`}>
                            {achievement.rarity}
                          </Badge>
                        </div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-success-500" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription>{achievement.description}</CardDescription>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-success-600">
                        +{achievement.points} points
                      </span>
                      <span className="text-gray-500">
                        {new Date(achievement.unlockedAt!).toLocaleDateString()}
                      </span>
                    </div>
                    {achievement.reward && (
                      <div className="flex items-center gap-2 text-sm">
                        <Gift className="w-4 h-4 text-warning-500" />
                        <span className="text-warning-600">{achievement.reward.value}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Locked Achievements */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-600">
              Locked ({lockedAchievements.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lockedAchievements.map(achievement => (
                <Card key={achievement.id} className="border-gray-200 bg-gray-50 opacity-80">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl grayscale">{achievement.icon}</div>
                        <div>
                          <CardTitle className="text-base text-gray-600">{achievement.title}</CardTitle>
                          <Badge className={`${rarityColors[achievement.rarity]} text-xs`}>
                            {achievement.rarity}
                          </Badge>
                        </div>
                      </div>
                      <Lock className="w-5 h-5 text-gray-400" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription className="text-gray-500">
                      {achievement.description}
                    </CardDescription>
                    
                    {/* Progress Bar */}
                    {achievement.progress && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{achievement.progress.current}/{achievement.progress.total}</span>
                        </div>
                        <Progress 
                          value={(achievement.progress.current / achievement.progress.total) * 100} 
                          className="h-2" 
                        />
                      </div>
                    )}

                    {/* Requirements */}
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-600">Requirements:</p>
                      <ul className="text-xs text-gray-500 space-y-1">
                        {achievement.requirements.map((req, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1 h-1 bg-gray-400 rounded-full" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-600">
                        +{achievement.points} points
                      </span>
                      {achievement.reward && (
                        <div className="flex items-center gap-2 text-sm">
                          <Gift className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-500">{achievement.reward.value}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="progress" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Category Progress</CardTitle>
                <CardDescription>Your achievement progress by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(userStats?.categoryProgress || {}).map(([category, progress]) => {
                    const categoryInfo = categories.find(c => c.id === category);
                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {categoryInfo && <categoryInfo.icon className="w-4 h-4" />}
                            <span className="font-medium capitalize">{category}</span>
                          </div>
                          <span className="text-sm text-gray-600">
                            {progress.unlocked}/{progress.total}
                          </span>
                        </div>
                        <Progress value={(progress.unlocked / progress.total) * 100} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent Unlocks */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Unlocks</CardTitle>
                <CardDescription>Your latest achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userStats?.recentUnlocks?.map(unlock => (
                    <div key={unlock.id} className="flex items-center gap-4 p-4 bg-success-50 rounded-lg">
                      <div className="text-2xl">{unlock.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-medium">{unlock.title}</h4>
                        <p className="text-sm text-gray-600">
                          Unlocked on {new Date(unlock.unlockedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Achievement Leaderboard</CardTitle>
              <CardDescription>Top traders by achievement points</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { rank: 1, name: 'TraderPro92', points: 2850, title: 'Legendary Master' },
                  { rank: 2, name: 'ArbiKing', points: 2340, title: 'Elite Trader' },
                  { rank: 3, name: 'QuickBets', points: 1890, title: 'Expert Analyst' },
                  { rank: 4, name: 'You', points: userStats?.totalPoints || 150, title: userStats?.currentTitle || 'Novice Trader' },
                  { rank: 5, name: 'StakeWise', points: 1456, title: 'Advanced Trader' }
                ].map(user => (
                  <div 
                    key={user.rank} 
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      user.name === 'You' ? 'bg-primary-50 border border-primary-200' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        user.rank === 1 ? 'bg-yellow-500 text-white' :
                        user.rank === 2 ? 'bg-gray-400 text-white' :
                        user.rank === 3 ? 'bg-orange-500 text-white' :
                        'bg-gray-200 text-gray-700'
                      }`}>
                        {user.rank}
                      </div>
                      <div>
                        <p className={`font-medium ${user.name === 'You' ? 'text-primary-700' : ''}`}>
                          {user.name}
                        </p>
                        <p className="text-sm text-gray-600">{user.title}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{user.points.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">points</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}