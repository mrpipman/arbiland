import React from 'react';

export default function DashboardUltraMinimal() {
  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm p-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">ArbiBoard Dashboard</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Dashboard working - no admin components causing issues
          </p>
          <div className="mt-8 text-green-400 text-lg">
            ✅ Dashboard loading successfully
          </div>
        </div>
      </div>
    </div>
  );
}