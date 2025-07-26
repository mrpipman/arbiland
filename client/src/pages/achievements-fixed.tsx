import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, Coins, Target, Zap, Users, TrendingUp, Award, Gift, Crown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";

// Safe number parsing utilities
const safeParseFloat = (value: any, fallback = 0): number => {
  if (value == null) return fallback;
  const parsed = typeof value === 'string' ? parseFloat(value) : Number(value);
  return isNaN(parsed) ? fallback : parsed;
};

const safeToFixed = (value: any, decimals = 2): string => {
  return safeParseFloat(value).toFixed(decimals);
};

export default function AchievementsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  console.log("AchievementsPage (Fixed) rendering...");

  // API calls with safe error handling
  const { data: userStats, isLoading: statsLoading, error: statsError } = useQuery<any>({
    queryKey: ['/api/gamification/stats'],
    enabled: true
  });

  const { data: achievements, isLoading: achievementsLoading, error: achievementsError } = useQuery<any>({
    queryKey: ['/api/gamification/achievements', userStats?.profile?.id || 2],
    enabled: !!userStats?.profile?.id
  });

  const { data: interactions, isLoading: interactionsLoading, error: interactionsError } = useQuery<any>({
    queryKey: ['/api/gamification/interactions', userStats?.profile?.id || 2],
    enabled: !!userStats?.profile?.id
  });

  const { data: leaderboard, isLoading: leaderboardLoading } = useQuery<any>({
    queryKey: ['/api/gamification/leaderboard'],
    enabled: true
  });

  // Safe data extraction
  const profile = userStats?.profile || {};
  const level = safeParseFloat(profile.level, 1);
  const experiencePoints = safeParseFloat(profile.experiencePoints, 0);
  const tokensEarned = safeParseFloat(profile.tokensEarned, 0);
  const tokensStaked = safeParseFloat(profile.tokensStaked, 0);
  const tokensVested = safeParseFloat(profile.tokensVested, 0);

  // Calculate safe progress values
  const nextLevelXP = level * 1000;
  const currentLevelXP = (level - 1) * 1000;
  const progressToNext = Math.max(0, Math.min(100, ((experiencePoints - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100));

  console.log("Safe values:", {
    level,
    experiencePoints,
    tokensEarned,
    tokensStaked,
    tokensVested,
    progressToNext
  });

  const renderLevelProgress = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-yellow-500" />
          Level Progress
        </CardTitle>
        <CardDescription>Your current level and experience points</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Level {level}</h3>
            <p className="text-sm text-muted-foreground">
              {safeToFixed(experiencePoints, 0)} / {safeToFixed(nextLevelXP, 0)} XP
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">Next Level</p>
            <p className="text-sm text-muted-foreground">{safeToFixed(nextLevelXP - experiencePoints, 0)} XP remaining</p>
          </div>
        </div>
        <Progress value={progressToNext} className="w-full" />
      </CardContent>
    </Card>
  );

  const renderTokenOverview = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-yellow-500" />
          Token Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Coins className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Earned</p>
            <p className="text-2xl font-bold text-green-600">{safeToFixed(tokensEarned, 2)}</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <Target className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Staked</p>
            <p className="text-2xl font-bold text-blue-600">{safeToFixed(tokensStaked, 2)}</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Crown className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Vested</p>
            <p className="text-2xl font-bold text-purple-600">{safeToFixed(tokensVested, 2)}</p>
          </div>
        </div>
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm font-medium">Total Portfolio Value</p>
          <p className="text-xl font-bold">{safeToFixed(tokensEarned + tokensStaked + tokensVested, 2)} FLOW</p>
        </div>
      </CardContent>
    </Card>
  );

  const renderAchievementsList = () => {
    if (achievementsLoading) return <div>Loading achievements...</div>;
    if (achievementsError) return <div>Error loading achievements</div>;
    if (!achievements || !Array.isArray(achievements)) return <div>No achievements data</div>;

    return (
      <div className="grid gap-4">
        {achievements.slice(0, 6).map((achievement: any, index: number) => (
          <motion.div
            key={achievement.id || index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={achievement.unlocked ? "border-green-200 bg-green-50" : ""}>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${achievement.unlocked ? 'bg-green-100' : 'bg-gray-100'}`}>
                    <Trophy className={`h-6 w-6 ${achievement.unlocked ? 'text-green-600' : 'text-gray-400'}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{achievement.name || 'Unknown Achievement'}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description || 'No description'}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant={achievement.unlocked ? "default" : "secondary"}>
                        {achievement.unlocked ? "Unlocked" : "Locked"}
                      </Badge>
                      {achievement.tokenReward && (
                        <Badge variant="outline">
                          +{safeToFixed(achievement.tokenReward, 0)} FLOW
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Achievements</h1>
              <p className="text-gray-600">Track your progress and unlock rewards</p>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
                <TabsTrigger value="tokens">Tokens</TabsTrigger>
                <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  {renderLevelProgress()}
                  {renderTokenOverview()}
                </div>
                
                {/* Quick stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Star className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Achievements</p>
                      <p className="text-2xl font-bold">
                        {achievements ? achievements.filter((a: any) => a.unlocked).length : 0}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Zap className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Interactions</p>
                      <p className="text-2xl font-bold">
                        {interactions ? interactions.length : 0}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="h-6 w-6 text-green-500 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Level</p>
                      <p className="text-2xl font-bold">{level}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Users className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Rank</p>
                      <p className="text-2xl font-bold">
                        {leaderboard ? leaderboard.findIndex((u: any) => u.id === profile.id) + 1 || '-' : '-'}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="achievements" className="space-y-4">
                {renderAchievementsList()}
              </TabsContent>

              <TabsContent value="tokens" className="space-y-4">
                {renderTokenOverview()}
              </TabsContent>

              <TabsContent value="leaderboard" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Top Players</CardTitle>
                    <CardDescription>Community leaderboard</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {leaderboardLoading ? (
                      <div>Loading leaderboard...</div>
                    ) : leaderboard && Array.isArray(leaderboard) ? (
                      <div className="space-y-2">
                        {leaderboard.slice(0, 10).map((player: any, index: number) => (
                          <div key={player.id || index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <div className="flex items-center gap-3">
                              <span className="font-bold">#{index + 1}</span>
                              <span>{player.displayName || 'Unknown Player'}</span>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Level {safeParseFloat(player.level, 1)}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div>No leaderboard data available</div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}