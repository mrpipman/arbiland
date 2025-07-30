import { pgTable, text, serial, integer, decimal, timestamp, boolean, json, uuid, varchar, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

// Users table with advanced profile data
export const users: any = pgTable('users', {
  id: serial('id').primaryKey(),
  externalId: text('external_id').unique().notNull(),
  email: text('email').unique().notNull(),
  username: text('username').unique(),
  firstName: text('first_name'),
  lastName: text('last_name'),
  avatar: text('avatar'),
  plan: text('plan').default('free'), // free, basics, standard, premium
  role: text('role').default('user'), // admin, user  
  subscriptionStatus: text('subscription_status').default('trial'), // trial, active, expired
  subscriptionId: text('subscription_id'),
  trialEndsAt: timestamp('trial_ends_at'),
  subscriptionExpiresAt: timestamp('subscription_expires_at'),
  isActive: boolean('is_active').default(true),
  riskProfile: text('risk_profile').default('moderate'), // conservative, moderate, aggressive
  preferredCurrency: text('preferred_currency').default('EUR'),
  timezone: text('timezone').default('UTC'),
  language: text('language').default('en'),
  kycStatus: text('kyc_status').default('pending'), // pending, verified, rejected
  totalDeposited: decimal('total_deposited', { precision: 15, scale: 2 }).default('0'),
  totalWithdrawn: decimal('total_withdrawn', { precision: 15, scale: 2 }).default('0'),
  totalProfit: decimal('total_profit', { precision: 15, scale: 2 }).default('0'),
  winRate: decimal('win_rate', { precision: 5, scale: 2 }).default('0'),
  // 2FA Fields
  twoFactorEnabled: boolean('two_factor_enabled').default(false),
  twoFactorSecret: text('two_factor_secret'), // encrypted TOTP secret
  backupCodes: text('backup_codes').array(), // encrypted backup codes
  lastTwoFactorAt: timestamp('last_two_factor_at'),
  
  // Affiliate Program Fields
  referralCode: text('referral_code').unique(),
  referredBy: integer('referred_by').references(() => users.id),
  affiliateStatus: text('affiliate_status').default('inactive'), // inactive, active, suspended
  totalReferrals: integer('total_referrals').default(0),
  totalCommissionEarned: decimal('total_commission_earned', { precision: 15, scale: 2 }).default('0'),
  pendingCommission: decimal('pending_commission', { precision: 15, scale: 2 }).default('0'),
  lastPayoutAt: timestamp('last_payout_at'),
  
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

// Advanced bookmaker management with ML scoring
export const bookmakers = pgTable('bookmakers', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  displayName: text('display_name').notNull(),
  website: text('website'),
  country: text('country'),
  license: text('license'),
  currency: text('currency').array(),
  languages: text('languages').array(),
  sports: text('sports').array(),
  markets: text('markets').array(),
  isActive: boolean('is_active').default(true),
  trustScore: decimal('trust_score', { precision: 3, scale: 2 }).default('0'),
  liquidityScore: decimal('liquidity_score', { precision: 3, scale: 2 }).default('0'),
  speedScore: decimal('speed_score', { precision: 3, scale: 2 }).default('0'),
  restrictionLevel: text('restriction_level').default('low'), // low, medium, high
  maxStake: decimal('max_stake', { precision: 15, scale: 2 }),
  minStake: decimal('min_stake', { precision: 15, scale: 2 }),
  avgResponseTime: integer('avg_response_time'), // in milliseconds
  apiEndpoint: text('api_endpoint'),
  apiKey: text('api_key'),
  oddsFormat: text('odds_format').default('decimal'), // decimal, fractional, american
  marginAverage: decimal('margin_average', { precision: 5, scale: 2 }),
  payoutSpeed: integer('payout_speed'), // hours
  kycRequired: boolean('kyc_required').default(true),
  geoRestrictions: text('geo_restrictions').array(),
  bonusTypes: text('bonus_types').array(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
}, (table) => ({
  nameIdx: index('bookmaker_name_idx').on(table.name),
  countryIdx: index('bookmaker_country_idx').on(table.country),
  activeIdx: index('bookmaker_active_idx').on(table.isActive)
}));

// Real-time odds tracking with advanced analytics
export const odds = pgTable('odds', {
  id: serial('id').primaryKey(),
  eventId: text('event_id').notNull(),
  bookmakerId: integer('bookmaker_id').references(() => bookmakers.id),
  market: text('market').notNull(),
  selection: text('selection').notNull(),
  odds: decimal('odds', { precision: 10, scale: 3 }).notNull(),
  previousOdds: decimal('previous_odds', { precision: 10, scale: 3 }),
  oddsMovement: text('odds_movement'), // up, down, stable
  volume: decimal('volume', { precision: 15, scale: 2 }),
  liquidity: decimal('liquidity', { precision: 15, scale: 2 }),
  maxStake: decimal('max_stake', { precision: 15, scale: 2 }),
  isActive: boolean('is_active').default(true),
  confidence: decimal('confidence', { precision: 3, scale: 2 }).default('100'),
  lastUpdated: timestamp('last_updated').defaultNow(),
  createdAt: timestamp('created_at').defaultNow()
}, (table) => ({
  eventMarketIdx: index('odds_event_market_idx').on(table.eventId, table.market),
  bookmakerIdx: index('odds_bookmaker_idx').on(table.bookmakerId),
  activeIdx: index('odds_active_idx').on(table.isActive),
  timestampIdx: index('odds_timestamp_idx').on(table.lastUpdated)
}));

// Simplified opportunities table matching actual database
export const opportunities = pgTable('opportunities', {
  id: uuid('id').primaryKey().defaultRandom(),
  eventId: uuid('event_id').notNull(),
  sport: text('sport'),
  league: text('league'),
  homeTeam: text('home_team'),
  awayTeam: text('away_team'),
  market: text('market').notNull(),
  type: text('type').default('arbitrage'), // arbitrage, value_bet, middle_bet, scalping
  profit: decimal('profit', { precision: 15, scale: 2 }).notNull(),
  profitMargin: decimal('profit_margin', { precision: 5, scale: 2 }).default('0'),
  totalStake: decimal('total_stake', { precision: 15, scale: 2 }).default('0'),
  expectedProfit: decimal('expected_profit', { precision: 15, scale: 2 }).default('0'),
  roi: decimal('roi', { precision: 5, scale: 2 }).default('0'),
  stakes: json('stakes'),
  expiresAt: timestamp('expires_at'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow()
});

// Advanced bet tracking with performance analytics
export const bets = pgTable('bets', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: integer('user_id').references(() => users.id),
  opportunityId: uuid('opportunity_id').references(() => opportunities.id),
  bookmakerId: integer('bookmaker_id').references(() => bookmakers.id),
  eventId: text('event_id'),
  betType: text('bet_type').notNull(), // single, arbitrage, value_bet, system
  selection: text('selection').notNull(),
  odds: decimal('odds', { precision: 10, scale: 3 }).notNull(),
  stake: decimal('stake', { precision: 15, scale: 2 }).notNull(),
  potentialWin: decimal('potential_win', { precision: 15, scale: 2 }),
  actualWin: decimal('actual_win', { precision: 15, scale: 2 }),
  profit: decimal('profit', { precision: 15, scale: 2 }),
  status: text('status').default('pending'), // pending, won, lost, void, cashed_out
  placedAt: timestamp('placed_at').defaultNow(),
  settledAt: timestamp('settled_at'),
  cashoutAt: timestamp('cashout_at'),
  cashoutValue: decimal('cashout_value', { precision: 15, scale: 2 }),
  betReference: text('bet_reference'),
  marketType: text('market_type'),
  sport: text('sport'),
  league: text('league'),
  homeTeam: text('home_team'),
  awayTeam: text('away_team'),
  expectedValue: decimal('expected_value', { precision: 5, scale: 2 }),
  actualValue: decimal('actual_value', { precision: 5, scale: 2 }),
  variance: decimal('variance', { precision: 5, scale: 2 }),
  tags: text('tags').array(),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
}, (table) => ({
  userIdx: index('bets_user_idx').on(table.userId),
  statusIdx: index('bets_status_idx').on(table.status),
  placedIdx: index('bets_placed_idx').on(table.placedAt),
  sportIdx: index('bets_sport_idx').on(table.sport),
  profitIdx: index('bets_profit_idx').on(table.profit)
}));

// AI model predictions and performance tracking
export const predictions = pgTable('predictions', {
  id: uuid('id').primaryKey().defaultRandom(),
  eventId: text('event_id').notNull(),
  modelVersion: text('model_version').notNull(),
  sport: text('sport').notNull(),
  market: text('market').notNull(),
  homeTeam: text('home_team'),
  awayTeam: text('away_team'),
  predictedOutcome: text('predicted_outcome'),
  trueProbability: decimal('true_probability', { precision: 5, scale: 4 }),
  bookmakerOdds: decimal('bookmaker_odds', { precision: 10, scale: 3 }),
  impliedProbability: decimal('implied_probability', { precision: 5, scale: 4 }),
  edge: decimal('edge', { precision: 5, scale: 4 }),
  confidence: decimal('confidence', { precision: 3, scale: 2 }),
  expectedValue: decimal('expected_value', { precision: 5, scale: 2 }),
  kellyStake: decimal('kelly_stake', { precision: 5, scale: 4 }),
  actualOutcome: text('actual_outcome'),
  isCorrect: boolean('is_correct'),
  profit: decimal('profit', { precision: 15, scale: 2 }),
  features: json('features').$type<Record<string, any>>(),
  eventStartTime: timestamp('event_start_time'),
  predictionMadeAt: timestamp('prediction_made_at').defaultNow(),
  resultRecordedAt: timestamp('result_recorded_at'),
  createdAt: timestamp('created_at').defaultNow()
}, (table) => ({
  eventIdx: index('predictions_event_idx').on(table.eventId),
  modelIdx: index('predictions_model_idx').on(table.modelVersion),
  sportIdx: index('predictions_sport_idx').on(table.sport),
  edgeIdx: index('predictions_edge_idx').on(table.edge),
  accuracyIdx: index('predictions_accuracy_idx').on(table.isCorrect)
}));

// Advanced portfolio management
export const portfolios = pgTable('portfolios', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: integer('user_id').references(() => users.id),
  name: text('name').notNull(),
  description: text('description'),
  strategy: text('strategy').default('balanced'), // conservative, balanced, aggressive, custom
  totalBalance: decimal('total_balance', { precision: 15, scale: 2 }).default('0'),
  availableBalance: decimal('available_balance', { precision: 15, scale: 2 }).default('0'),
  allocatedBalance: decimal('allocated_balance', { precision: 15, scale: 2 }).default('0'),
  totalReturn: decimal('total_return', { precision: 15, scale: 2 }).default('0'),
  totalReturnPct: decimal('total_return_pct', { precision: 5, scale: 2 }).default('0'),
  maxDrawdown: decimal('max_drawdown', { precision: 5, scale: 2 }).default('0'),
  sharpeRatio: decimal('sharpe_ratio', { precision: 5, scale: 2 }).default('0'),
  sortinoRatio: decimal('sortino_ratio', { precision: 5, scale: 2 }).default('0'),
  calmarRatio: decimal('calmar_ratio', { precision: 5, scale: 2 }).default('0'),
  volatility: decimal('volatility', { precision: 5, scale: 2 }).default('0'),
  winRate: decimal('win_rate', { precision: 5, scale: 2 }).default('0'),
  profitFactor: decimal('profit_factor', { precision: 5, scale: 2 }).default('0'),
  riskScore: decimal('risk_score', { precision: 3, scale: 2 }).default('50'),
  diversificationScore: decimal('diversification_score', { precision: 3, scale: 2 }).default('50'),
  autoRebalance: boolean('auto_rebalance').default(false),
  rebalanceThreshold: decimal('rebalance_threshold', { precision: 3, scale: 2 }).default('5'),
  maxPositionSize: decimal('max_position_size', { precision: 3, scale: 2 }).default('10'),
  stopLossEnabled: boolean('stop_loss_enabled').default(false),
  stopLossThreshold: decimal('stop_loss_threshold', { precision: 3, scale: 2 }).default('5'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
}, (table) => ({
  userIdx: index('portfolios_user_idx').on(table.userId),
  strategyIdx: index('portfolios_strategy_idx').on(table.strategy),
  activeIdx: index('portfolios_active_idx').on(table.isActive)
}));

// Real-time market data and analytics
export const marketData = pgTable('market_data', {
  id: uuid('id').primaryKey().defaultRandom(),
  eventId: text('event_id').notNull(),
  sport: text('sport').notNull(),
  market: text('market').notNull(),
  totalVolume: decimal('total_volume', { precision: 15, scale: 2 }),
  totalLiquidity: decimal('total_liquidity', { precision: 15, scale: 2 }),
  avgMargin: decimal('avg_margin', { precision: 5, scale: 2 }),
  priceMovement: decimal('price_movement', { precision: 5, scale: 2 }),
  volatilityIndex: decimal('volatility_index', { precision: 5, scale: 2 }),
  arbitrageOpportunities: integer('arbitrage_opportunities').default(0),
  valueOpportunities: integer('value_opportunities').default(0),
  bookmakerCount: integer('bookmaker_count'),
  lastArbitrageTime: timestamp('last_arbitrage_time'),
  peakArbitrageMargin: decimal('peak_arbitrage_margin', { precision: 5, scale: 2 }),
  sustainabilityScore: decimal('sustainability_score', { precision: 3, scale: 2 }),
  inefficiencyScore: decimal('inefficiency_score', { precision: 3, scale: 2 }),
  timestamp: timestamp('timestamp').defaultNow(),
  createdAt: timestamp('created_at').defaultNow()
}, (table) => ({
  eventMarketIdx: index('market_data_event_market_idx').on(table.eventId, table.market),
  sportIdx: index('market_data_sport_idx').on(table.sport),
  timestampIdx: index('market_data_timestamp_idx').on(table.timestamp),
  volumeIdx: index('market_data_volume_idx').on(table.totalVolume)
}));

// Advanced user analytics and behavior tracking
export const userAnalytics = pgTable('user_analytics', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: integer('user_id').references(() => users.id),
  sessionId: text('session_id'),
  eventType: text('event_type').notNull(), // page_view, bet_placed, opportunity_viewed, etc.
  eventData: json('event_data').$type<Record<string, any>>(),
  userAgent: text('user_agent'),
  ipAddress: text('ip_address'),
  country: text('country'),
  device: text('device'),
  browser: text('browser'),
  referrer: text('referrer'),
  timestamp: timestamp('timestamp').defaultNow(),
  createdAt: timestamp('created_at').defaultNow()
}, (table) => ({
  userIdx: index('user_analytics_user_idx').on(table.userId),
  eventIdx: index('user_analytics_event_idx').on(table.eventType),
  timestampIdx: index('user_analytics_timestamp_idx').on(table.timestamp)
}));

// Affiliate commission tracking
export const affiliateCommissions = pgTable('affiliate_commissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  affiliateId: integer('affiliate_id').references(() => users.id),
  referredUserId: integer('referred_user_id').references(() => users.id),
  transactionType: text('transaction_type').notNull(), // subscription, upgrade, renewal, bet_commission
  baseAmount: decimal('base_amount', { precision: 15, scale: 2 }).notNull(),
  commissionRate: decimal('commission_rate', { precision: 5, scale: 4 }).notNull(),
  commissionAmount: decimal('commission_amount', { precision: 15, scale: 2 }).notNull(),
  status: text('status').default('pending'), // pending, approved, paid, cancelled
  payoutMethod: text('payout_method'), // bank_transfer, paypal, crypto
  payoutDetails: json('payout_details').$type<Record<string, any>>(),
  processedAt: timestamp('processed_at'),
  paidAt: timestamp('paid_at'),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
}, (table) => ({
  affiliateIdx: index('affiliate_commissions_affiliate_idx').on(table.affiliateId),
  statusIdx: index('affiliate_commissions_status_idx').on(table.status),
  createdIdx: index('affiliate_commissions_created_idx').on(table.createdAt)
}));

// Affiliate link tracking and analytics
export const affiliateClicks = pgTable('affiliate_clicks', {
  id: uuid('id').primaryKey().defaultRandom(),
  affiliateId: integer('affiliate_id').references(() => users.id),
  referralCode: text('referral_code').notNull(),
  visitorId: text('visitor_id'), // anonymous tracking
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  referrer: text('referrer'),
  country: text('country'),
  device: text('device'),
  browser: text('browser'),
  campaign: text('campaign'), // optional campaign tracking
  converted: boolean('converted').default(false),
  convertedUserId: integer('converted_user_id').references(() => users.id),
  conversionValue: decimal('conversion_value', { precision: 15, scale: 2 }).default('0'),
  conversionDate: timestamp('conversion_date'),
  createdAt: timestamp('created_at').defaultNow()
}, (table) => ({
  affiliateIdx: index('affiliate_clicks_affiliate_idx').on(table.affiliateId),
  referralCodeIdx: index('affiliate_clicks_referral_code_idx').on(table.referralCode),
  createdIdx: index('affiliate_clicks_created_idx').on(table.createdAt),
  convertedIdx: index('affiliate_clicks_converted_idx').on(table.converted)
}));

// Automated trading rules and strategies
export const tradingRules = pgTable('trading_rules', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: integer('user_id').references(() => users.id),
  portfolioId: uuid('portfolio_id').references(() => portfolios.id),
  name: text('name').notNull(),
  description: text('description'),
  ruleType: text('rule_type').notNull(), // arbitrage, value_bet, kelly, martingale, etc.
  conditions: json('conditions').$type<Record<string, any>>(),
  actions: json('actions').$type<Record<string, any>>(),
  minProfitMargin: decimal('min_profit_margin', { precision: 5, scale: 2 }),
  maxStakePercent: decimal('max_stake_percent', { precision: 3, scale: 2 }),
  minOdds: decimal('min_odds', { precision: 10, scale: 3 }),
  maxOdds: decimal('max_odds', { precision: 10, scale: 3 }),
  sportsFilter: text('sports_filter').array(),
  bookmakersFilter: text('bookmakers_filter').array(),
  timeWindows: json('time_windows').$type<Array<{ start: string; end: string; enabled: boolean }>>(),
  dailyLimit: decimal('daily_limit', { precision: 15, scale: 2 }),
  weeklyLimit: decimal('weekly_limit', { precision: 15, scale: 2 }),
  isEnabled: boolean('is_enabled').default(true),
  priority: integer('priority').default(5),
  lastExecuted: timestamp('last_executed'),
  executionCount: integer('execution_count').default(0),
  successRate: decimal('success_rate', { precision: 5, scale: 2 }).default('0'),
  totalProfit: decimal('total_profit', { precision: 15, scale: 2 }).default('0'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
}, (table) => ({
  userIdx: index('trading_rules_user_idx').on(table.userId),
  portfolioIdx: index('trading_rules_portfolio_idx').on(table.portfolioId),
  typeIdx: index('trading_rules_type_idx').on(table.ruleType),
  enabledIdx: index('trading_rules_enabled_idx').on(table.isEnabled)
}));

// Push notification subscriptions
export const pushSubscriptions = pgTable('push_subscriptions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  endpoint: text('endpoint').notNull(),
  p256dhKey: text('p256dh_key').notNull(),
  authKey: text('auth_key').notNull(),
  userAgent: text('user_agent'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
}, (table) => ({
  userIdx: index('push_subscriptions_user_idx').on(table.userId),
  endpointIdx: index('push_subscriptions_endpoint_idx').on(table.endpoint),
  activeIdx: index('push_subscriptions_active_idx').on(table.isActive)
}));

// In-app notifications
export const inAppNotifications = pgTable('in_app_notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: integer('user_id').references(() => users.id).notNull(),
  type: text('type').notNull(), // arbitrage, portfolio, market_alert, system, news
  title: text('title').notNull(),
  body: text('body').notNull(),
  data: json('data').$type<Record<string, any>>(),
  isRead: boolean('is_read').default(false),
  readAt: timestamp('read_at'),
  createdAt: timestamp('created_at').defaultNow()
}, (table) => ({
  userIdx: index('notifications_user_idx').on(table.userId),
  typeIdx: index('notifications_type_idx').on(table.type),
  readIdx: index('notifications_read_idx').on(table.isRead),
  createdIdx: index('notifications_created_idx').on(table.createdAt)
}));

