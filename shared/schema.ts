import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  decimal,
  integer,
  boolean,
  uuid,
} from "drizzle-orm/pg-core";
import { relations } from 'drizzle-orm';
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table - supports multiple auth providers
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  password: varchar("password"), // For local auth (hashed)
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  provider: varchar("provider").default("local"), // 'local', 'google', 'github', etc.
  providerId: varchar("provider_id"), // ID from OAuth provider
  plan: varchar("plan").default("free"), // free, pro, enterprise
  balance: decimal("balance", { precision: 10, scale: 2 }).default("0.00"),
  features: jsonb("features").default([]), // array of feature names
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Sports table
export const sports = pgTable("sports", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  icon: varchar("icon", { length: 50 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Bookmakers table
export const bookmakers = pgTable("bookmakers", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  siteUrl: varchar("site_url"),
  betUrlTemplate: text("bet_url_template"),
  logoUrl: varchar("logo_url"),
  country: varchar("country", { length: 2 }),
  isActive: boolean("is_active").default(true),
  apiStatus: varchar("api_status").default("online"), // online, offline, slow
  lastUpdate: timestamp("last_update").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Bookmaker Sports relationship
export const bookmakerSports = pgTable("bookmaker_sports", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  bookmakerId: uuid("bookmaker_id").notNull(),
  sportId: uuid("sport_id").notNull(),
  isActive: boolean("is_active").default(true),
});

// Events table
export const events = pgTable("events", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  sportId: uuid("sport_id").notNull(),
  homeTeam: varchar("home_team").notNull(),
  awayTeam: varchar("away_team").notNull(),
  league: varchar("league"),
  startTime: timestamp("start_time").notNull(),
  isLive: boolean("is_live").default(false),
  status: varchar("status").default("scheduled"), // scheduled, live, finished
  createdAt: timestamp("created_at").defaultNow(),
});

// Odds table
export const odds = pgTable("odds", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: uuid("event_id").notNull(),
  bookmakerId: uuid("bookmaker_id").notNull(),
  market: varchar("market").notNull(), // match_winner, over_under, etc.
  selection: varchar("selection").notNull(), // home, away, over, under, etc.
  odds: decimal("odds", { precision: 8, scale: 3 }).notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Arbitrage opportunities table
export const opportunities = pgTable("opportunities", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: uuid("event_id").notNull(),
  market: varchar("market").notNull(),
  profit: decimal("profit", { precision: 5, scale: 3 }).notNull(), // profit percentage
  stakes: jsonb("stakes").notNull(), // stake distribution across bookmakers
  expiresAt: timestamp("expires_at"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Bets table
export const bets = pgTable("bets", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  opportunityId: uuid("opportunity_id"),
  eventId: uuid("event_id").notNull(),
  bookmakerId: uuid("bookmaker_id").notNull(),
  market: varchar("market").notNull(),
  selection: varchar("selection").notNull(),
  odds: decimal("odds", { precision: 8, scale: 3 }).notNull(),
  stake: decimal("stake", { precision: 10, scale: 2 }).notNull(),
  potentialReturn: decimal("potential_return", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status").default("pending"), // pending, won, lost, void
  placedAt: timestamp("placed_at").defaultNow(),
  settledAt: timestamp("settled_at"),
});

// ML Predictions table
export const trueProbabilities = pgTable("true_probabilities", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: uuid("event_id").notNull(),
  market: varchar("market").notNull(),
  selection: varchar("selection").notNull(),
  probability: decimal("probability", { precision: 5, scale: 4 }).notNull(),
  confidence: decimal("confidence", { precision: 5, scale: 4 }),
  isValueBet: boolean("is_value_bet").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Referrals table
export const referrals = pgTable("referrals", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  referrerId: varchar("referrer_id").notNull(),
  referredUserId: varchar("referred_user_id"),
  referralCode: varchar("referral_code").unique().notNull(),
  clicks: integer("clicks").default(0),
  conversions: integer("conversions").default(0),
  totalEarnings: decimal("total_earnings", { precision: 10, scale: 2 }).default("0.00"),
  status: varchar("status").default("active"), // active, paused, completed
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  bets: many(bets),
  referrals: many(referrals, { relationName: "referrer" }),
  referredBy: many(referrals, { relationName: "referred" }),
}));

export const sportsRelations = relations(sports, ({ many }) => ({
  events: many(events),
  bookmakerSports: many(bookmakerSports),
}));

export const bookmakersRelations = relations(bookmakers, ({ many }) => ({
  odds: many(odds),
  bets: many(bets),
  bookmakerSports: many(bookmakerSports),
}));

export const eventsRelations = relations(events, ({ one, many }) => ({
  sport: one(sports, {
    fields: [events.sportId],
    references: [sports.id],
  }),
  odds: many(odds),
  opportunities: many(opportunities),
  bets: many(bets),
  trueProbabilities: many(trueProbabilities),
}));

export const oddsRelations = relations(odds, ({ one }) => ({
  event: one(events, {
    fields: [odds.eventId],
    references: [events.id],
  }),
  bookmaker: one(bookmakers, {
    fields: [odds.bookmakerId],
    references: [bookmakers.id],
  }),
}));

export const opportunitiesRelations = relations(opportunities, ({ one, many }) => ({
  event: one(events, {
    fields: [opportunities.eventId],
    references: [events.id],
  }),
  bets: many(bets),
}));

export const betsRelations = relations(bets, ({ one }) => ({
  user: one(users, {
    fields: [bets.userId],
    references: [users.id],
  }),
  event: one(events, {
    fields: [bets.eventId],
    references: [events.id],
  }),
  bookmaker: one(bookmakers, {
    fields: [bets.bookmakerId],
    references: [bookmakers.id],
  }),
  opportunity: one(opportunities, {
    fields: [bets.opportunityId],
    references: [opportunities.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertLocalUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  provider: true,
  providerId: true,
});

export const insertOAuthUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  password: true,
});

export const insertSportSchema = createInsertSchema(sports).omit({
  id: true,
  createdAt: true,
});

export const insertBookmakerSchema = createInsertSchema(bookmakers).omit({
  id: true,
  createdAt: true,
  lastUpdate: true,
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
});

export const insertOddsSchema = createInsertSchema(odds).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertBetSchema = createInsertSchema(bets).omit({
  id: true,
  placedAt: true,
  settledAt: true,
});

// Types
export type UpsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Sport = typeof sports.$inferSelect;
export type InsertSport = z.infer<typeof insertSportSchema>;
export type Bookmaker = typeof bookmakers.$inferSelect;
export type InsertBookmaker = z.infer<typeof insertBookmakerSchema>;
export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Odds = typeof odds.$inferSelect;
export type InsertOdds = z.infer<typeof insertOddsSchema>;
export type Opportunity = typeof opportunities.$inferSelect;
export type Bet = typeof bets.$inferSelect;
export type InsertBet = z.infer<typeof insertBetSchema>;
export type TrueProbability = typeof trueProbabilities.$inferSelect;
export type Referral = typeof referrals.$inferSelect;
