import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";

export default function AchievementsTestPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch user gamification stats
  const { data: userStats, isLoading, error } = useQuery<any>({
    queryKey: ['/api/gamification/stats'],
    enabled: true
  });

  console.log("Achievements Test - userStats:", userStats);
  console.log("Achievements Test - isLoading:", isLoading);
  console.log("Achievements Test - error:", error);

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6">
          <div className="space-y-6">
            <h1 className="text-3xl font-bold">Achievements Test</h1>
            
            {isLoading && <div>Loading...</div>}
            {error && <div>Error: {error instanceof Error ? error.message : String(error)}</div>}
            
            {userStats && (
              <Card>
                <CardHeader>
                  <CardTitle>Stats Loaded Successfully</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p>Display Name: {userStats.profile?.displayName || 'N/A'}</p>
                    <p>Level: {userStats.profile?.level || 'N/A'}</p>
                    <p>Tokens Earned: {userStats.profile?.tokensEarned || '0'}</p>
                    <p>Badges Count: {userStats.badges?.length || 0}</p>
                  </div>
                </CardContent>
              </Card>
            )}
            
            {!isLoading && !userStats && (
              <Card>
                <CardHeader>
                  <CardTitle>No Data</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>No user stats data received</p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}