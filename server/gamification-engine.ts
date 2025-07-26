import { eq, and, desc, sum, count, gte, lte } from 'drizzle-orm';
import { db } from './db';
import { 
  tipsterProfiles, 
  badges, 
  userBadges, 
  challenges, 
  userChallenges,
  tokenTransactions,
  stakingPools,
  userStakes,
  vestingSchedules,
  users
} from '@shared/schema';

export class GamificationEngine {
  // Award tokens for various activities
  async awardTokens(userId: number, amount: string, reason: string, referenceId?: string): Promise<void> {
    try {
      // Create token transaction
      await db.insert(tokenTransactions).values({
        userId,
        type: 'earn',
        amount,
        reason,
        referenceId,
        status: 'confirmed'
      });

      // Update tipster profile
      await db.update(tipsterProfiles)
        .set({ 
          tokensEarned: db.$sql`tokens_earned + ${amount}`,
          updatedAt: new Date()
        })
        .where(eq(tipsterProfiles.userId, userId));

      console.log(`[Gamification] Awarded ${amount} tokens to user ${userId} for ${reason}`);
    } catch (error) {
      console.error(`[Gamification] Error awarding tokens:`, error);
    }
  }

  // Process referral bonuses
  async processReferralBonus(referrerId: number, newUserId: number): Promise<void> {
    try {
      const baseReward = "50.00000000"; // 50 tokens
      const bonusReward = "25.00000000"; // 25 additional tokens

      // Award base referral bonus
      await this.awardTokens(referrerId, baseReward, 'Referral bonus', `referral_${newUserId}`);

      // Award bonus to new user
      await this.awardTokens(newUserId, bonusReward, 'Welcome referral bonus', `welcome_${referrerId}`);

      // Update referral count
      await db.update(tipsterProfiles)
        .set({ 
          referralCount: db.$sql`referral_count + 1`,
          updatedAt: new Date()
        })
        .where(eq(tipsterProfiles.userId, referrerId));

      // Create vesting schedule for 30% of tokens (6 month vesting)
      const vestingAmount = (parseFloat(baseReward) * 0.3).toFixed(8);
      const startDate = new Date();
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 6);

      await db.insert(vestingSchedules).values({
        userId: referrerId,
        totalAmount: vestingAmount,
        vestingPeriod: 180, // 6 months
        startDate,
        endDate,
        reason: 'referral_vesting'
      });

      console.log(`[Gamification] Processed referral bonus: ${referrerId} -> ${newUserId}`);
    } catch (error) {
      console.error(`[Gamification] Error processing referral:`, error);
    }
  }

  // Check and award badges
  async checkBadgeEligibility(userId: number): Promise<void> {
    try {
      // Get user's current stats
      const profile = await db.select()
        .from(tipsterProfiles)
        .where(eq(tipsterProfiles.userId, userId))
        .limit(1);

      if (!profile.length) return;

      const userProfile = profile[0];

      // Get all active badges user hasn't earned
      const earnedBadges = await db.select({ badgeId: userBadges.badgeId })
        .from(userBadges)
        .where(eq(userBadges.userId, userId));

      const earnedBadgeIds = earnedBadges.map(b => b.badgeId);

      const availableBadges = await db.select()
        .from(badges)
        .where(and(
          eq(badges.isActive, true),
          earnedBadgeIds.length > 0 ? 
            db.$sql`id NOT IN (${earnedBadgeIds.join(',')})` : 
            db.$sql`1=1`
        ));

      // Check each badge criteria
      for (const badge of availableBadges) {
        const criteria = badge.criteria as any;
        let eligible = false;

        switch (badge.category) {
          case 'betting':
            if (criteria.minBets && userProfile.totalBets >= criteria.minBets) eligible = true;
            if (criteria.minWinRate && parseFloat(userProfile.winRate) >= criteria.minWinRate) eligible = true;
            if (criteria.minROI && parseFloat(userProfile.totalROI) >= criteria.minROI) eligible = true;
            break;

          case 'social':
            if (criteria.minReferrals && userProfile.referralCount >= criteria.minReferrals) eligible = true;
            break;

          case 'milestone':
            if (criteria.minTokens && parseFloat(userProfile.tokensEarned) >= criteria.minTokens) eligible = true;
            if (criteria.minLevel && userProfile.level >= criteria.minLevel) eligible = true;
            if (criteria.minStreak && userProfile.streakDays >= criteria.minStreak) eligible = true;
            break;
        }

        if (eligible) {
          await this.awardBadge(userId, badge.id);
        }
      }
    } catch (error) {
      console.error(`[Gamification] Error checking badge eligibility:`, error);
    }
  }

  // Award a badge to user
  async awardBadge(userId: number, badgeId: number): Promise<void> {
    try {
      const badge = await db.select()
        .from(badges)
        .where(eq(badges.id, badgeId))
        .limit(1);

      if (!badge.length) return;

      // Award the badge
      await db.insert(userBadges).values({
        userId,
        badgeId,
        earnedAt: new Date()
      });

      // Award token and experience rewards
      const badgeData = badge[0];
      if (parseFloat(badgeData.tokenReward) > 0) {
        await this.awardTokens(userId, badgeData.tokenReward, `Badge: ${badgeData.name}`, `badge_${badgeId}`);
      }

      if (badgeData.experienceReward > 0) {
        await this.awardExperience(userId, badgeData.experienceReward);
      }

      console.log(`[Gamification] Awarded badge "${badgeData.name}" to user ${userId}`);
    } catch (error) {
      console.error(`[Gamification] Error awarding badge:`, error);
    }
  }

  // Award experience points and handle level ups
  async awardExperience(userId: number, points: number): Promise<void> {
    try {
      const profile = await db.select()
        .from(tipsterProfiles)
        .where(eq(tipsterProfiles.userId, userId))
        .limit(1);

      if (!profile.length) return;

      const currentXP = profile[0].experiencePoints;
      const currentLevel = profile[0].level;
      const newXP = currentXP + points;

      // Calculate new level (1000 XP per level)
      const newLevel = Math.floor(newXP / 1000) + 1;
      const leveledUp = newLevel > currentLevel;

      await db.update(tipsterProfiles)
        .set({
          experiencePoints: newXP,
          level: newLevel,
          updatedAt: new Date()
        })
        .where(eq(tipsterProfiles.userId, userId));

      // Award level up bonus tokens
      if (leveledUp) {
        const levelBonus = (newLevel * 10).toFixed(8); // 10 tokens per level
        await this.awardTokens(userId, levelBonus, `Level ${newLevel} bonus`, `level_${newLevel}`);
      }

      console.log(`[Gamification] Awarded ${points} XP to user ${userId}${leveledUp ? ` (Level up to ${newLevel}!)` : ''}`);
    } catch (error) {
      console.error(`[Gamification] Error awarding experience:`, error);
    }
  }

  // Create staking pool
  async createStakingPool(params: {
    name: string;
    description: string;
    minStake: string;
    maxStake?: string;
    apy: string;
    rewardPool: string;
    durationDays: number;
  }): Promise<number> {
    try {
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + params.durationDays);

      const result = await db.insert(stakingPools).values({
        name: params.name,
        description: params.description,
        minStake: params.minStake,
        maxStake: params.maxStake,
        apy: params.apy,
        rewardPool: params.rewardPool,
        startDate,
        endDate
      }).returning({ id: stakingPools.id });

      console.log(`[Gamification] Created staking pool: ${params.name}`);
      return result[0].id;
    } catch (error) {
      console.error(`[Gamification] Error creating staking pool:`, error);
      throw error;
    }
  }

  // Stake tokens in pool
  async stakeTokens(userId: number, poolId: number, amount: string): Promise<void> {
    try {
      // Check user has enough tokens
      const profile = await db.select()
        .from(tipsterProfiles)
        .where(eq(tipsterProfiles.userId, userId))
        .limit(1);

      if (!profile.length || parseFloat(profile[0].tokensEarned) < parseFloat(amount)) {
        throw new Error('Insufficient tokens for staking');
      }

      // Create stake record
      await db.insert(userStakes).values({
        userId,
        poolId,
        stakedAmount: amount
      });

      // Update user's staked tokens
      await db.update(tipsterProfiles)
        .set({
          tokensStaked: db.$sql`tokens_staked + ${amount}`,
          tokensEarned: db.$sql`tokens_earned - ${amount}`,
          updatedAt: new Date()
        })
        .where(eq(tipsterProfiles.userId, userId));

      // Update pool's total staked
      await db.update(stakingPools)
        .set({
          totalStaked: db.$sql`total_staked + ${amount}`
        })
        .where(eq(stakingPools.id, poolId));

      // Create transaction record
      await db.insert(tokenTransactions).values({
        userId,
        type: 'stake',
        amount: `-${amount}`,
        reason: 'Staking pool deposit',
        referenceId: `stake_${poolId}`,
        status: 'confirmed'
      });

      console.log(`[Gamification] User ${userId} staked ${amount} tokens in pool ${poolId}`);
    } catch (error) {
      console.error(`[Gamification] Error staking tokens:`, error);
      throw error;
    }
  }

  // Process daily rewards and challenges
  async processDailyRewards(): Promise<void> {
    try {
      console.log('[Gamification] Processing daily rewards...');

      // Award daily activity bonuses
      const activeUsers = await db.select()
        .from(tipsterProfiles)
        .where(gte(tipsterProfiles.lastActiveDate, new Date(Date.now() - 24 * 60 * 60 * 1000)));

      for (const user of activeUsers) {
        // Update streak
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (user.lastActiveDate && user.lastActiveDate >= yesterday) {
          const newStreak = user.streakDays + 1;
          const streakBonus = Math.min(newStreak, 30).toFixed(8); // Max 30 token bonus

          await db.update(tipsterProfiles)
            .set({
              streakDays: newStreak,
              longestStreak: Math.max(newStreak, user.longestStreak || 0),
              updatedAt: new Date()
            })
            .where(eq(tipsterProfiles.id, user.id));

          // Award streak bonus
          await this.awardTokens(user.userId, streakBonus, `Daily streak bonus (${newStreak} days)`, `streak_${newStreak}`);
        } else {
          // Reset streak
          await db.update(tipsterProfiles)
            .set({ streakDays: 0, updatedAt: new Date() })
            .where(eq(tipsterProfiles.id, user.id));
        }
      }

      // Process vesting schedules
      await this.processVestingSchedules();

      console.log('[Gamification] Daily rewards processed');
    } catch (error) {
      console.error('[Gamification] Error processing daily rewards:', error);
    }
  }

  // Process vesting schedules
  async processVestingSchedules(): Promise<void> {
    try {
      const activeVesting = await db.select()
        .from(vestingSchedules)
        .where(and(
          eq(vestingSchedules.isActive, true),
          lte(vestingSchedules.startDate, new Date()),
          gte(vestingSchedules.endDate, new Date())
        ));

      for (const schedule of activeVesting) {
        const totalDays = Math.floor((schedule.endDate.getTime() - schedule.startDate.getTime()) / (1000 * 60 * 60 * 24));
        const elapsedDays = Math.floor((Date.now() - schedule.startDate.getTime()) / (1000 * 60 * 60 * 24));
        
        const vestedPercentage = Math.min(elapsedDays / totalDays, 1);
        const totalVested = (parseFloat(schedule.totalAmount) * vestedPercentage).toFixed(8);
        const newlyVested = (parseFloat(totalVested) - parseFloat(schedule.vestedAmount)).toFixed(8);

        if (parseFloat(newlyVested) > 0) {
          // Update vesting schedule
          await db.update(vestingSchedules)
            .set({ vestedAmount: totalVested })
            .where(eq(vestingSchedules.id, schedule.id));

          // Award vested tokens
          await this.awardTokens(schedule.userId, newlyVested, `Vesting release: ${schedule.reason}`, `vesting_${schedule.id}`);
        }

        // Complete vesting if finished
        if (vestedPercentage >= 1) {
          await db.update(vestingSchedules)
            .set({ isActive: false })
            .where(eq(vestingSchedules.id, schedule.id));
        }
      }
    } catch (error) {
      console.error('[Gamification] Error processing vesting:', error);
    }
  }

  // Get user gamification stats
  async getUserStats(userId: number): Promise<any> {
    try {
      const profile = await db.select()
        .from(tipsterProfiles)
        .where(eq(tipsterProfiles.userId, userId))
        .limit(1);

      if (!profile.length) return null;

      const earnedBadges = await db.select({
        badge: badges,
        userBadge: userBadges
      })
      .from(userBadges)
      .innerJoin(badges, eq(badges.id, userBadges.badgeId))
      .where(eq(userBadges.userId, userId));

      const stakes = await db.select()
        .from(userStakes)
        .where(and(
          eq(userStakes.userId, userId),
          db.$sql`unstaked_at IS NULL`
        ));

      const recentTransactions = await db.select()
        .from(tokenTransactions)
        .where(eq(tokenTransactions.userId, userId))
        .orderBy(desc(tokenTransactions.createdAt))
        .limit(10);

      return {
        profile: profile[0],
        badges: earnedBadges,
        activeStakes: stakes,
        recentTransactions
      };
    } catch (error) {
      console.error('[Gamification] Error getting user stats:', error);
      return null;
    }
  }
}

