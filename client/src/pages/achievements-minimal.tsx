import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Star, Coins } from "lucide-react";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";

export default function AchievementsMinimalPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  console.log("AchievementsMinimalPage rendering...");

  // Test API - adding achievements and interactions gradually
  const { data: userStats, isLoading: statsLoading, error: statsError } = useQuery<any>({
    queryKey: ['/api/gamification/stats'],
    enabled: true
  });

  // Extract achievements from userStats.badges
  const achievements = userStats?.badges || [];
  const achievementsLoading = statsLoading;
  const achievementsError = statsError;

  // Mock interactions data (since it's not available in current API)
  const interactions = userStats ? [
    { id: 1, type: 'click', timestamp: new Date(), responseTime: 2.3 },
    { id: 2, type: 'response', timestamp: new Date(), responseTime: 1.8 }
  ] : [];
  const interactionsLoading = false;
  const interactionsError = null;

  console.log("Debug - Data:", {
    stats: !!userStats,
    achievements: achievements.length,
    interactions: interactions.length,
    badges: userStats?.badges?.length || 0,
    loadingStates: { statsLoading, achievementsLoading, interactionsLoading },
    errors: { statsError, achievementsError, interactionsError }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6">
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Achievements - Minimal</h1>
            <p className="text-gray-600">This is the most basic version possible.</p>
            <Card>
              <CardHeader>
                <CardTitle>Basic Test</CardTitle>
                <CardDescription>Testing step by step</CardDescription>
              </CardHeader>
              <CardContent>
                <p>✓ Basic rendering works</p>
                <p>✓ Time: {new Date().toLocaleTimeString()}</p>
                <p>✓ Cards work</p>
                <p>Stats API: {userStats ? '✓' : statsLoading ? '⏳' : statsError ? '❌' : '⏸'}</p>
                <p>Achievements: {achievements.length > 0 ? `✓ (${achievements.length})` : achievementsLoading ? '⏳' : '❌'}</p>
                <p>Interactions: {interactions.length > 0 ? `✓ (${interactions.length})` : '❌'}</p>
                {userStats && (
                  <div className="mt-2 p-2 bg-green-50 rounded">
                    <p>✓ API connected successfully</p>
                    <p>Profile exists: {(userStats as any).profile ? 'Yes' : 'No'}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Test some components from the full version */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="badges">Badges</TabsTrigger>
                <TabsTrigger value="tokens">Tokens</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5" />
                      Level Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Testing icon rendering and basic stats</p>
                    {userStats && (
                      <div className="mt-2">
                        <p>Level: {(userStats as any).profile?.level || 'N/A'}</p>
                        <p>XP: {(userStats as any).profile?.experiencePoints || 'N/A'}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="badges" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Achievements Data Test</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2 mb-4">
                      <Badge variant="default">Test Badge</Badge>
                      <Badge variant="secondary">Common</Badge>
                      <Badge variant="outline">Rare</Badge>
                    </div>
                    
                    {achievements && achievements.length > 0 && (
                      <div className="space-y-3">
                        <p>✓ Achievements loaded: {achievements.length}</p>
                        {achievements.slice(0, 2).map((achievement: any, index: number) => (
                          <div key={index} className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900">{achievement.name || 'Unknown'}</h4>
                                <p className="text-sm text-gray-600 mt-1">{achievement.description || 'No description'}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant={achievement.rarity === 'rare' ? "default" : "secondary"}>
                                    {achievement.rarity || 'common'}
                                  </Badge>
                                  <span className="text-xs text-gray-500">
                                    +{achievement.tokenReward} tokens
                                  </span>
                                </div>
                              </div>
                              <Trophy className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {achievementsError && (
                      <p className="text-red-600 text-sm">Error: {achievementsError.message}</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tokens" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Coins className="h-5 w-5 text-yellow-500" />
                      Token Test
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">Your token balance and activity</p>
                    {userStats && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                          <span className="text-sm font-medium">Tokens Earned</span>
                          <span className="font-bold text-yellow-600">
                            {Number((userStats as any).profile?.tokensEarned || 0).toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                          <span className="text-sm font-medium">Tokens Staked</span>
                          <span className="font-bold text-blue-600">
                            {Number((userStats as any).profile?.tokensStaked || 0).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}
                    
                    {interactions && interactions.length > 0 && (
                      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="font-medium text-blue-900">✓ Recent Interactions</p>
                        <div className="mt-2 space-y-1">
                          {interactions.map((interaction: any, index: number) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                              <span className="text-blue-700 capitalize">{interaction.type}</span>
                              <span className="text-blue-600">{interaction.responseTime}s</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {interactionsError && (
                      <p className="text-red-600 text-sm">Interactions error: {interactionsError.message}</p>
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