// User notification preferences
export const notificationPreferences = pgTable('notification_preferences', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull().unique(),
  pushEnabled: boolean('push_enabled').default(true),
  inAppEnabled: boolean('in_app_enabled').default(true),
  arbitrageAlerts: boolean('arbitrage_alerts').default(true),
  portfolioUpdates: boolean('portfolio_updates').default(true),
  marketAlerts: boolean('market_alerts').default(true),
  systemNotifications: boolean('system_notifications').default(true),
  newsUpdates: boolean('news_updates').default(false),
  minProfitThreshold: decimal('min_profit_threshold', { precision: 5, scale: 2 }).default('1.0'),
  maxAlertsPerHour: integer('max_alerts_per_hour').default(10),
  quietHoursStart: integer('quiet_hours_start').default(22), // 22:00
  quietHoursEnd: integer('quiet_hours_end').default(7), // 07:00
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
}, (table) => ({
  userIdx: index('notification_prefs_user_idx').on(table.userId)
}));

// Alert metrics for analytics and optimization
export const alertMetrics = pgTable('alert_metrics', {
  id: uuid('id').primaryKey().defaultRandom(),
  opportunityId: text('opportunity_id'),
  sport: text('sport').notNull(),
  profitMargin: decimal('profit_margin', { precision: 5, scale: 2 }).notNull(),
  confidence: decimal('confidence', { precision: 3, scale: 2 }).notNull(),
  eligibleUsersCount: integer('eligible_users_count').notNull(),
  alertsSent: integer('alerts_sent').default(0),
  clicksReceived: integer('clicks_received').default(0),
  executionsCount: integer('executions_count').default(0),
  clickThroughRate: decimal('click_through_rate', { precision: 5, scale: 2 }).default('0'),
  executionRate: decimal('execution_rate', { precision: 5, scale: 2 }).default('0'),
  avgResponseTime: integer('avg_response_time'), // milliseconds
  timestamp: timestamp('timestamp').defaultNow(),
  createdAt: timestamp('created_at').defaultNow()
}, (table) => ({
  opportunityIdx: index('alert_metrics_opportunity_idx').on(table.opportunityId),
  sportIdx: index('alert_metrics_sport_idx').on(table.sport),
  timestampIdx: index('alert_metrics_timestamp_idx').on(table.timestamp),
  profitIdx: index('alert_metrics_profit_idx').on(table.profitMargin)
}));

