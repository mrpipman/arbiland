import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { usePlanSimulation } from '@/hooks/usePlanSimulation';

export default function DebugSidebar() {
  const { user } = useAuth();
  const { hasAccess, isSimulating, isAdmin } = usePlanSimulation();

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Debug Sidebar & Authentication</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Authentication Status */}
          <div className="bg-white/10 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Authentication Status</h2>
            <div className="space-y-2">
              <p><strong>User:</strong> {user ? JSON.stringify(user, null, 2) : 'Not logged in'}</p>
              <p><strong>Is Admin:</strong> {isAdmin ? 'Yes' : 'No'}</p>
            </div>
          </div>

          {/* Plan Simulation */}
          <div className="bg-white/10 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Plan Simulation</h2>
            <div className="space-y-2">
              <p><strong>Effective Plan:</strong> {localStorage.getItem('selectedPlan') || 'Default (from user data)'}</p>
              <p><strong>Is Simulating:</strong> {isSimulating ? 'Yes' : 'No'}</p>
              <p><strong>Has Admin Access:</strong> {hasAccess('hasAdminAccess') ? 'Yes' : 'No'}</p>
              <p><strong>Has ML Predictions:</strong> {hasAccess('hasMLPredictions') ? 'Yes' : 'No'}</p>
              <p><strong>Has Live Betting:</strong> {hasAccess('hasLiveBetting') ? 'Yes' : 'No'}</p>
            </div>
          </div>

          {/* LocalStorage Debug */}
          <div className="bg-white/10 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">LocalStorage Content</h2>
            <div className="space-y-2 text-sm">
              <p><strong>selectedPlan:</strong> {localStorage.getItem('selectedPlan') || 'Not set'}</p>
              <p><strong>simulateUserExperience:</strong> {localStorage.getItem('simulateUserExperience') || 'Not set'}</p>
            </div>
          </div>

          {/* Navigation Test */}
          <div className="bg-white/10 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Navigation Test</h2>
            <div className="space-y-2">
              <a href="/" className="block text-blue-400 hover:underline">→ Dashboard</a>
              <a href="/admin/dashboard" className="block text-blue-400 hover:underline">→ Admin Dashboard</a>
              <a href="/strategic-dashboard" className="block text-blue-400 hover:underline">→ Strategic Command Center</a>
              <a href="/bookmakers" className="block text-blue-400 hover:underline">→ Bookmakers</a>
            </div>
          </div>
        </div>

        {/* Error Test Section */}
        <div className="mt-8 bg-red-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Error Console Test</h2>
          <p className="mb-4">Controlla la console del browser (F12) per eventuali errori JavaScript.</p>
          <button 
            onClick={() => {
              try {
                console.log('=== DEBUG CONSOLE TEST ===');
                console.log('User:', user);
                console.log('Is Admin:', isAdmin);
                console.log('Has Access:', { 
                  hasAdminAccess: hasAccess('hasAdminAccess'),
                  hasMLPredictions: hasAccess('hasMLPredictions'),
                  hasLiveBetting: hasAccess('hasLiveBetting')
                });
                console.log('LocalStorage:', {
                  selectedPlan: localStorage.getItem('selectedPlan'),
                  simulateUserExperience: localStorage.getItem('simulateUserExperience')
                });
                alert('Console logs written! Check browser console (F12)');
              } catch (error) {
                console.error('Console test error:', error);
                alert('Error in console test: ' + (error as Error).message);
              }
            }}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
          >
            Test Console Log
          </button>
          <button 
            onClick={() => {
              try {
                console.log('=== DASHBOARD ACCESS TEST ===');
                console.log('Testing dashboard access...');
                console.log('Current location:', window.location.href);
                console.log('User authenticated:', !!user);
                console.log('Target: /dashboard-simple (working version)');
                window.location.href = '/dashboard-simple';
              } catch (error) {
                console.error('Dashboard navigation error:', error);
                alert('Navigation error: ' + (error as Error).message);
              }
            }}
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded ml-4"
          >
            Test Dashboard Access
          </button>
        </div>

        {/* Clear Storage Actions */}
        <div className="mt-8 bg-yellow-900/20 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Debug Actions</h2>
          <div className="space-x-4">
            <button 
              onClick={() => {
                localStorage.removeItem('selectedPlan');
                localStorage.removeItem('simulateUserExperience');
                window.location.reload();
              }}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
            >
              Clear LocalStorage & Reload
            </button>
            <button 
              onClick={() => window.location.href = '/api/logout'}
              className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded"
            >
              Logout
            </button>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}