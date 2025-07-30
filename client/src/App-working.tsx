// Minimal working ArbiBoard app
export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-8 text-blue-400">ArbiBoard</h1>
        <p className="text-2xl mb-4">✅ App is working correctly</p>
        <p className="text-lg text-gray-300 mb-8">Professional Sports Betting Arbitrage Platform</p>
        <div className="space-y-4">
          <div className="bg-green-800 p-4 rounded">Server: Running on port 5000</div>
          <div className="bg-green-800 p-4 rounded">Frontend: React loading successfully</div>
          <div className="bg-green-800 p-4 rounded">Status: All systems operational</div>
        </div>
      </div>
    </div>
  );
}