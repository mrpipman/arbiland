// API route for analytics data
import { BetResult, Trend } from '@shared/schema';

export default async function handler() {
  // This would normally fetch from the database
  // For now, return mock analytics data
  
  const mockAnalytics = {
    monthlyROI: [
      { month: 'Jan 2025', roi: 3.2, profit: 156.45, totalStake: 4890.00, betCount: 23 },
      { month: 'Feb 2025', roi: 4.1, profit: 198.30, totalStake: 4835.00, betCount: 27 },
      { month: 'Mar 2025', roi: 2.8, profit: 142.80, totalStake: 5100.00, betCount: 31 },
      { month: 'Apr 2025', roi: 5.2, profit: 267.60, totalStake: 5145.00, betCount: 29 },
      { month: 'May 2025', roi: 3.9, profit: 201.45, totalStake: 5165.00, betCount: 26 },
      { month: 'Jun 2025', roi: 4.6, profit: 230.00, totalStake: 5000.00, betCount: 28 },
    ],
    sportBookmakerHeatmap: [
      { sport: 'Football', bookmaker: 'Bet365', avgProfitPct: 3.4, betCount: 45, totalROI: 153.0 },
      { sport: 'Football', bookmaker: 'William Hill', avgProfitPct: 2.9, betCount: 38, totalROI: 110.2 },
      { sport: 'Football', bookmaker: 'Pinnacle', avgProfitPct: 4.1, betCount: 42, totalROI: 172.2 },
      { sport: 'Basketball', bookmaker: 'Bet365', avgProfitPct: 2.8, betCount: 23, totalROI: 64.4 },
      { sport: 'Basketball', bookmaker: 'William Hill', avgProfitPct: 3.2, betCount: 19, totalROI: 60.8 },
      { sport: 'Basketball', bookmaker: 'Pinnacle', avgProfitPct: 3.8, betCount: 26, totalROI: 98.8 },
      { sport: 'Tennis', bookmaker: 'Bet365', avgProfitPct: 4.2, betCount: 31, totalROI: 130.2 },
      { sport: 'Tennis', bookmaker: 'William Hill', avgProfitPct: 3.5, betCount: 28, totalROI: 98.0 },
      { sport: 'Tennis', bookmaker: 'Pinnacle', avgProfitPct: 4.7, betCount: 35, totalROI: 164.5 },
    ],
    trends: [
      {
        id: 1,
        sport: 'Football',
        bookmaker: 'Bet365',
        market: 'Match Winner',
        trendType: 'linear_regression',
        coefficient: 0.0234,
        rSquared: 0.823,
        confidence: 87.5,
        prediction: { nextWeek: 3.4, nextMonth: 3.8 }
      },
      {
        id: 2,
        sport: 'Basketball',
        bookmaker: 'Pinnacle',
        market: 'Over/Under',
        trendType: 'linear_regression',
        coefficient: 0.0189,
        rSquared: 0.756,
        confidence: 78.2,
        prediction: { nextWeek: 2.9, nextMonth: 3.2 }
      },
      {
        id: 3,
        sport: 'Tennis',
        bookmaker: 'William Hill',
        market: 'Set Betting',
        trendType: 'linear_regression',
        coefficient: 0.0298,
        rSquared: 0.891,
        confidence: 92.1,
        prediction: { nextWeek: 4.1, nextMonth: 4.6 }
      }
    ],
    summary: {
      totalBets: 164,
      totalProfit: 1196.60,
      totalStake: 30135.00,
      overallROI: 3.97,
      winRate: 67.1,
      avgProfitPerBet: 7.30,
      bestMonth: 'April 2025',
      bestSport: 'Tennis',
      bestBookmaker: 'Pinnacle'
    }
  };

  return mockAnalytics;
}