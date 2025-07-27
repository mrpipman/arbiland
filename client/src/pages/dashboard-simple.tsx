import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { usePlanSimulation } from '@/hooks/usePlanSimulation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, Users, Globe } from 'lucide-react';

export default function DashboardSimple() {
  const { user } = useAuth();
  const { isAdmin, hasAccess } = usePlanSimulation();

  console.log('Dashboard Simple - User:', user);
  console.log('Dashboard Simple - Is Admin:', isAdmin);
  console.log('Dashboard Simple - Has Admin Access:', hasAccess('hasAdminAccess'));

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header Card */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <BarChart3 className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">ArbiBoard Dashboard</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Professional arbitrage trading platform with real-time opportunities
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Status Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-sm font-medium flex items-center">
              <Users className="w-4 h-4 mr-2 text-[#00d4aa]" />
              User Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {isAdmin ? 'Admin' : 'User'}
            </div>
            <p className="text-gray-400 text-sm">
              {(user as any)?.email || 'Not logged in'}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-sm font-medium flex items-center">
              <TrendingUp className="w-4 h-4 mr-2 text-[#00d4aa]" />
              Access Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {hasAccess('hasAdminAccess') ? 'Full' : 'Limited'}
            </div>
            <p className="text-gray-400 text-sm">
              {hasAccess('hasMLPredictions') ? 'ML Enabled' : 'Basic Features'}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-sm font-medium flex items-center">
              <Globe className="w-4 h-4 mr-2 text-[#00d4aa]" />
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">Online</div>
            <p className="text-gray-400 text-sm">All systems operational</p>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-sm font-medium flex items-center">
              <BarChart3 className="w-4 h-4 mr-2 text-[#00d4aa]" />
              Live Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#00d4aa]">Active</div>
            <p className="text-gray-400 text-sm">Real-time updates</p>
          </CardContent>
        </Card>
      </div>

      {/* Debug Information */}
      <div className="max-w-6xl mx-auto">
        <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-xl">Dashboard Debug Info</CardTitle>
          </CardHeader>
          <CardContent className="text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-2">User Data:</h3>
                <pre className="text-sm text-gray-300 bg-black/20 p-3 rounded">
                  {JSON.stringify(user, null, 2)}
                </pre>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Access Permissions:</h3>
                <div className="text-sm space-y-1">
                  <p>Admin Access: {hasAccess('hasAdminAccess') ? '✅' : '❌'}</p>
                  <p>ML Predictions: {hasAccess('hasMLPredictions') ? '✅' : '❌'}</p>
                  <p>Live Betting: {hasAccess('hasLiveBetting') ? '✅' : '❌'}</p>
                  <p>Is Admin Flag: {isAdmin ? '✅' : '❌'}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}