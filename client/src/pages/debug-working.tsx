import React from 'react';

export default function DebugWorking() {
  // Prima testiamo senza hook per vedere se la pagina si carica
  return <SimpleTest />;
}

function SimpleTest() {

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">🔧 Debug Working - Test Semplificato</h1>
        
        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-green-400">Test Base Completato</h2>
          <p>✅ Pagina caricata - Tailwind CSS funziona</p>
          <p>✅ Componenti React funzionanti</p>
          <p>⏰ Timestamp: {new Date().toLocaleString()}</p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">Prossimo Step</h2>
          <p>Ora aggiungeremo gradualmente gli hook di autenticazione</p>
          <p>Se vedi questa pagina, la base funziona correttamente</p>
        </div>
      </div>
    </div>
  );
}

// Hook tests rimossi temporaneamente per debug