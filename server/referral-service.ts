import { db } from "./db";
import { 
  users, 
  referralPrograms, 
  referralTransactions, 
  stripePayments 
} from "@shared/schema";
import { eq, and, sum, count, desc, gte } from "drizzle-orm";
import { stripeService } from "./stripe-service";

interface ReferralBonus {
  signupBonus: number;
  commissionPercentage: number;
  minPayout: number;
}

export class ReferralService {
  
  // Generate unique referral code
  generateReferralCode(username: string): string {
    const prefix = username.slice(0, 4).toUpperCase();
    const randomSuffix = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}${randomSuffix}`;
  }

  // Create referral code for user
  async createReferralCode(userId: number): Promise<string> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user) throw new Error('User not found');

    if (user.referralCode) {
      return user.referralCode;
    }

    const referralCode = this.generateReferralCode(user.username);
    
    await db.update(users)
      .set({ referralCode })
      .where(eq(users.id, userId));

    return referralCode;
  }

  // Apply referral code during signup
  async applyReferralCode(newUserId: number, referralCode: string): Promise<boolean> {
    try {
      // Find referrer by code
      const [referrer] = await db.select()
        .from(users)
        .where(eq(users.referralCode, referralCode));

      if (!referrer || referrer.id === newUserId) {
        return false; // Invalid code or self-referral
      }

      // Get active referral program
      const [program] = await db.select()
        .from(referralPrograms)
        .where(and(
          eq(referralPrograms.isActive, true),
          eq(referralPrograms.name, 'Default Signup Bonus')
        ));

      if (!program) return false;

      // Update new user with referrer
      await db.update(users)
        .set({ referredBy: referrer.id })
        .where(eq(users.id, newUserId));

      // Award signup bonus to referrer
      await this.awardSignupBonus(referrer.id, newUserId, program.id);

      return true;
    } catch (error) {
      console.error('Error applying referral code:', error);
      return false;
    }
  }

  // Award signup bonus
  private async awardSignupBonus(referrerId: number, refereeId: number, programId: number): Promise<void> {
    const [program] = await db.select().from(referralPrograms).where(eq(referralPrograms.id, programId));
    if (!program) return;

    // Create bonus transaction
    await db.insert(referralTransactions).values({
      referrerId,
      refereeId,
      programId,
      transactionType: 'signup_bonus',
      amount: program.bonusAmount,
      currency: program.bonusCurrency,
      status: 'approved',
    });

    // Update referrer earnings
    const currentEarnings = await this.getReferralEarnings(referrerId);
    await db.update(users)
      .set({ 
        referralEarnings: (parseFloat(currentEarnings.toString()) + parseFloat(program.bonusAmount.toString())).toFixed(2)
      })
      .where(eq(users.id, referrerId));
  }

  // Award commission on payment
  async awardCommission(paymentId: number): Promise<void> {
    try {
      const [payment] = await db.select({
        payment: stripePayments,
        user: users
      })
      .from(stripePayments)
      .leftJoin(users, eq(stripePayments.userId, users.id))
      .where(eq(stripePayments.id, paymentId));

      if (!payment.user?.referredBy) return; // No referrer

      // Get active commission program
      const [program] = await db.select()
        .from(referralPrograms)
        .where(and(
          eq(referralPrograms.isActive, true),
          eq(referralPrograms.name, 'Commission Program')
        ));

      if (!program || parseFloat(program.commissionPercentage.toString()) === 0) return;

      const commissionAmount = parseFloat(payment.payment.amount.toString()) * 
                              (parseFloat(program.commissionPercentage.toString()) / 100);

      // Create commission transaction
      await db.insert(referralTransactions).values({
        referrerId: payment.user.referredBy,
        refereeId: payment.user.id,
        programId: program.id,
        transactionType: 'commission',
        amount: commissionAmount.toFixed(2),
        currency: payment.payment.currency,
        status: 'approved',
        metadata: { paymentId: payment.payment.id },
      });

      // Update referrer earnings
      const currentEarnings = await this.getReferralEarnings(payment.user.referredBy);
      await db.update(users)
        .set({ 
          referralEarnings: (parseFloat(currentEarnings.toString()) + commissionAmount).toFixed(2)
        })
        .where(eq(users.id, payment.user.referredBy));

    } catch (error) {
      console.error('Error awarding commission:', error);
    }
  }

  // Get referral earnings
  async getReferralEarnings(userId: number): Promise<string> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    return user?.referralEarnings || '0.00';
  }

  // Get referral statistics
  async getReferralStats(userId: number) {
    // Get referrals count
    const referralsCount = await db.select({ count: count() })
      .from(users)
      .where(eq(users.referredBy, userId));

    // Get total earnings
    const totalEarnings = await db.select({ 
      total: sum(referralTransactions.amount)
    })
    .from(referralTransactions)
    .where(and(
      eq(referralTransactions.referrerId, userId),
      eq(referralTransactions.status, 'approved')
    ));

    // Get recent transactions
    const recentTransactions = await db.select({
      transaction: referralTransactions,
      referee: {
        username: users.username,
        email: users.email
      }
    })
    .from(referralTransactions)
    .leftJoin(users, eq(referralTransactions.refereeId, users.id))
    .where(eq(referralTransactions.referrerId, userId))
    .orderBy(desc(referralTransactions.createdAt))
    .limit(10);

    // Get pending payouts
    const pendingPayouts = await db.select({ 
      total: sum(referralTransactions.amount)
    })
    .from(referralTransactions)
    .where(and(
      eq(referralTransactions.referrerId, userId),
      eq(referralTransactions.status, 'approved'),
      eq(referralTransactions.transactionType, 'commission')
    ));

    return {
      referralsCount: referralsCount[0]?.count || 0,
      totalEarnings: totalEarnings[0]?.total || '0.00',
      pendingPayouts: pendingPayouts[0]?.total || '0.00',
      recentTransactions,
    };
  }

  // Request payout
  async requestPayout(userId: number, amount: number, payoutMethod: string = 'stripe'): Promise<boolean> {
    try {
      const currentEarnings = parseFloat(await this.getReferralEarnings(userId));
      
      // Get minimum payout amount
      const [program] = await db.select()
        .from(referralPrograms)
        .where(eq(referralPrograms.isActive, true));

      const minPayout = parseFloat(program?.minPayoutAmount?.toString() || '50.00');

      if (amount < minPayout || amount > currentEarnings) {
        throw new Error(`Invalid payout amount. Min: $${minPayout}, Available: $${currentEarnings}`);
      }

      // Create payout transaction
      const [payoutTransaction] = await db.insert(referralTransactions).values({
        referrerId: userId,
        refereeId: userId, // Self for payout
        programId: program?.id || 1,
        transactionType: 'payout',
        amount: (-amount).toFixed(2), // Negative for deduction
        currency: 'USD',
        status: 'pending',
        payoutMethod,
      }).returning();

      // Process payout via Stripe (if method is stripe)
      if (payoutMethod === 'stripe') {
        const [user] = await db.select().from(users).where(eq(users.id, userId));
        if (user?.stripeCustomerId) {
          try {
            // Create Stripe transfer/payout
            // Note: This would require Stripe Connect for real implementation
            console.log(`Processing $${amount} payout to Stripe customer ${user.stripeCustomerId}`);
            
            // Mark as paid (in real implementation, this would be after successful transfer)
            await db.update(referralTransactions)
              .set({ 
                status: 'paid', 
                paidAt: new Date(),
                payoutReference: `stripe_payout_${Date.now()}`
              })
              .where(eq(referralTransactions.id, payoutTransaction.id));

            // Update user earnings
            await db.update(users)
              .set({ 
                referralEarnings: (currentEarnings - amount).toFixed(2)
              })
              .where(eq(users.id, userId));

            return true;
          } catch (stripeError) {
            // Mark payout as failed
            await db.update(referralTransactions)
              .set({ status: 'cancelled' })
              .where(eq(referralTransactions.id, payoutTransaction.id));
            throw stripeError;
          }
        }
      }

      return true;
    } catch (error) {
      console.error('Error processing payout:', error);
      return false;
    }
  }

  // Get partner dashboard data
  async getPartnerDashboard(userId: number) {
    const stats = await this.getReferralStats(userId);
    
    // Get conversion rates
    const thisMonth = new Date();
    thisMonth.setDate(1);
    
    const monthlyReferrals = await db.select({ count: count() })
      .from(users)
      .where(and(
        eq(users.referredBy, userId),
        gte(users.createdAt, thisMonth)
      ));

    const monthlyEarnings = await db.select({ 
      total: sum(referralTransactions.amount)
    })
    .from(referralTransactions)
    .where(and(
      eq(referralTransactions.referrerId, userId),
      eq(referralTransactions.status, 'approved'),
      gte(referralTransactions.createdAt, thisMonth)
    ));

    return {
      ...stats,
      monthlyReferrals: monthlyReferrals[0]?.count || 0,
      monthlyEarnings: monthlyEarnings[0]?.total || '0.00',
      conversionRate: 0.15, // Mock conversion rate
      avgOrderValue: 29.99, // Mock AOV
    };
  }

  // Initialize default referral programs
  async initializeDefaultPrograms(): Promise<void> {
    try {
      // Check if programs already exist
      const existingPrograms = await db.select().from(referralPrograms);
      if (existingPrograms.length > 0) return;

      // Create default signup bonus program
      await db.insert(referralPrograms).values({
        name: 'Default Signup Bonus',
        bonusAmount: '10.00',
        bonusCurrency: 'USD',
        commissionPercentage: '0.00',
        minPayoutAmount: '50.00',
        isActive: true,
        termsAndConditions: 'Earn $10 for each friend who signs up and makes their first purchase.',
      });

      // Create commission program
      await db.insert(referralPrograms).values({
        name: 'Commission Program',
        bonusAmount: '0.00',
        bonusCurrency: 'USD',
        commissionPercentage: '10.00',
        minPayoutAmount: '50.00',
        isActive: true,
        termsAndConditions: 'Earn 10% commission on all purchases made by your referrals.',
      });

      console.log('Default referral programs initialized');
    } catch (error) {
      console.error('Error initializing referral programs:', error);
    }
  }
}

export const referralService = new ReferralService();