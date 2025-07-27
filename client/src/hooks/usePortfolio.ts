import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface PortfolioDashboard {
  portfolio: {
    id: string;
    name: string;
    totalBalance: number;
    availableBalance: number;
    allocatedBalance: number;
    todayPnL: number;
    todayPnLPercentage: number;
    riskScore: number;
    activePositions: number;
  };
  allocations: Array<{
    category: string;
    allocated: number;
    target: number;
    performance: number;
    color: string;
  }>;
  metrics: {
    totalReturn: number;
    totalReturnPercentage: number;
    winRate: number;
    sharpeRatio: number;
    maxDrawdown: number;
  };
  riskAnalysis: {
    overallRisk: string;
    riskScore: number;
    recommendations: string[];
  };
}

export function usePortfolio(portfolioId: string = 'portfolio-1') {
  const queryClient = useQueryClient();

  // Get portfolio dashboard data
  const {
    data: dashboard,
    isLoading: isDashboardLoading,
    error: dashboardError
  } = useQuery({
    queryKey: ['/api/portfolio', portfolioId, 'dashboard'],
    queryFn: async () => {
      const response = await fetch(`/api/portfolio/${portfolioId}/dashboard`);
      if (!response.ok) throw new Error('Failed to fetch dashboard');
      return response.json();
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Get portfolio positions
  const {
    data: positions,
    isLoading: isPositionsLoading
  } = useQuery({
    queryKey: ['/api/portfolio', portfolioId, 'positions'],
    queryFn: async () => {
      const response = await fetch(`/api/portfolio/${portfolioId}/positions`);
      if (!response.ok) throw new Error('Failed to fetch positions');
      return response.json();
    },
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  // Get portfolio metrics
  const {
    data: metrics,
    isLoading: isMetricsLoading
  } = useQuery({
    queryKey: ['/api/portfolio', portfolioId, 'metrics'],
    queryFn: async () => {
      const response = await fetch(`/api/portfolio/${portfolioId}/metrics`);
      if (!response.ok) throw new Error('Failed to fetch metrics');
      return response.json();
    },
    refetchInterval: 60000, // Refresh every minute
  });

  // Rebalance portfolio mutation
  const rebalanceMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/portfolio/${portfolioId}/rebalance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error('Failed to rebalance');
      return response.json();
    },
    onSuccess: () => {
      // Invalidate and refetch portfolio data
      queryClient.invalidateQueries({ queryKey: ['/api/portfolio', portfolioId] });
    },
  });

  // Calculate Kelly Criterion mutation
  const kellyMutation = useMutation({
    mutationFn: async (params: {
      winProbability: number;
      avgWin: number;
      avgLoss: number;
      riskProfile?: 'conservative' | 'optimal' | 'aggressive';
    }) => {
      const response = await fetch(`/api/portfolio/${portfolioId}/kelly`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      if (!response.ok) throw new Error('Failed to calculate Kelly');
      return response.json();
    },
  });

  return {
    // Data
    dashboard,
    positions,
    metrics,
    
    // Loading states
    isDashboardLoading,
    isPositionsLoading,
    isMetricsLoading,
    isLoading: isDashboardLoading || isPositionsLoading || isMetricsLoading,
    
    // Error states
    dashboardError,
    
    // Mutations
    rebalance: rebalanceMutation.mutate,
    isRebalancing: rebalanceMutation.isPending,
    rebalanceError: rebalanceMutation.error,
    
    calculateKelly: kellyMutation.mutate,
    isCalculatingKelly: kellyMutation.isPending,
    kellyResult: kellyMutation.data,
    kellyError: kellyMutation.error,
  };
}