// Singleton instance
let gamificationEngine: GamificationEngine | null = null;

export function getGamificationEngine(): GamificationEngine {
  if (!gamificationEngine) {
    gamificationEngine = new GamificationEngine();
  }
  return gamificationEngine;
}

// Initialize badges and challenges
export async function initializeGamificationSystem(): Promise<void> {
  try {
    console.log('[Gamification] Initializing system...');

    // Initialize default badges
    const defaultBadges = [
      {
        name: 'First Steps',
        description: 'Place your first bet',
        icon: 'Trophy',
        category: 'milestone',
        rarity: 'common',
        criteria: { minBets: 1 },
        tokenReward: '10.00000000',
        experienceReward: 100
      },
      {
        name: 'High Roller',
        description: 'Stake over 1000 tokens',
        icon: 'DollarSign',
        category: 'betting',
        rarity: 'rare',
        criteria: { minTokens: 1000 },
        tokenReward: '100.00000000',
        experienceReward: 500
      },
      {
        name: 'Referral Master',
        description: 'Refer 10 friends',
        icon: 'Users',
        category: 'social',
        rarity: 'epic',
        criteria: { minReferrals: 10 },
        tokenReward: '500.00000000',
        experienceReward: 1000
      },
      {
        name: 'Streak Legend',
        description: 'Maintain a 30-day activity streak',
        icon: 'Zap',
        category: 'milestone',
        rarity: 'legendary',
        criteria: { minStreak: 30 },
        tokenReward: '1000.00000000',
        experienceReward: 2000
      }
    ];

    for (const badge of defaultBadges) {
      try {
        await db.insert(badges).values(badge).onConflictDoNothing();
      } catch (error) {
        // Badge might already exist
      }
    }

    // Initialize default staking pools
    const engine = getGamificationEngine();
    try {
      await engine.createStakingPool({
        name: 'Genesis Pool',
        description: 'High-yield staking pool for early adopters',
        minStake: '100.00000000',
        maxStake: '10000.00000000',
        apy: '25.00',
        rewardPool: '50000.00000000',
        durationDays: 90
      });
    } catch (error) {
      // Pool might already exist
    }

    console.log('[Gamification] System initialized successfully');
  } catch (error) {
    console.error('[Gamification] Error initializing system:', error);
  }
}