// User alert engagement metrics
export const userAlertMetrics = pgTable('user_alert_metrics', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id).notNull(),
  lastAlertScore: decimal('last_alert_score', { precision: 5, scale: 2 }),
  lastOpportunityType: text('last_opportunity_type'),
  lastAlertTime: timestamp('last_alert_time'),
  totalAlertsReceived: integer('total_alerts_received').default(0),
  totalAlertsClicked: integer('total_alerts_clicked').default(0),
  totalExecutions: integer('total_executions').default(0),
  avgResponseTime: integer('avg_response_time'), // milliseconds
  preferredSports: text('preferred_sports').array(),
  responsiveness: decimal('responsiveness', { precision: 3, scale: 2 }).default('50'), // 0-100 score
  engagement: decimal('engagement', { precision: 3, scale: 2 }).default('50'), // 0-100 score
  lastEngagementAt: timestamp('last_engagement_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
}, (table) => ({
  userIdx: index('user_alert_metrics_user_idx').on(table.userId),
  responsivenessIdx: index('user_alert_metrics_responsiveness_idx').on(table.responsiveness),
  engagementIdx: index('user_alert_metrics_engagement_idx').on(table.engagement)
}));

// Relations
export const usersRelations = relations(users, ({ many }): any => ({
  bets: many(bets),
  portfolios: many(portfolios),
  tradingRules: many(tradingRules),
  analytics: many(userAnalytics)
}));

