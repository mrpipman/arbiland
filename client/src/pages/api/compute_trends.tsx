// API route for computing predictive trends using linear regression
import { SimpleLinearRegression } from 'ml-regression';

interface BetData {
  odds: number;
  outcome: string; // 'won' | 'lost'
  timestamp: Date;
  profitPct: number;
}

interface TrendResult {
  sport: string;
  bookmaker: string;
  market: string;
  trendType: string;
  coefficient: number;
  intercept: number;
  rSquared: number;
  sampleSize: number;
  confidence: number;
  prediction: any;
}

export default async function handler() {
  try {
    // Simulate historical bet data for regression analysis
    const mockBetData: Record<string, BetData[]> = {
      'Football-Bet365-Match Winner': generateMockBetData(100, 2.5),
      'Basketball-Pinnacle-Over/Under': generateMockBetData(75, 3.1),
      'Tennis-William Hill-Set Betting': generateMockBetData(60, 4.2),
      'Football-William Hill-Match Winner': generateMockBetData(85, 2.8),
      'Basketball-Bet365-Spread': generateMockBetData(65, 3.4),
    };

    const trends: TrendResult[] = [];

    // Compute trends for each sport/bookmaker/market combination
    for (const [key, data] of Object.entries(mockBetData)) {
      const [sport, bookmaker, market] = key.split('-');
      
      if (data.length < 10) continue; // Need sufficient data points

      try {
        const trendResult = computeLinearRegression(data, sport, bookmaker, market);
        if (trendResult) {
          trends.push(trendResult);
        }
      } catch (error) {
        console.error(`Failed to compute trend for ${key}:`, error);
      }
    }

    // Sort trends by confidence level
    trends.sort((a, b) => b.confidence - a.confidence);

    return {
      success: true,
      trends,
      computedAt: new Date().toISOString(),
      message: `Computed ${trends.length} trends using linear regression analysis`
    };

  } catch (error) {
    console.error('Trend computation error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      trends: []
    };
  }
}

function generateMockBetData(count: number, avgProfitPct: number): BetData[] {
  const data: BetData[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 90); // Last 90 days
    const timestamp = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    
    // Generate realistic odds between 1.5 and 4.0
    const odds = 1.5 + Math.random() * 2.5;
    
    // Win probability based on odds with some randomness
    const impliedProb = 1 / odds;
    const actualWinProb = impliedProb * (0.85 + Math.random() * 0.3); // 85-115% of implied probability
    
    const outcome = Math.random() < actualWinProb ? 'won' : 'lost';
    
    // Calculate profit percentage
    let profitPct: number;
    if (outcome === 'won') {
      profitPct = ((odds - 1) * 100); // Profit as percentage of stake
    } else {
      profitPct = -100; // Lost entire stake
    }
    
    // Add some noise around the average
    const noise = (Math.random() - 0.5) * avgProfitPct * 0.4;
    profitPct += noise;

    data.push({
      odds,
      outcome,
      timestamp,
      profitPct
    });
  }

  return data.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
}

function computeLinearRegression(
  data: BetData[], 
  sport: string, 
  bookmaker: string, 
  market: string
): TrendResult | null {
  try {
    // Prepare data for regression
    // X: days since first bet (time series)
    // Y: cumulative profit percentage
    
    const firstTimestamp = data[0].timestamp.getTime();
    const xValues: number[] = [];
    const yValues: number[] = [];
    
    let cumulativeProfit = 0;
    
    data.forEach((bet, index) => {
      const daysSinceFirst = Math.floor(
        (bet.timestamp.getTime() - firstTimestamp) / (24 * 60 * 60 * 1000)
      );
      
      cumulativeProfit += bet.profitPct;
      
      xValues.push(daysSinceFirst);
      yValues.push(cumulativeProfit);
    });

    // Perform linear regression
    const regression = new SimpleLinearRegression(xValues, yValues);
    
    // Calculate R-squared
    const rSquared = regression.score(xValues, yValues);
    
    // Calculate confidence based on R-squared and sample size
    const sampleSizeWeight = Math.min(data.length / 50, 1); // Weight based on sample size
    const confidence = Math.min(rSquared * 100 * sampleSizeWeight, 95);
    
    // Generate predictions
    const lastDay = Math.max(...xValues);
    const nextWeekDay = lastDay + 7;
    const nextMonthDay = lastDay + 30;
    
    const prediction = {
      nextWeek: {
        day: nextWeekDay,
        expectedCumulativeProfit: regression.predict(nextWeekDay),
        expectedDailyProfit: regression.slope
      },
      nextMonth: {
        day: nextMonthDay,
        expectedCumulativeProfit: regression.predict(nextMonthDay),
        expectedDailyProfit: regression.slope
      },
      trendDirection: regression.slope > 0 ? 'upward' : 'downward',
      volatility: calculateVolatility(yValues)
    };

    return {
      sport,
      bookmaker,
      market,
      trendType: 'linear_regression',
      coefficient: regression.slope,
      intercept: regression.intercept,
      rSquared: rSquared,
      sampleSize: data.length,
      confidence: confidence,
      prediction
    };

  } catch (error) {
    console.error('Linear regression computation failed:', error);
    return null;
  }
}

function calculateVolatility(values: number[]): number {
  if (values.length < 2) return 0;
  
  const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
  const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
  
  return Math.sqrt(variance);
}

// Additional utility functions for advanced analytics

export function computeMovingAverage(data: number[], window: number): number[] {
  const result: number[] = [];
  
  for (let i = window - 1; i < data.length; i++) {
    const slice = data.slice(i - window + 1, i + 1);
    const average = slice.reduce((sum, val) => sum + val, 0) / slice.length;
    result.push(average);
  }
  
  return result;
}

export function detectSeasonality(data: BetData[], period: number): {
  isPresent: boolean;
  strength: number;
  peaks: number[];
} {
  // Simple seasonality detection using autocorrelation
  const profits = data.map(d => d.profitPct);
  
  if (profits.length < period * 2) {
    return { isPresent: false, strength: 0, peaks: [] };
  }
  
  // Calculate autocorrelation at given period
  const mean = profits.reduce((sum, val) => sum + val, 0) / profits.length;
  const variance = profits.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / profits.length;
  
  let correlation = 0;
  const n = profits.length - period;
  
  for (let i = 0; i < n; i++) {
    correlation += (profits[i] - mean) * (profits[i + period] - mean);
  }
  
  correlation = correlation / (n * variance);
  
  const isPresent = Math.abs(correlation) > 0.3; // Threshold for seasonality
  const strength = Math.abs(correlation);
  
  // Find peaks in the data
  const peaks: number[] = [];
  for (let i = 1; i < profits.length - 1; i++) {
    if (profits[i] > profits[i - 1] && profits[i] > profits[i + 1]) {
      peaks.push(i);
    }
  }
  
  return { isPresent, strength, peaks };
}