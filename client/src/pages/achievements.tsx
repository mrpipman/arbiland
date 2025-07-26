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
          icon: '⚡',
          description: 'Place a bet within 30 seconds',
          category: 'speed',
          type: 'milestone' as const,
          rarity: 'rare' as const,
          points: 100,
          requirements: ['Place bet within 30 seconds'],
          reward: { type: 'feature' as const, value: 'Speed notifications' }
        },
        {
          id: '1',
          title: 'First Steps',
          unlockedAt: '2025-01-20T10:30:00Z',
          icon: '🎯',
          description: 'Complete your first arbitrage calculation',
          category: 'trading',
          type: 'milestone' as const,
          rarity: 'common' as const,
          points: 50,
          requirements: ['Complete first arbitrage calculation'],
          reward: { type: 'xp' as const, value: '50 XP' }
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
    })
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
    common: 'bg-gray-500/20 text-gray-300 border-gray-400/20',
    rare: 'bg-blue-500/20 text-blue-300 border-blue-400/20',
    epic: 'bg-purple-500/20 text-purple-300 border-purple-400/20',
    legendary: 'bg-yellow-500/20 text-yellow-300 border-yellow-400/20'
  };

  const filteredAchievements = achievementsData?.achievements?.filter(achievement => {
    if (selectedCategory !== 'all' && achievement.category !== selectedCategory) return false;
    return true;
  }) || [];

  const unlockedAchievements = filteredAchievements.filter(a => a.unlockedAt);
  const lockedAchievements = filteredAchievements.filter(a => !a.unlockedAt);

  return (
    <div className="pl-6 pt-6 space-y-6">
      {/* Header - OddsJam Style with White Border */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Achievements</h1>
          <p className="text-white">
            Track your trading progress and unlock exclusive rewards
          </p>
        </CardContent>
      </Card>

      {/* Stats Overview - OddsJam Style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">Unlocked</p>
                <p className="text-2xl font-bold text-[#00d4aa]">
                  {userStats?.unlockedCount || 0}
                </p>
                <p className="text-xs text-gray-400">
                  of {achievementsData?.achievements?.length || 0} total
                </p>
              </div>
              <Trophy className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">Total Points</p>
                <p className="text-2xl font-bold text-[#00d4aa]">
                  {userStats?.totalPoints || 0}
                </p>
              </div>
              <Star className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">Current Title</p>
                <p className="text-lg font-bold text-yellow-400">
                  {userStats?.currentTitle || 'Novice'}
                </p>
              </div>
              <Medal className="w-8 h-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">Next Title</p>
                <p className="text-sm font-medium text-purple-400">
                  {userStats?.nextTitle || 'Skilled Trader'}
                </p>
                <div className="mt-2">
                  <Progress 
                    value={(userStats?.totalPoints || 0) / ((userStats?.totalPoints || 0) + (userStats?.pointsToNextTitle || 350)) * 100} 
                    className="h-2" 
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    {userStats?.pointsToNextTitle || 350} points to go
                  </p>
                </div>
              </div>
              <Crown className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="achievements" className="space-y-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <TabsList className="grid w-full grid-cols-3 bg-white/5">
              <TabsTrigger 
                value="achievements" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white text-gray-300"
              >
                All Achievements
              </TabsTrigger>
              <TabsTrigger 
                value="progress" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white text-gray-300"
              >
                Progress
              </TabsTrigger>
              <TabsTrigger 
                value="leaderboard" 
                className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white text-gray-300"
              >
                Leaderboard
              </TabsTrigger>
            </TabsList>
          </CardContent>
        </Card>

        <TabsContent value="achievements" className="space-y-6">
          {/* Category Filters */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Filter by Category</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 ${
                      selectedCategory === category.id 
                        ? 'bg-[#00d4aa] text-white hover:bg-[#00d4aa]/90' 
                        : 'border-white/20 text-white hover:bg-white/10'
                    }`}
                  >
                    <category.icon className="w-4 h-4" />
                    {category.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Unlocked Achievements */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#00d4aa]">
              Unlocked ({unlockedAchievements.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {unlockedAchievements.map(achievement => (
                <Card key={achievement.id} className="bg-green-500/10 border-2 border-green-400/20 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{achievement.icon}</div>
                        <div>
                          <CardTitle className="text-base text-white">{achievement.title}</CardTitle>
                          <Badge className={`${rarityColors[achievement.rarity]} text-xs`}>
                            {achievement.rarity}
                          </Badge>
                        </div>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription className="text-gray-300">{achievement.description}</CardDescription>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#00d4aa]">
                        +{achievement.points} points
                      </span>
                      <span className="text-gray-400">
                        {achievement.unlockedAt ? new Date(achievement.unlockedAt).toLocaleDateString() : 'Unknown'}
                      </span>
                    </div>
                    {achievement.reward && (
                      <div className="flex items-center gap-2 text-sm">
                        <Gift className="w-4 h-4 text-yellow-400" />
                        <span className="text-yellow-300">{achievement.reward.value}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Locked Achievements */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-400">
              Locked ({lockedAchievements.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lockedAchievements.map(achievement => (
                <Card key={achievement.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm opacity-60">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl grayscale">{achievement.icon}</div>
                        <div>
                          <CardTitle className="text-base text-gray-400">{achievement.title}</CardTitle>
                          <Badge className={`${rarityColors[achievement.rarity]} text-xs`}>
                            {achievement.rarity}
                          </Badge>
                        </div>
                      </div>
                      <Lock className="w-5 h-5 text-gray-500" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardDescription className="text-gray-500">
                      {achievement.description}
                    </CardDescription>
                    
                    {/* Progress Bar */}
                    {achievement.progress && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-400">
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
                      <p className="text-xs font-medium text-gray-400">Requirements:</p>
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
                      <span className="font-medium text-gray-400">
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
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Category Progress</CardTitle>
                <CardDescription className="text-gray-300">Your achievement progress by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(userStats?.categoryProgress || {}).map(([category, progress]) => {
                    const categoryInfo = categories.find(c => c.id === category);
                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {categoryInfo && <categoryInfo.icon className="w-4 h-4 text-gray-300" />}
                            <span className="font-medium capitalize text-white">{category}</span>
                          </div>
                          <span className="text-sm text-gray-300">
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
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Recent Unlocks</CardTitle>
                <CardDescription className="text-gray-300">Your latest achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userStats?.recentUnlocks?.map(unlock => (
                    <div key={unlock.id} className="flex items-center gap-4 p-4 bg-green-500/10 border border-green-400/20 rounded-lg backdrop-blur-sm">
                      <div className="text-2xl">{unlock.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-medium text-white">{unlock.title}</h4>
                        <p className="text-sm text-gray-300">
                          Unlocked on {unlock.unlockedAt ? new Date(unlock.unlockedAt).toLocaleDateString() : 'Unknown'}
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
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Achievement Leaderboard</CardTitle>
              <CardDescription className="text-gray-300">Top traders by achievement points</CardDescription>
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
                      user.name === 'You' ? 'bg-[#00d4aa]/20 border-2 border-[#00d4aa]/50' : 'bg-white/10'
                    } backdrop-blur-sm`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        user.rank === 1 ? 'bg-yellow-400 text-black' :
                        user.rank === 2 ? 'bg-gray-300 text-black' :
                        user.rank === 3 ? 'bg-orange-400 text-black' :
                        'bg-gray-500 text-white'
                      }`}>
                        {user.rank}
                      </div>
                      <div>
                        <p className={`font-medium ${user.name === 'You' ? 'text-[#00d4aa]' : 'text-white'}`}>
                          {user.name}
                        </p>
                        <p className="text-sm text-gray-300">{user.title}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">{user.points.toLocaleString()}</p>
                      <p className="text-sm text-gray-400">points</p>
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