import type { Request, Response } from 'express';
import { storage } from '../../../../server/storage';

interface BookmakerCredentials {
  username: string;
  password: string;
  apiKey?: string;
}

interface PlaceBetRequest {
  surebet_id: number;
  credentials: { [bookmakerSlug: string]: BookmakerCredentials };
  stakes: { [bookmakerSlug: string]: number };
}

interface BetResult {
  bookmakerSlug: string;
  success: boolean;
  betId?: string;
  stake: number;
  odds: string;
  selection: string;
  error?: string;
  timestamp: Date;
}

// Mock external bookmaker API calls
async function placeBetWithBookmaker(
  bookmakerSlug: string,
  credentials: BookmakerCredentials,
  betDetails: {
    eventId: string;
    selection: string;
    odds: string;
    stake: number;
  }
): Promise<{ success: boolean; betId?: string; error?: string }> {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
  
  // Mock different bookmaker API responses
  const simulateSuccess = Math.random() > 0.2; // 80% success rate
  
  if (!simulateSuccess) {
    const errors = [
      'Insufficient balance',
      'Market suspended',
      'Odds changed',
      'Authentication failed',
      'Stake below minimum',
      'Account restricted'
    ];
    return {
      success: false,
      error: errors[Math.floor(Math.random() * errors.length)]
    };
  }
  
  return {
    success: true,
    betId: `${bookmakerSlug}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };
}

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { surebet_id, credentials, stakes }: PlaceBetRequest = req.body;

    if (!surebet_id || !credentials || !stakes) {
      return res.status(400).json({ 
        error: 'Missing required fields: surebet_id, credentials, stakes' 
      });
    }

    // Get the surebet details
    const sureBet = await storage.getSureBetById(surebet_id);
    if (!sureBet) {
      return res.status(404).json({ error: 'SureBet not found' });
    }

    // Check if surebet is still active
    if (sureBet.expiresAt && new Date() > new Date(sureBet.expiresAt)) {
      return res.status(400).json({ error: 'SureBet has expired' });
    }

    const results: BetResult[] = [];
    let totalSuccessfulBets = 0;
    let totalStakeAttempted = 0;
    let totalStakeSuccessful = 0;

    // Place bets with each bookmaker
    for (const leg of sureBet.legs) {
      const bookmakerSlug = leg.odd.bookmaker.slug;
      const bookmakerCredentials = credentials[bookmakerSlug];
      const stake = stakes[bookmakerSlug];

      if (!bookmakerCredentials || !stake) {
        results.push({
          bookmakerSlug,
          success: false,
          stake: stake || 0,
          odds: leg.odd.odds,
          selection: leg.odd.selection,
          error: 'Missing credentials or stake',
          timestamp: new Date(),
        });
        continue;
      }

      totalStakeAttempted += stake;

      try {
        const betResult = await placeBetWithBookmaker(
          bookmakerSlug,
          bookmakerCredentials,
          {
            eventId: sureBet.market.eventId,
            selection: leg.odd.selection,
            odds: leg.odd.odds,
            stake,
          }
        );

        if (betResult.success) {
          totalSuccessfulBets++;
          totalStakeSuccessful += stake;
        }

        results.push({
          bookmakerSlug,
          success: betResult.success,
          betId: betResult.betId,
          stake,
          odds: leg.odd.odds,
          selection: leg.odd.selection,
          error: betResult.error,
          timestamp: new Date(),
        });
      } catch (error: any) {
        results.push({
          bookmakerSlug,
          success: false,
          stake,
          odds: leg.odd.odds,
          selection: leg.odd.selection,
          error: error.message || 'API call failed',
          timestamp: new Date(),
        });
      }
    }

    // Calculate overall result
    const allBetsSuccessful = totalSuccessfulBets === sureBet.legs.length;
    const partialSuccess = totalSuccessfulBets > 0 && totalSuccessfulBets < sureBet.legs.length;
    
    let expectedProfit = 0;
    if (allBetsSuccessful) {
      // Calculate guaranteed profit if all bets were placed
      const minReturn = Math.min(...results
        .filter(r => r.success)
        .map(r => r.stake * parseFloat(r.odds))
      );
      expectedProfit = minReturn - totalStakeSuccessful;
    }

    // Log the betting attempt (in a real app, this would go to a database)
    const betLog = {
      surebetId: surebet_id,
      timestamp: new Date(),
      totalStakeAttempted,
      totalStakeSuccessful,
      totalBetsAttempted: sureBet.legs.length,
      totalBetsSuccessful: totalSuccessfulBets,
      allBetsSuccessful,
      partialSuccess,
      expectedProfit,
      results,
    };

    console.log('Bet placement attempt logged:', betLog);

    res.json({
      success: allBetsSuccessful,
      partialSuccess,
      summary: {
        totalBetsAttempted: sureBet.legs.length,
        totalBetsSuccessful: totalSuccessfulBets,
        totalStakeAttempted,
        totalStakeSuccessful,
        expectedProfit: allBetsSuccessful ? expectedProfit : 0,
        riskAmount: partialSuccess ? totalStakeSuccessful : 0,
      },
      results,
      message: allBetsSuccessful 
        ? 'All bets placed successfully. Profit guaranteed!'
        : partialSuccess 
        ? 'Some bets failed. You may have exposure risk.'
        : 'All bets failed. No money was staked.',
    });
  } catch (error: any) {
    console.error('Error placing bets:', error);
    res.status(500).json({ error: 'Failed to place bets' });
  }
}