import React from 'react';

export default function RecoveryTest() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">🔧 Recovery Test - Sistema Base</h1>
        
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-green-400">Base System Check</h2>
          <p>✅ React rendering funziona</p>
          <p>✅ Tailwind CSS applicato</p>
          <p>✅ TypeScript compilato</p>
          <p>⏰ Timestamp: {new Date().toLocaleString()}</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">Server Status</h2>
          <p>Il server backend è attivo (vedo le opportunità nei log)</p>
          <p>Se vedi questa pagina, il routing funziona</p>
        </div>
      </div>
    </div>
  );
}