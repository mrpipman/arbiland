import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

// Error Boundary component
class ErrorBoundary extends React.Component<{children: React.ReactNode}, ErrorBoundaryState> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 bg-red-50 border border-red-200 rounded">
          <h2 className="text-red-800 font-bold">Component Error</h2>
          <p className="text-red-600">{this.state.error?.message}</p>
          <pre className="text-xs text-red-500 mt-2 overflow-auto">
            {this.state.error?.stack}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function AchievementsDebugPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [renderStep, setRenderStep] = useState(1);

  console.log("=== AchievementsDebugPage START ===");
  console.log("Render step:", renderStep);

  useEffect(() => {
    console.log("useEffect triggered");
    const timer = setTimeout(() => {
      console.log("Timer advancing render step");
      setRenderStep(2);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Test gamification API with error handling
  const { data: userStats, isLoading, error } = useQuery<any>({
    queryKey: ['/api/gamification/stats'],
    enabled: true
  });

  console.log("Debug data state:");
  console.log("- userStats:", userStats);
  console.log("- isLoading:", isLoading);
  console.log("- error:", error);

  try {
    console.log("Attempting to render main component...");
    
    return (
      <ErrorBoundary>
        <div className="min-h-screen bg-gray-50">
          <AppHeader onMenuClick={() => setSidebarOpen(true)} />
          <div className="flex">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <main className="flex-1 p-6">
              <div className="space-y-6">
                <h1 className="text-3xl font-bold text-gray-900">Achievements - Debug Mode</h1>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Debug Information</CardTitle>
                    <CardDescription>Step-by-step rendering test</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <strong>Render Step:</strong> {renderStep}
                    </div>
                    <div>
                      <strong>Component State:</strong> Active
                    </div>
                    <div>
                      <strong>API Loading:</strong> {isLoading ? 'Yes' : 'No'}
                    </div>
                    <div>
                      <strong>API Error:</strong> {error ? (error as Error).message : 'None'}
                    </div>
                    <div>
                      <strong>Has Data:</strong> {userStats ? 'Yes' : 'No'}
                    </div>
                    {userStats && (
                      <div>
                        <strong>Profile:</strong> {JSON.stringify((userStats as any).profile, null, 2)}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {renderStep >= 2 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Step 2 - Advanced Rendering</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>This card appears after 1 second delay</p>
                      {userStats && (
                        <div className="mt-4">
                          <h3 className="font-bold">User Stats Test:</h3>
                          <p>Display Name: {(userStats as any).profile?.displayName || 'N/A'}</p>
                          <p>Level: {(userStats as any).profile?.level || 'N/A'}</p>
                          <p>Experience: {(userStats as any).profile?.experiencePoints || 'N/A'}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            </main>
          </div>
        </div>
      </ErrorBoundary>
    );
  } catch (error) {
    console.error("Render error:", error);
    return (
      <div className="p-4 bg-red-50">
        <h1>Render Error</h1>
        <p>{(error as Error).message}</p>
      </div>
    );
  }
}