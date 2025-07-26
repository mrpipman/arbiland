import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Medal, Star, Award, Zap, Target, Users, Crown, Gift, DollarSign, TrendingUp, Calendar, Lock, Coins } from "lucide-react";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";
import { useToast } from "@/hooks/use-toast";

interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
  category: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  tokenReward: string;
  experienceReward: number;
  level: number;
  isActive: boolean;
}

interface UserBadge extends Badge {
  earnedAt: string;
  progress: number;
  isDisplayed: boolean;
}

interface Challenge {
  id: number;
  name: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly';
  tokenReward: string;
  experienceReward: number;
  startDate: string;
  endDate: string;
  progress: number;
  isCompleted: boolean;
}

interface TokenTransaction {
  id: number;
  type: string;
  amount: string;
  reason: string;
  createdAt: string;
}

interface UserStats {
  profile: {
    displayName: string;
    level: number;
    experiencePoints: number;
    tokensEarned: string;
    tokensStaked: string;
    tokensVested: string;
    referralCount: number;
    streakDays: number;
    longestStreak: number;
  };
  badges: UserBadge[];
  activeStakes: any[];
  recentTransactions: TokenTransaction[];
}

const rarityColors = {
  common: 'bg-gray-100 text-gray-800 border-gray-300',
  rare: 'bg-blue-100 text-blue-800 border-blue-300',
  epic: 'bg-purple-100 text-purple-800 border-purple-300',
  legendary: 'bg-yellow-100 text-yellow-800 border-yellow-300'
};

const iconMap: Record<string, any> = {
  'Trophy': Trophy, 
  'Medal': Medal, 
  'Star': Star, 
  'Award': Award, 
  'Zap': Zap, 
  'Target': Target, 
  'Users': Users, 
  'Crown': Crown, 
  'Gift': Gift, 
  'DollarSign': DollarSign, 
  'TrendingUp': TrendingUp, 
  'Calendar': Calendar, 
  'Lock': Lock, 
  'Coins': Coins
};