export const bookmakersRelations = relations(bookmakers, ({ many }) => ({
  odds: many(odds),
  bets: many(bets)
}));

export const opportunitiesRelations = relations(opportunities, ({ many }) => ({
  bets: many(bets)
}));

export const betsRelations = relations(bets, ({ one }) => ({
  user: one(users, { fields: [bets.userId], references: [users.id] }),
  bookmaker: one(bookmakers, { fields: [bets.bookmakerId], references: [bookmakers.id] }),
  opportunity: one(opportunities, { fields: [bets.opportunityId], references: [opportunities.id] })
}));

export const portfoliosRelations = relations(portfolios, ({ one, many }) => ({
  user: one(users, { fields: [portfolios.userId], references: [users.id] }),
  tradingRules: many(tradingRules)
}));

export const tradingRulesRelations = relations(tradingRules, ({ one }) => ({
  user: one(users, { fields: [tradingRules.userId], references: [users.id] }),
  portfolio: one(portfolios, { fields: [tradingRules.portfolioId], references: [portfolios.id] })
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users);
export const insertBookmakerSchema = createInsertSchema(bookmakers);
export const insertOpportunitySchema = createInsertSchema(opportunities);
export const insertBetSchema = createInsertSchema(bets);
export const insertPredictionSchema = createInsertSchema(predictions);
export const insertPortfolioSchema = createInsertSchema(portfolios);
export const insertTradingRuleSchema = createInsertSchema(tradingRules);
export const insertPushSubscriptionSchema = createInsertSchema(pushSubscriptions);
export const insertInAppNotificationSchema = createInsertSchema(inAppNotifications);
export const insertNotificationPreferencesSchema = createInsertSchema(notificationPreferences);
export const insertAlertMetricsSchema = createInsertSchema(alertMetrics);
export const insertUserAlertMetricsSchema = createInsertSchema(userAlertMetrics);

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Bookmaker = typeof bookmakers.$inferSelect;
export type InsertBookmaker = z.infer<typeof insertBookmakerSchema>;
export type Opportunity = typeof opportunities.$inferSelect;
export type InsertOpportunity = z.infer<typeof insertOpportunitySchema>;
export type Bet = typeof bets.$inferSelect;
export type InsertBet = z.infer<typeof insertBetSchema>;
export type Prediction = typeof predictions.$inferSelect;
export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type Portfolio = typeof portfolios.$inferSelect;
export type InsertPortfolio = z.infer<typeof insertPortfolioSchema>;
export type TradingRule = typeof tradingRules.$inferSelect;
export type InsertTradingRule = z.infer<typeof insertTradingRuleSchema>;
export type PushSubscription = typeof pushSubscriptions.$inferSelect;
export type InsertPushSubscription = z.infer<typeof insertPushSubscriptionSchema>;
export type InAppNotification = typeof inAppNotifications.$inferSelect;
export type InsertInAppNotification = z.infer<typeof insertInAppNotificationSchema>;
export type NotificationPreferences = typeof notificationPreferences.$inferSelect;
export type InsertNotificationPreferences = z.infer<typeof insertNotificationPreferencesSchema>;
export type AlertMetrics = typeof alertMetrics.$inferSelect;
export type InsertAlertMetrics = z.infer<typeof insertAlertMetricsSchema>;
export type UserAlertMetrics = typeof userAlertMetrics.$inferSelect;
export type InsertUserAlertMetrics = z.infer<typeof insertUserAlertMetricsSchema>;