import { pgTable, text, varchar, timestamp, integer, boolean, jsonb } from "drizzle-orm/pg-core";

// Event Registration Table (Module 28)
export const eventRegistrations = pgTable("event_registrations", {
  id: varchar("id").primaryKey(),
  eventId: varchar("event_id").notNull(),
  attendeeName: varchar("attendee_name").notNull(),
  attendeeEmail: varchar("attendee_email").notNull(),
  attendeeCompany: varchar("attendee_company"),
  registrationDate: timestamp("registration_date").defaultNow(),
  status: varchar("status").notNull().default("confirmed"), // confirmed, canceled, attended
  calendlyUuid: varchar("calendly_uuid"),
  scheduledTime: timestamp("scheduled_time"),
  reminderSent: boolean("reminder_sent").default(false),
  feedback: jsonb("feedback"), // Post-event feedback
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// Partner Applications Table (Module 30)  
export const partnerApplications = pgTable("partner_applications", {
  id: varchar("id").primaryKey(),
  companyName: varchar("company_name").notNull(),
  contactName: varchar("contact_name").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone"),
  website: varchar("website"),
  businessType: varchar("business_type").notNull(),
  expectedVolume: varchar("expected_volume"),
  useCase: text("use_case").notNull(),
  integrationTimeline: varchar("integration_timeline"),
  additionalInfo: text("additional_info"),
  status: varchar("status").notNull().default("pending_review"), // pending_review, approved, rejected
  submittedAt: timestamp("submitted_at").defaultNow(),
  reviewedAt: timestamp("reviewed_at"),
  reviewedBy: varchar("reviewed_by"),
  notes: text("notes")
});

// Partner Plans Table (Module 30)
export const partnerPlans = pgTable("partner_plans", {
  id: varchar("id").primaryKey(),
  applicationId: varchar("application_id").notNull(),
  clientId: varchar("client_id").notNull().unique(),
  clientSecret: varchar("client_secret").notNull(), // Should be hashed in production
  apiKey: varchar("api_key").notNull(), // Should be hashed in production
  plan: varchar("plan").notNull().default("starter"), // starter, professional, enterprise
  revenueShare: integer("revenue_share").notNull().default(5), // Percentage (5 = 5%)
  status: varchar("status").notNull().default("active"), // active, suspended, terminated
  createdAt: timestamp("created_at").defaultNow(),
  lastApiCall: timestamp("last_api_call"),
  totalApiCalls: integer("total_api_calls").default(0),
  monthlyApiCalls: integer("monthly_api_calls").default(0),
  totalRevenue: integer("total_revenue").default(0), // In cents
  settings: jsonb("settings").default({
    rateLimitPerMinute: 100,
    allowedEndpoints: ["surebets", "odds", "calculations"],
    webhookUrl: null,
    ipWhitelist: []
  })
});

// PWA Installation Tracking (Module 29)
export const pwaInstallations = pgTable("pwa_installations", {
  id: varchar("id").primaryKey(),
  userId: varchar("user_id"),
  deviceType: varchar("device_type").notNull(), // ios, android, desktop
  browserType: varchar("browser_type").notNull(), // chrome, safari, firefox, edge
  installationMethod: varchar("installation_method").notNull(), // manual, banner, shortcut
  installedAt: timestamp("installed_at").defaultNow(),
  userAgent: text("user_agent"),
  ipAddress: varchar("ip_address"),
  country: varchar("country"),
  uninstalledAt: timestamp("uninstalled_at"),
  lastActiveAt: timestamp("last_active_at").defaultNow()
});

export type EventRegistration = typeof eventRegistrations.$inferSelect;
export type InsertEventRegistration = typeof eventRegistrations.$inferInsert;
export type PartnerApplication = typeof partnerApplications.$inferSelect;
export type InsertPartnerApplication = typeof partnerApplications.$inferInsert;
export type PartnerPlan = typeof partnerPlans.$inferSelect;
export type InsertPartnerPlan = typeof partnerPlans.$inferInsert;
export type PWAInstallation = typeof pwaInstallations.$inferSelect;
export type InsertPWAInstallation = typeof pwaInstallations.$inferInsert;
