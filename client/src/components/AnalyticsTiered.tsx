// Analytics component with tier-based routing
import { useAuth } from '@/hooks/useAuth';

// Import the three tier-specific components (inline versions to avoid import issues)
import AnalyticsBasicsInline from '@/pages/analytics-basics-inline';
import AnalyticsStandardInline from '@/pages/analytics-standard-inline';  
import AnalyticsPremiumInline from '@/pages/analytics-premium-inline';

export default function AnalyticsTiered() {
  const { user } = useAuth();

  // Debug: Show loading state
  if (!user) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-4">Analytics - Loading...</h1>
          <p className="text-gray-300">Please wait while we load your analytics dashboard.</p>
        </div>
      </div>
    );
  }

  // Debug: Show user plan
  const userPlan = (user as any)?.plan || 'unknown';
  const userRole = (user as any)?.role || 'unknown';

  // Simple inline analytics based on plan
  if (userRole === 'admin' || userPlan === 'premium') {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="rounded-xl p-6 border border-white/10 bg-white/5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Analytics - Premium Plan</h1>
                <p className="text-gray-300">Dashboard complete con ML predictions (€599/mese)</p>
              </div>
              <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                <span className="text-purple-400 text-sm font-medium">PREMIUM</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
              <p className="text-white font-bold text-2xl mb-1">€47,284.60</p>
              <p className="text-gray-400 text-sm">Portfolio Totale</p>
              <p className="text-green-400 text-xs mt-1">+18.7% YTD</p>
            </div>
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
              <p className="text-white font-bold text-2xl mb-1">21.4%</p>
              <p className="text-gray-400 text-sm">ROI Medio</p>
              <p className="text-blue-400 text-xs mt-1">90 giorni</p>
            </div>
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
              <p className="text-white font-bold text-2xl mb-1">2.47</p>
              <p className="text-gray-400 text-sm">Sharpe Ratio</p>
              <p className="text-yellow-400 text-xs mt-1">Ottimo</p>
            </div>
          </div>
          <div className="rounded-xl p-6 border border-purple-500/20 bg-purple-500/10">
            <h3 className="text-white text-lg font-semibold mb-4">🤖 ML Predictions Engine</h3>
            <p className="text-purple-400">AI-powered predictions and advanced portfolio analytics available</p>
          </div>
        </div>
      </div>
    );
  }

  if (userPlan === 'standard') {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="rounded-xl p-6 border border-white/10 bg-white/5">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Analytics - Standard Plan</h1>
                <p className="text-gray-300">Dashboard avanzate con ROI analysis (€299/mese)</p>
              </div>
              <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-lg">
                <span className="text-green-400 text-sm font-medium">STANDARD</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
              <p className="text-white font-bold text-2xl mb-1">€15,847.50</p>
              <p className="text-gray-400 text-sm">Saldo Totale</p>
              <p className="text-green-400 text-xs mt-1">+8.4% questo mese</p>
            </div>
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
              <p className="text-white font-bold text-2xl mb-1">14.7%</p>
              <p className="text-gray-400 text-sm">ROI Medio</p>
              <p className="text-blue-400 text-xs mt-1">30 giorni</p>
            </div>
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
              <p className="text-white font-bold text-2xl mb-1">71.8%</p>
              <p className="text-gray-400 text-sm">Win Rate</p>
              <p className="text-yellow-400 text-xs mt-1">Trend +2.3%</p>
            </div>
            <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
              <p className="text-white font-bold text-2xl mb-1">1.84</p>
              <p className="text-gray-400 text-sm">Sharpe Ratio</p>
              <p className="text-purple-400 text-xs mt-1">Eccellente</p>
            </div>
          </div>
          <div className="rounded-xl p-6 border border-green-500/20 bg-green-500/10">
            <h4 className="text-white font-semibold mb-2">Sblocca Analytics Complete</h4>
            <p className="text-gray-300 text-sm">Passa a Premium per ML predictions e portfolio analytics avanzate</p>
          </div>
        </div>
      </div>
    );
  }

  // Default: Basics plan
  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-xl p-6 border border-white/10 bg-white/5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Analytics - Basics Plan</h1>
              <p className="text-gray-300">Dashboard essenziali (€99/mese)</p>
            </div>
            <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <span className="text-blue-400 text-sm font-medium">BASICS</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
            <p className="text-white font-bold text-2xl mb-1">€8,247.50</p>
            <p className="text-gray-400 text-sm">Saldo Totale</p>
          </div>
          <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
            <p className="text-white font-bold text-2xl mb-1">64.2%</p>
            <p className="text-gray-400 text-sm">Win Rate</p>
          </div>
          <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
            <p className="text-white font-bold text-2xl mb-1">23</p>
            <p className="text-gray-400 text-sm">Opportunità Live</p>
          </div>
        </div>
        <div className="rounded-xl p-6 border border-green-500/20 bg-green-500/10">
          <h4 className="text-white font-semibold mb-2">Sblocca Analytics Avanzate</h4>
          <p className="text-gray-300 text-sm">Passa a Standard per analisi ROI e breakdown sport</p>
        </div>
      </div>
    </div>
  );
}