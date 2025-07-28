// Analytics component with tier-based routing
import { useAuth } from '@/hooks/useAuth';

// Import the three tier-specific components
import TestAnalyticsBasics from '@/pages/test-analytics-basics';
import TestAnalyticsStandard from '@/pages/test-analytics-standard';  
import TestAnalyticsPremium from '@/pages/test-analytics-premium';

export default function AnalyticsTiered() {
  const { user } = useAuth();

  // Route to appropriate analytics version based on user's subscription tier
  if (!user) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-4">Analytics</h1>
          <p className="text-gray-300">Please log in to access analytics.</p>
        </div>
      </div>
    );
  }

  // Admin users get premium access
  if ((user as any)?.role === 'admin' || (user as any)?.plan === 'premium') {
    return <TestAnalyticsPremium />;
  }

  // Standard plan users
  if ((user as any)?.plan === 'standard') {
    return <TestAnalyticsStandard />;
  }

  // Basics plan users and trial users (default)
  return <TestAnalyticsBasics />;
}