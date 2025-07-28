import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePaidAccess } from "@/hooks/usePaidAccess";
import { ProtectedFeature } from "@/components/ProtectedFeature";
import { useQuery } from "@tanstack/react-query";
import { Shield, User, CreditCard, Settings } from "lucide-react";

export default function TestAccess() {
  const { user, currentPlan, hasAccess, loading } = usePaidAccess();
  
  const { data: accessData, refetch: refetchAccess } = useQuery({
    queryKey: ['/api/test/plan-access'],
    queryFn: () => fetch('/api/test/plan-access').then(res => res.ok ? res.json() : null),
    retry: false
  });

  const testLogin = (plan: string) => {
    const loginUrl = `/api/login?plan=${plan}`;
    console.log('Testing login with plan:', plan);
    window.location.href = loginUrl;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B193D] text-white p-8">
        <div className="text-center">Loading access test...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Plan Access Testing Suite</h1>
          <p className="text-gray-300">Test the 4-tier access system implementation</p>
        </div>

        {/* Current User Status */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <User className="w-5 h-5" />
              Current User Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {user ? (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-300">Email</p>
                  <p className="text-white">{user.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-300">Plan</p>
                  <Badge className="bg-[#00d4aa] text-white">{user.plan || 'trial'}</Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-300">Role</p>
                  <p className="text-white">{user.role || 'user'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-300">Current Plan Level</p>
                  <p className="text-white">{currentPlan}</p>
                </div>
              </div>
            ) : (
              <p className="text-orange-400">User not authenticated. Please login first.</p>
            )}
            <Button onClick={() => refetchAccess()} className="bg-[#00d4aa] hover:bg-[#00c199]">
              Refresh Status
            </Button>
          </CardContent>
        </Card>

        {/* Plan Login Tests */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Shield className="w-5 h-5" />
              Plan-Specific Login Tests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button onClick={() => testLogin('basics')} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                Test Basics Plan
              </Button>
              <Button onClick={() => testLogin('standard')} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                Test Standard Plan
              </Button>
              <Button onClick={() => testLogin('premium')} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                Test Premium Plan
              </Button>
              <Button onClick={() => testLogin('admin')} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                Test Admin Login
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Access Level Details */}
        {accessData && (
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Settings className="w-5 h-5" />
                Access Level Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-300">Access Level</p>
                  <p className="text-2xl font-bold text-[#00d4aa]">{accessData.accessLevel}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-300">Admin Status</p>
                  <Badge className={accessData.isAdmin ? "bg-green-500" : "bg-gray-500"}>
                    {accessData.isAdmin ? 'Admin' : 'Regular User'}
                  </Badge>
                </div>
              </div>
              
              <div>
                <h3 className="text-white font-semibold mb-2">Feature Access Rights:</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <span className={accessData.featureAccess?.basics ? "text-green-400" : "text-red-400"}>
                      {accessData.featureAccess?.basics ? "✅" : "❌"}
                    </span>
                    <span className="text-white">Basics Features</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={accessData.featureAccess?.standard ? "text-green-400" : "text-red-400"}>
                      {accessData.featureAccess?.standard ? "✅" : "❌"}
                    </span>
                    <span className="text-white">Standard Features</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={accessData.featureAccess?.premium ? "text-green-400" : "text-red-400"}>
                      {accessData.featureAccess?.premium ? "✅" : "❌"}
                    </span>
                    <span className="text-white">Premium Features</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={accessData.featureAccess?.admin ? "text-green-400" : "text-red-400"}>
                      {accessData.featureAccess?.admin ? "✅" : "❌"}
                    </span>
                    <span className="text-white">Admin Features</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Feature Access Testing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Basics Features Test</CardTitle>
            </CardHeader>
            <CardContent>
              <ProtectedFeature requiredPlan="basics" feature="Basic Dashboard">
                <div className="text-green-400">✅ Basic Dashboard Access Granted</div>
              </ProtectedFeature>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Standard Features Test</CardTitle>
            </CardHeader>
            <CardContent>
              <ProtectedFeature requiredPlan="standard" feature="ML Predictions">
                <div className="text-green-400">✅ ML Predictions Access Granted</div>
              </ProtectedFeature>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Premium Features Test</CardTitle>
            </CardHeader>
            <CardContent>
              <ProtectedFeature requiredPlan="premium" feature="Bet Executor">
                <div className="text-green-400">✅ Bet Executor Access Granted</div>
              </ProtectedFeature>
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="text-center">
          <Button onClick={() => window.location.href = '/'} className="bg-[#00d4aa] hover:bg-[#00c199]">
            Return to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}