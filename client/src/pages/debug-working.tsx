import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useAdminAccess } from '@/hooks/usePaidAccess';

export default function DebugWorking() {
  // Ora aggiungiamo gradualmente gli hook di autenticazione
  const { user, isAuthenticated, isLoading } = useAuth();
  const { isAdmin } = useAdminAccess();
  
  if (isLoading) {
    return <LoadingTest />;
  }
  
  return <CompleteTest user={user} isAuthenticated={isAuthenticated} isAdmin={isAdmin} />;
}

function LoadingTest() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">⏳ Caricamento Hook Autenticazione...</h1>
        <div className="bg-gray-800 rounded-lg p-6">
          <p>Gli hook si stanno caricando, attendi...</p>
        </div>
      </div>
    </div>
  );
}

function CompleteTest({ user, isAuthenticated, isAdmin }: any) {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">🚀 Debug Working - Sistema Completo Attivo!</h1>
        
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-green-400">Hook Autenticazione - FUNZIONANTI</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Autenticato:</span>
              <span className={`ml-2 ${isAuthenticated ? 'text-green-400' : 'text-red-400'}`}>
                {isAuthenticated ? 'SÌ ✅' : 'NO ❌'}
              </span>
            </div>
            <div>
              <span className="text-gray-400">Admin:</span>
              <span className={`ml-2 ${isAdmin ? 'text-purple-400' : 'text-gray-400'}`}>
                {isAdmin ? 'SÌ 👑' : 'NO'}
              </span>
            </div>
            <div>
              <span className="text-gray-400">Email:</span>
              <span className="ml-2 text-white">{user?.email || 'N/A'}</span>
            </div>
            <div>
              <span className="text-gray-400">Piano:</span>
              <span className="ml-2 text-[#00d4aa]">{user?.plan || 'N/A'}</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">Test Sistema Access Control</h2>
          <AccessLevelTests />
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">Raw Data Debug</h2>
          <pre className="text-xs bg-gray-900 p-4 rounded overflow-auto max-h-60">
            {JSON.stringify({ user, isAuthenticated, isAdmin }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

function AccessLevelTests() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
        <span>Admin Access (999)</span>
        <AdminTest />
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
        <span>Premium Access (3)</span>
        <PremiumTest />
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
        <span>Standard Access (2)</span>
        <StandardTest />
      </div>
      <div className="flex items-center justify-between p-3 bg-gray-700 rounded">
        <span>Basics Access (1)</span>
        <BasicsTest />
      </div>
    </div>
  );
}

function AdminTest() {
  const { isAdmin } = useAdminAccess();
  return (
    <span className={isAdmin ? 'text-green-400' : 'text-red-400'}>
      {isAdmin ? '✅ GRANTED' : '❌ DENIED'}
    </span>
  );
}

function PremiumTest() {
  const { user } = useAuth();
  const hasPremium = user?.plan === 'premium' || user?.role === 'admin';
  return (
    <span className={hasPremium ? 'text-green-400' : 'text-red-400'}>
      {hasPremium ? '✅ GRANTED' : '❌ DENIED'}
    </span>
  );
}

function StandardTest() {
  const { user } = useAuth();
  const hasStandard = ['standard', 'premium'].includes(user?.plan || '') || user?.role === 'admin';
  return (
    <span className={hasStandard ? 'text-green-400' : 'text-red-400'}>
      {hasStandard ? '✅ GRANTED' : '❌ DENIED'}
    </span>
  );
}

function BasicsTest() {
  const { user } = useAuth();
  const hasBasics = ['basics', 'standard', 'premium'].includes(user?.plan || '') || user?.role === 'admin';
  return (
    <span className={hasBasics ? 'text-green-400' : 'text-red-400'}>
      {hasBasics ? '✅ GRANTED' : '❌ DENIED'}
    </span>
  );
}