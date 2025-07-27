
import { db } from '../db';
import { bookmakers } from '@shared/schema';
import { eq, sql } from 'drizzle-orm';

export interface BonusOffer {
  id: string;
  bookmakerId: string;
  title: string;
  description: string;
  value: number;
  currency: string;
  type: 'welcome' | 'deposit_match' | 'free_bet' | 'cashback' | 'odds_boost';
  minDeposit?: number;
  maxBonus?: number;
  wagering: number;
  validUntil: Date;
  countries: string[];
  affiliateCommission: number; // Percentage we earn
  isActive: boolean;
}

export class BonusTracker {
  
  // Get all active bonuses for user's country
  async getAvailableBonuses(userId: string, userCountry: string): Promise<BonusOffer[]> {
    const bonuses = await db.execute(sql`
      SELECT 
        b.id,
        b.bookmaker_id,
        bm.name as bookmaker_name,
        b.title,
        b.description,
        b.value,
        b.currency,
        b.type,
        b.min_deposit,
        b.max_bonus,
        b.wagering,
        b.valid_until,
        b.affiliate_commission,
        b.countries
      FROM bonus_offers b
      JOIN bookmakers bm ON b.bookmaker_id = bm.id
      WHERE b.is_active = true
        AND b.valid_until > NOW()
        AND (b.countries = '{}' OR ${userCountry} = ANY(b.countries))
        AND b.bookmaker_id NOT IN (
          SELECT bookmaker_id FROM user_claimed_bonuses 
          WHERE user_id = ${userId}
        )
      ORDER BY b.affiliate_commission DESC, b.value DESC
    `);
    
    return bonuses.rows as BonusOffer[];
  }

  // Track when user claims a bonus
  async trackBonusClaim(userId: string, bonusId: string, bookmakerId: string): Promise<void> {
    await db.execute(sql`
      INSERT INTO user_claimed_bonuses (user_id, bonus_id, bookmaker_id, claimed_at)
      VALUES (${userId}, ${bonusId}, ${bookmakerId}, NOW())
      ON CONFLICT (user_id, bonus_id) DO NOTHING
    `);

    // Update our commission tracking
    await db.execute(sql`
      INSERT INTO affiliate_conversions (
        user_id, 
        bookmaker_id, 
        bonus_id, 
        conversion_type, 
        estimated_commission,
        status
      ) VALUES (
        ${userId}, 
        ${bookmakerId}, 
        ${bonusId}, 
        'bonus_signup',
        (SELECT affiliate_commission FROM bonus_offers WHERE id = ${bonusId}),
        'pending'
      )
    `);
  }

  // Get personalized bonus recommendations based on user betting patterns
  async getPersonalizedBonuses(userId: string): Promise<BonusOffer[]> {
    const userPreferences = await this.getUserBettingPreferences(userId);
    const userCountry = await this.getUserCountry(userId);
    
    const bonuses = await this.getAvailableBonuses(userId, userCountry);
    
    // Sort bonuses based on user preferences and our commission
    return bonuses.sort((a, b) => {
      let scoreA = a.affiliateCommission * 10; // Our primary metric
      let scoreB = b.affiliateCommission * 10;
      
      // Bonus for matching user preferences
      if (userPreferences.preferredSports.includes(a.bookmakerId)) scoreA += 20;
      if (userPreferences.preferredSports.includes(b.bookmakerId)) scoreB += 20;
      
      // Bonus for higher value offers
      scoreA += (a.value / 100);
      scoreB += (b.value / 100);
      
      return scoreB - scoreA;
    });
  }

  private async getUserBettingPreferences(userId: string) {
    // Analyze user's betting history to understand preferences
    const result = await db.execute(sql`
      SELECT 
        sport,
        COUNT(*) as bet_count,
        AVG(stake) as avg_stake
      FROM user_bets 
      WHERE user_id = ${userId}
        AND created_at > NOW() - INTERVAL '30 days'
      GROUP BY sport
      ORDER BY bet_count DESC
    `);
    
    return {
      preferredSports: result.rows.map(r => r.sport),
      avgStake: result.rows[0]?.avg_stake || 0
    };
  }

  private async getUserCountry(userId: string): Promise<string> {
    const result = await db.execute(sql`
      SELECT country FROM users WHERE external_id = ${userId}
    `);
    return result.rows[0]?.country || 'GB';
  }
}
