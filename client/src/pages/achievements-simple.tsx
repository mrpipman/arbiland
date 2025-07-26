import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";

export default function AchievementsSimplePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  console.log("AchievementsSimplePage rendering...");

  // Test gamification API
  const { data: userStats, isLoading, error } = useQuery<any>({
    queryKey: ['/api/gamification/stats'],
    enabled: true
  });

  console.log("Simple page - userStats:", userStats);
  console.log("Simple page - isLoading:", isLoading);
  console.log("Simple page - error:", error);

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6">
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Achievements - Simple Test</h1>
            <p className="text-gray-600">This is a simple test page to verify basic rendering works.</p>
            <Card>
              <CardHeader>
                <CardTitle>API Test</CardTitle>
                <CardDescription>Testing gamification API connection</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading && <p>Loading...</p>}
                {error && <p>Error: {error instanceof Error ? error.message : String(error)}</p>}
                {userStats && (
                  <div className="space-y-2">
                    <p>✓ API connected successfully</p>
                    <p>Display Name: {userStats.profile?.displayName || 'N/A'}</p>
                    <p>Level: {userStats.profile?.level || 'N/A'}</p>
                    <p>Badges Count: {userStats.badges?.length || 0}</p>
                  </div>
                )}
                {!isLoading && !userStats && !error && <p>No data received</p>}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}