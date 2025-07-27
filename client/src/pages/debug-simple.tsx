import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useAdminAccess } from '@/hooks/usePaidAccess';

export default function DebugSimple() {
  const { user, isAuthenticated } = useAuth();
  const { isAdmin } = useAdminAccess();

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">🔍 Debug Sistema di Accesso - Versione Semplice</h1>
        
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Stato Autenticazione</h2>
          <div className="space-y-2">
            <p><strong>Autenticato:</strong> {isAuthenticated ? 'SÌ' : 'NO'}</p>
            <p><strong>Email:</strong> {user?.email || 'N/A'}</p>
            <p><strong>Ruolo:</strong> {user?.role || 'N/A'}</p>
            <p><strong>Piano:</strong> {user?.plan || 'N/A'}</p>
            <p><strong>Admin:</strong> {isAdmin ? 'SÌ' : 'NO'}</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Raw Data</h2>
          <pre className="text-sm bg-gray-900 p-4 rounded overflow-auto">
            {JSON.stringify({ user, isAuthenticated, isAdmin }, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}