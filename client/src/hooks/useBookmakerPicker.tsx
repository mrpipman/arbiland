import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

export interface BookmakerPerformance {
  id: string;
  name: string;
  roi: number;
  avgPayoutTime: number;
  successRate: number;
  recentUtilization: number;
  weight: number;
}

export interface BookmakerSelection {
  bookmaker: BookmakerPerformance;
  reason: string;
  utilizationScore: number;
  weightScore: number;
}

export interface BookmakerStats {
  bookmakers: BookmakerPerformance[];
  recentDistribution: Record<string, number>;
}

export function useBookmakerPicker() {
  const [selectedBookmaker, setSelectedBookmaker] = useState<BookmakerSelection | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch bookmaker statistics
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/bookmaker-stats'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/bookmaker-stats');
      return response.data as BookmakerStats;
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Get next bookmaker mutation
  const getNextBookmakerMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/bookmaker/next');
      return response.data as BookmakerSelection;
    },
    onSuccess: (selection) => {
      setSelectedBookmaker(selection);
      
      toast({
        title: "Bookmaker Selected",
        description: `${selection.bookmaker.name} - ${selection.reason}`,
        duration: 5000,
      });

      // Invalidate stats to get updated utilization
      queryClient.invalidateQueries({ queryKey: ['/api/bookmaker-stats'] });
    },
    onError: (error) => {
      console.error('Error selecting bookmaker:', error);
      toast({
        title: "Selection Error",
        description: "Failed to select optimal bookmaker. Please try again.",
        variant: "destructive",
      });
    },
    onSettled: () => {
      setIsSelecting(false);
    },
  });

  // Auto-select bookmaker when component mounts
  useEffect(() => {
    if (!selectedBookmaker && !isSelecting) {
      selectNextBookmaker();
    }
  }, []);

  const selectNextBookmaker = () => {
    setIsSelecting(true);
    getNextBookmakerMutation.mutate();
  };

  const getBookmakerRating = (bookmaker: BookmakerPerformance): {
    rating: number;
    color: string;
    label: string;
  } => {
    const score = bookmaker.weight * 100;
    
    if (score >= 80) {
      return { rating: 5, color: 'text-green-600', label: 'Excellent' };
    } else if (score >= 60) {
      return { rating: 4, color: 'text-blue-600', label: 'Good' };
    } else if (score >= 40) {
      return { rating: 3, color: 'text-yellow-600', label: 'Average' };
    } else if (score >= 20) {
      return { rating: 2, color: 'text-orange-600', label: 'Below Average' };
    } else {
      return { rating: 1, color: 'text-red-600', label: 'Poor' };
    }
  };

  const getUtilizationStatus = (utilization: number): {
    status: string;
    color: string;
    recommendation: string;
  } => {
    if (utilization === 0) {
      return {
        status: 'Fresh',
        color: 'text-green-600',
        recommendation: 'Optimal choice for new bets',
      };
    } else if (utilization <= 3) {
      return {
        status: 'Low Usage',
        color: 'text-blue-600',
        recommendation: 'Good rotation balance',
      };
    } else if (utilization <= 6) {
      return {
        status: 'Moderate Usage',
        color: 'text-yellow-600',
        recommendation: 'Consider alternating',
      };
    } else {
      return {
        status: 'High Usage',
        color: 'text-red-600',
        recommendation: 'Should rest this bookmaker',
      };
    }
  };

  return {
    // Data
    selectedBookmaker,
    stats,
    
    // Loading states
    isSelecting: isSelecting || getNextBookmakerMutation.isPending,
    statsLoading,
    
    // Actions
    selectNextBookmaker,
    
    // Utilities
    getBookmakerRating,
    getUtilizationStatus,
    
    // Reset selection (useful for manual override)
    clearSelection: () => setSelectedBookmaker(null),
  };
}

export default useBookmakerPicker;