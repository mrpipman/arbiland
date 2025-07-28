// Analytics component with tier-based routing
import { useAuth } from '@/hooks/useAuth';

// Import DEBUG versions for comprehensive testing
import DebugAnalyticsBasics from '@/pages/debug-analytics-basics';
import DebugAnalyticsStandard from '@/pages/debug-analytics-standard';  
import DebugAnalyticsPremium from '@/pages/debug-analytics-premium';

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

  // Route to debug versions for comprehensive testing
  if (userRole === 'admin' || userPlan === 'premium') {
    return <DebugAnalyticsPremium />;
  }

  if (userPlan === 'standard') {
    return <DebugAnalyticsStandard />;
  }

  // Default: Basics plan
  return <DebugAnalyticsBasics />;
}