function BadgeCard({ badge, isEarned = false }: { badge: Badge | UserBadge, isEarned?: boolean }) {
  const IconComponent = iconMap[badge.icon] || Trophy;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      whileHover={{ scale: 1.02, y: -2 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Card className={`relative overflow-hidden ${isEarned ? 'border-2 border-green-300 bg-green-50' : 'border-2 border-gray-200'}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <motion.div
              animate={{ rotate: isHovered ? 10 : 0 }}
              transition={{ duration: 0.2 }}
              className={`p-2 rounded-lg ${isEarned ? 'bg-green-100' : 'bg-gray-100'}`}
            >
              <IconComponent className={`h-6 w-6 ${isEarned ? 'text-green-600' : 'text-gray-500'}`} />
            </motion.div>
            <Badge className={`${rarityColors[badge.rarity]} border`}>
              {badge.rarity}
            </Badge>
          </div>
          <CardTitle className="text-lg">{badge.name}</CardTitle>
          <CardDescription>{badge.description}</CardDescription>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-3">
            {/* Progress bar for unearned badges */}
            {!isEarned && 'progress' in badge && (
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{badge.progress}%</span>
                </div>
                <Progress value={badge.progress} className="h-2" />
              </div>
            )}

            {/* Rewards */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Coins className="h-4 w-4 text-yellow-500" />
                <span>{badge.tokenReward ? parseFloat(badge.tokenReward).toFixed(0) : '0'} tokens</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 text-blue-500" />
                <span>{badge.experienceReward} XP</span>
              </div>
            </div>

            {isEarned && 'earnedAt' in badge && (
              <div className="text-xs text-gray-500">
                Earned {new Date(badge.earnedAt).toLocaleDateString()}
              </div>
            )}
          </div>

          {!isEarned && (
            <motion.div
              className="absolute inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 0.7 : 0.5 }}
            >
              <Lock className="h-8 w-8 text-white" />
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ChallengeCard({ challenge }: { challenge: Challenge }) {
  console.log("Rendering ChallengeCard for:", challenge);
  const IconComponent = iconMap[challenge.type === 'daily' ? 'Calendar' : challenge.type === 'weekly' ? 'Target' : 'Crown'] || Target;
  const daysLeft = Math.ceil((new Date(challenge.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`${challenge.isCompleted ? 'border-green-300 bg-green-50' : 'border-blue-300 bg-blue-50'}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <IconComponent className="h-6 w-6 text-blue-600" />
              <div>
                <CardTitle className="text-base">{challenge.name}</CardTitle>
                <CardDescription>{challenge.description}</CardDescription>
              </div>
            </div>
            <Badge variant={challenge.isCompleted ? "default" : "secondary"}>
              {challenge.isCompleted ? "Completed" : `${daysLeft}d left`}
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{challenge.progress}%</span>
              </div>
              <Progress value={challenge.progress} className="h-2" />
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Coins className="h-4 w-4 text-yellow-500" />
                <span>{challenge.tokenReward ? parseFloat(challenge.tokenReward).toFixed(0) : '0'} tokens</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-4 w-4 text-blue-500" />
                <span>{challenge.experienceReward} XP</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function AchievementsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  console.log("AchievementsPage rendering...");

  // Fetch user gamification stats
  const { data: userStats, isLoading, error } = useQuery<UserStats>({
    queryKey: ['/api/gamification/stats'],
    enabled: true
  });

  console.log("userStats:", userStats);
  console.log("isLoading:", isLoading);
  console.log("error:", error);

  // Fetch available badges
  const { data: availableBadges } = useQuery<Badge[]>({
    queryKey: ['/api/gamification/badges'],
    enabled: true
  });

  // Fetch active challenges
  const { data: challenges } = useQuery<Challenge[]>({
    queryKey: ['/api/gamification/challenges'],
    enabled: true
  });

  // Claim vested tokens mutation
  const claimVestedMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/gamification/claim-vested', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error('Failed to claim vested tokens');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/gamification/stats'] });
      toast({ title: "Success", description: "Vested tokens claimed successfully!" });
    }
  });

  const nextLevelXP = userStats?.profile?.level ? (userStats.profile.level * 1000) : 1000;
  const currentLevelXP = userStats?.profile?.experiencePoints ? (userStats.profile.experiencePoints % 1000) : 0;
  const levelProgress = (currentLevelXP / 1000) * 100;

  console.log("About to render, isLoading:", isLoading, "userStats:", !!userStats);

  if (isLoading) {
    console.log("Rendering loading state");
    return (
      <div className="min-h-screen bg-gray-50">
        <AppHeader onMenuClick={() => setSidebarOpen(true)} />
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="flex-1 p-6">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-32 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  console.log("Rendering main component");
  
  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Achievements</h1>
                <p className="text-gray-600">Track your progress and earn rewards</p>
              </div>
              <Button
                onClick={() => claimVestedMutation.mutate()}
                disabled={claimVestedMutation.isPending}
                className="flex items-center space-x-2"
              >
                <Gift className="h-4 w-4" />
                <span>Claim Vested Tokens</span>
              </Button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Level</CardTitle>
                    <Crown className="h-4 w-4 text-yellow-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{userStats?.profile.level || 1}</div>
                    <div className="space-y-1 mt-2">
                      <Progress value={levelProgress} className="h-2" />
                      <p className="text-xs text-gray-500">
                        {currentLevelXP}/{1000} XP to next level
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Tokens Earned</CardTitle>
                    <Coins className="h-4 w-4 text-yellow-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {userStats?.profile?.tokensEarned ? parseFloat(userStats.profile.tokensEarned).toFixed(0) : '0'}
                    </div>
                    <p className="text-xs text-gray-500">
                      {userStats?.profile?.tokensStaked ? parseFloat(userStats.profile.tokensStaked).toFixed(0) : '0'} staked
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
                    <Medal className="h-4 w-4 text-blue-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{userStats?.badges.length || 0}</div>
                    <p className="text-xs text-gray-500">
                      {availableBadges ? availableBadges.length - (userStats?.badges.length || 0) : 0} available
                    </p>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Streak</CardTitle>
                    <Zap className="h-4 w-4 text-orange-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{userStats?.profile.streakDays || 0}</div>
                    <p className="text-xs text-gray-500">
                      Best: {userStats?.profile.longestStreak || 0} days
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="badges">Badges</TabsTrigger>
                <TabsTrigger value="challenges">Challenges</TabsTrigger>
                <TabsTrigger value="rewards">Rewards</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent Badges */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Medal className="h-5 w-5" />
                        <span>Recent Achievements</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {userStats?.badges.slice(0, 3).map((badge, index) => (
                          <motion.div
                            key={badge.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                          >
                            <div className={`p-2 rounded-lg bg-green-100`}>
                              {iconMap[badge.icon] && iconMap[badge.icon]({ className: "h-4 w-4 text-green-600" })}
                            </div>
                            <div>
                              <p className="font-medium">{badge.name}</p>
                              <p className="text-sm text-gray-500">{new Date(badge.earnedAt).toLocaleDateString()}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Token Transactions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5" />
                        <span>Recent Transactions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {userStats?.recentTransactions.slice(0, 5).map((tx, index) => (
                          <motion.div
                            key={tx.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div>
                              <p className="font-medium">{tx.reason}</p>
                              <p className="text-sm text-gray-500">{new Date(tx.createdAt).toLocaleDateString()}</p>
                            </div>
                            <span className={`font-bold ${tx.amount && parseFloat(tx.amount) > 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {tx.amount && parseFloat(tx.amount) > 0 ? '+' : ''}{tx.amount ? parseFloat(tx.amount).toFixed(2) : '0.00'}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="badges" className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Earned Badges</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                      {userStats?.badges.map((badge, index) => (
                        <motion.div
                          key={badge.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <BadgeCard badge={badge} isEarned={true} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  <h3 className="text-lg font-semibold mt-8">Available Badges</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                      {availableBadges?.filter(badge => 
                        !userStats?.badges.some(earned => earned.id === badge.id)
                      ).map((badge, index) => (
                        <motion.div
                          key={badge.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <BadgeCard badge={badge} isEarned={false} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="challenges" className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Active Challenges</h3>
                  <div className="space-y-4">
                    <AnimatePresence>
                      {challenges?.map((challenge, index) => (
                        <motion.div
                          key={challenge.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <ChallengeCard challenge={challenge} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="rewards" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Vesting Schedule</CardTitle>
                      <CardDescription>Tokens released over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span>Total Vested</span>
                          <span className="font-bold">
                            {userStats?.profile?.tokensVested ? parseFloat(userStats.profile.tokensVested).toFixed(2) : '0.00'} tokens
                          </span>
                        </div>
                        <Button 
                          onClick={() => claimVestedMutation.mutate()}
                          disabled={claimVestedMutation.isPending}
                          className="w-full"
                        >
                          Claim Available Tokens
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Referral Program</CardTitle>
                      <CardDescription>Earn tokens by referring friends</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span>Referrals Made</span>
                          <span className="font-bold">{userStats?.profile.referralCount || 0}</span>
                        </div>
                        <div className="text-sm text-gray-600">
                          Earn 50 tokens + 25 bonus tokens for each successful referral
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </main>
      </div>
    </div>
  );
}