import Stripe from "stripe";
import { db } from "./db";
import { stripePayments, stripeWebhooks, userSubscriptions, users, plans } from "@shared/schema";
import { eq } from "drizzle-orm";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

interface CreateCheckoutSessionOptions {
  userId: number;
  planId: number;
  successUrl: string;
  cancelUrl: string;
  couponCode?: string;
  trial?: boolean;
}

interface ProRataOptions {
  userId: number;
  newPlanId: number;
  billingCycleAnchor?: number;
}

export class StripeService {
  
  // Create checkout session for subscription
  async createCheckoutSession(options: CreateCheckoutSessionOptions): Promise<Stripe.Checkout.Session> {
    const { userId, planId, successUrl, cancelUrl, couponCode, trial } = options;
    
    // Get user and plan details
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    const [plan] = await db.select().from(plans).where(eq(plans.id, planId));
    
    if (!user || !plan) {
      throw new Error('User or plan not found');
    }

    // Get or create Stripe customer
    let customerId = user.stripeCustomerId;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name || user.username,
        metadata: { userId: user.id.toString() }
      });
      customerId = customer.id;
      
      // Update user with Stripe customer ID
      await db.update(users)
        .set({ stripeCustomerId: customerId })
        .where(eq(users.id, userId));
    }

    // Build session parameters
    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'usd',
          product_data: {
            name: plan.name,
            description: `${plan.type} plan - ${plan.features?.join(', ') || 'Premium features'}`,
          },
          unit_amount: Math.round(parseFloat(plan.price.toString()) * 100),
          recurring: {
            interval: plan.billingInterval as 'month' | 'year' || 'month',
          },
        },
        quantity: 1,
      }],
      mode: 'subscription',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        userId: user.id.toString(),
        planId: plan.id.toString(),
      },
      subscription_data: {
        metadata: {
          userId: user.id.toString(),
          planId: plan.id.toString(),
        },
      },
    };

    // Add trial if specified
    if (trial) {
      sessionParams.subscription_data!.trial_period_days = 14;
    }

    // Add coupon if provided
    if (couponCode) {
      sessionParams.discounts = [{
        coupon: couponCode,
      }];
    }

    return await stripe.checkout.sessions.create(sessionParams);
  }

  // Handle pro-rata billing for plan upgrades
  async handleProRataBilling(options: ProRataOptions): Promise<Stripe.Subscription> {
    const { userId, newPlanId, billingCycleAnchor } = options;
    
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    const [newPlan] = await db.select().from(plans).where(eq(plans.id, newPlanId));
    
    if (!user?.stripeSubscriptionId || !newPlan) {
      throw new Error('User subscription or new plan not found');
    }

    // Get current subscription
    const subscription = await stripe.subscriptions.retrieve(user.stripeSubscriptionId);
    
    // Update subscription with new plan
    const updatedSubscription = await stripe.subscriptions.update(user.stripeSubscriptionId, {
      items: [{
        id: subscription.items.data[0].id,
        price_data: {
          currency: 'usd',
          product_data: {
            name: newPlan.name,
          },
          unit_amount: Math.round(parseFloat(newPlan.price.toString()) * 100),
          recurring: {
            interval: newPlan.billingInterval as 'month' | 'year' || 'month',
          },
        },
      }],
      billing_cycle_anchor: billingCycleAnchor || 'now',
      proration_behavior: 'create_prorations',
    });

    // Update user's plan
    await db.update(users)
      .set({ planId: newPlanId })
      .where(eq(users.id, userId));

    return updatedSubscription;
  }

  // Create payment intent for one-time payments
  async createPaymentIntent(amount: number, currency: string = 'usd', customerId?: string): Promise<Stripe.PaymentIntent> {
    return await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency,
      customer: customerId,
      automatic_payment_methods: {
        enabled: true,
      },
    });
  }

  // Process webhook events
  async processWebhook(eventId: string, eventType: string, eventData: any): Promise<void> {
    try {
      // Check if webhook already processed
      const existingWebhook = await db.select()
        .from(stripeWebhooks)
        .where(eq(stripeWebhooks.stripeEventId, eventId));
      
      if (existingWebhook.length > 0) {
        console.log('Webhook already processed:', eventId);
        return;
      }

      // Record webhook attempt
      await db.insert(stripeWebhooks).values({
        stripeEventId: eventId,
        eventType,
        eventData,
        status: 'processing',
      });

      // Process based on event type
      switch (eventType) {
        case 'checkout.session.completed':
          await this.handleCheckoutCompleted(eventData);
          break;
        case 'customer.subscription.created':
          await this.handleSubscriptionCreated(eventData);
          break;
        case 'customer.subscription.updated':
          await this.handleSubscriptionUpdated(eventData);
          break;
        case 'customer.subscription.deleted':
          await this.handleSubscriptionCanceled(eventData);
          break;
        case 'invoice.payment_succeeded':
          await this.handlePaymentSucceeded(eventData);
          break;
        case 'invoice.payment_failed':
          await this.handlePaymentFailed(eventData);
          break;
        default:
          console.log('Unhandled webhook event:', eventType);
      }

      // Mark webhook as processed
      await db.update(stripeWebhooks)
        .set({ 
          status: 'processed', 
          processedAt: new Date() 
        })
        .where(eq(stripeWebhooks.stripeEventId, eventId));

    } catch (error) {
      console.error('Webhook processing error:', error);
      
      // Update webhook with error
      await db.update(stripeWebhooks)
        .set({ 
          status: 'failed', 
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
          attemptCount: 1
        })
        .where(eq(stripeWebhooks.stripeEventId, eventId));
      
      throw error;
    }
  }

  private async handleCheckoutCompleted(session: Stripe.Checkout.Session): Promise<void> {
    const userId = parseInt(session.metadata?.userId || '0');
    const planId = parseInt(session.metadata?.planId || '0');
    
    if (!userId || !planId) return;

    // Record payment
    await db.insert(stripePayments).values({
      userId,
      stripePaymentIntentId: session.payment_intent as string,
      stripeCustomerId: session.customer as string,
      amount: (session.amount_total || 0) / 100,
      currency: session.currency || 'usd',
      status: 'succeeded',
      planId,
    });

    // Update user plan
    await db.update(users)
      .set({ 
        planId,
        stripeCustomerId: session.customer as string,
        stripeSubscriptionId: session.subscription as string
      })
      .where(eq(users.id, userId));
  }

  private async handleSubscriptionCreated(subscription: Stripe.Subscription): Promise<void> {
    const userId = parseInt(subscription.metadata?.userId || '0');
    if (!userId) return;

    await db.insert(userSubscriptions).values({
      userId,
      stripeSubscriptionId: subscription.id,
      status: subscription.status as any,
      currentPeriodStart: new Date(subscription.current_period_start * 1000),
      currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
    });
  }

  private async handleSubscriptionUpdated(subscription: Stripe.Subscription): Promise<void> {
    await db.update(userSubscriptions)
      .set({
        status: subscription.status as any,
        currentPeriodStart: new Date(subscription.current_period_start * 1000),
        currentPeriodEnd: new Date(subscription.current_period_end * 1000),
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
        updatedAt: new Date(),
      })
      .where(eq(userSubscriptions.stripeSubscriptionId, subscription.id));
  }

  private async handleSubscriptionCanceled(subscription: Stripe.Subscription): Promise<void> {
    await db.update(userSubscriptions)
      .set({
        status: 'canceled',
        canceledAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(userSubscriptions.stripeSubscriptionId, subscription.id));
  }

  private async handlePaymentSucceeded(invoice: Stripe.Invoice): Promise<void> {
    if (invoice.subscription) {
      await db.update(stripePayments)
        .set({ status: 'succeeded' })
        .where(eq(stripePayments.stripePaymentIntentId, invoice.payment_intent as string));
    }
  }

  private async handlePaymentFailed(invoice: Stripe.Invoice): Promise<void> {
    if (invoice.subscription) {
      await db.update(stripePayments)
        .set({ status: 'failed' })
        .where(eq(stripePayments.stripePaymentIntentId, invoice.payment_intent as string));
    }
  }

  // Cancel subscription
  async cancelSubscription(subscriptionId: string, immediately: boolean = false): Promise<Stripe.Subscription> {
    if (immediately) {
      return await stripe.subscriptions.cancel(subscriptionId);
    } else {
      return await stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: true,
      });
    }
  }

  // Create refund
  async createRefund(paymentIntentId: string, amount?: number, reason?: string): Promise<Stripe.Refund> {
    return await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amount ? Math.round(amount * 100) : undefined,
      reason: reason as any,
    });
  }
}

export const stripeService = new StripeService();