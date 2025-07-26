import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";
import { Trophy, Medal, Star, TrendingUp, Users, Award } from "lucide-react";

interface TipsterProfile {
  id: number;
  userId: number;
  displayName: string;
  bio?: string;
  avatar?: string;
  totalROI: string;
  totalBets: number;
  winRate: string;
  tokensEarned: number;
  experiencePoints: number;
  level: number;
  ranking?: number;
  isVerified: boolean;
  badges: Badge[];
}

interface Badge {
  id: number;
  name: string;
  description: string;
  icon: string;
  category: string;
  rarity: string;
}

function TipsterCard({ tipster, rank }: { tipster: TipsterProfile; rank: number }) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2: return <Medal className="w-5 h-5 text-gray-400" />;
      case 3: return <Medal className="w-5 h-5 text-amber-600" />;
      default: return <span className="text-sm font-medium text-gray-500">#{rank}</span>;
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800';
      case 'rare': return 'bg-blue-100 text-blue-800';
      case 'epic': return 'bg-purple-100 text-purple-800';
      case 'legendary': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.1 }}
    >
      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getRankIcon(rank)}
              <Avatar className="w-12 h-12">
                <AvatarImage src={tipster.avatar} alt={tipster.displayName} />
                <AvatarFallback>{tipster.displayName.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-lg">{tipster.displayName}</h3>
                  {tipster.isVerified && (
                    <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Level {tipster.level}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-green-600">{parseFloat(tipster.totalROI).toFixed(1)}%</p>
              <p className="text-sm text-gray-500">Total ROI</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {tipster.bio && (
            <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">{tipster.bio}</p>
          )}
          
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <p className="text-xl font-semibold">{tipster.totalBets}</p>
              <p className="text-xs text-gray-500">Total Bets</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-semibold">{parseFloat(tipster.winRate).toFixed(1)}%</p>
              <p className="text-xs text-gray-500">Win Rate</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-semibold">{tipster.tokensEarned}</p>
              <p className="text-xs text-gray-500">Tokens</p>
            </div>
          </div>

          {tipster.badges && tipster.badges.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tipster.badges.slice(0, 3).map((badge) => (
                <Badge 
                  key={badge.id} 
                  variant="secondary" 
                  className={`text-xs ${getRarityColor(badge.rarity)}`}
                >
                  {badge.icon} {badge.name}
                </Badge>
              ))}
              {tipster.badges.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{tipster.badges.length - 3} more
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function LeaderboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-500" />
            <div>
              <p className="text-2xl font-bold">1,247</p>
              <p className="text-sm text-gray-500">Active Tipsters</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <div>
              <p className="text-2xl font-bold">4.2%</p>
              <p className="text-sm text-gray-500">Avg ROI</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-purple-500" />
            <div>
              <p className="text-2xl font-bold">89</p>
              <p className="text-sm text-gray-500">Badges Earned</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <div>
              <p className="text-2xl font-bold">156K</p>
              <p className="text-sm text-gray-500">Total Tokens</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Community() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("leaderboard");

  const { data: tipsters, isLoading } = useQuery({
    queryKey: ["/api/community/tipsters"],
    queryFn: async () => {
      const response = await fetch("/api/community/tipsters");
      if (!response.ok) throw new Error("Failed to fetch tipsters");
      return response.json();
    },
  });

  const { data: badges } = useQuery({
    queryKey: ["/api/community/badges"],
    queryFn: async () => {
      const response = await fetch("/api/community/badges");
      if (!response.ok) throw new Error("Failed to fetch badges");
      return response.json();
    },
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <AppHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-6 max-w-7xl mx-auto">
            
            {/* Header Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <h2 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-gray-100 mb-2">
                Community Hub
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Discover top tipsters, earn badges, and compete on the leaderboard
              </p>
            </motion.div>

            <LeaderboardStats />

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
                <TabsTrigger value="badges">Badge Gallery</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              <TabsContent value="leaderboard" className="space-y-4">
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <Card key={i}>
                        <CardHeader>
                          <div className="flex items-center space-x-3">
                            <Skeleton className="w-12 h-12 rounded-full" />
                            <div className="space-y-2">
                              <Skeleton className="h-4 w-24" />
                              <Skeleton className="h-3 w-16" />
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <Skeleton className="h-20 w-full" />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tipsters?.tipsters?.map((tipster: TipsterProfile, index: number) => (
                      <TipsterCard 
                        key={tipster.id} 
                        tipster={tipster} 
                        rank={index + 1} 
                      />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="badges" className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {badges?.badges?.map((badge: Badge) => (
                    <Card key={badge.id} className="text-center p-4">
                      <div className="text-3xl mb-2">{badge.icon}</div>
                      <h4 className="font-semibold text-sm">{badge.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{badge.description}</p>
                      <Badge 
                        variant="secondary" 
                        className={`mt-2 text-xs ${badge.rarity === 'legendary' ? 'bg-yellow-100 text-yellow-800' : 
                          badge.rarity === 'epic' ? 'bg-purple-100 text-purple-800' :
                          badge.rarity === 'rare' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'}`}
                      >
                        {badge.rarity}
                      </Badge>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="achievements" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Achievements</CardTitle>
                    <CardDescription>
                      Track your progress and unlock new milestones
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Trophy className="w-8 h-8 text-yellow-500" />
                          <div>
                            <h4 className="font-semibold">First Win</h4>
                            <p className="text-sm text-gray-600">Complete your first profitable bet</p>
                          </div>
                        </div>
                        <Badge variant="secondary">Completed</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Medal className="w-8 h-8 text-gray-400" />
                          <div>
                            <h4 className="font-semibold">Hot Streak</h4>
                            <p className="text-sm text-gray-600">Win 5 bets in a row</p>
                            <div className="w-32 bg-gray-200 rounded-full h-2 mt-2">
                              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">3/5</span>
                      </div>
                    </div>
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