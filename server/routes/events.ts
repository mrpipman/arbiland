import type { Express } from "express";
import { standardRateLimit } from "../middleware/rate-limiter";
import { storage } from "../storage";

export function registerEventRoutes(app: Express) {
  // Get upcoming events
  app.get("/api/events", standardRateLimit, async (req, res) => {
    try {
      // Mock events data - in production, fetch from database
      const events = [
        {
          id: "evt_001",
          title: "Advanced Arbitrage Strategies",
          description: "Learn advanced techniques for identifying and capitalizing on arbitrage opportunities in volatile markets.",
          type: "webinar",
          date: "2024-08-15T18:00:00Z",
          duration: 90,
          timezone: "UTC",
          maxAttendees: 500,
          currentAttendees: 287,
          speaker: {
            name: "Marco Pellegrini",
            title: "Head of Trading Strategy",
            avatar: "/speakers/marco.jpg"
          },
          topics: ["Kelly Criterion", "Risk Management", "Market Analysis", "Stake Optimization"],
          calendlyUrl: "https://calendly.com/arbiboard/advanced-arbitrage",
          isRegistered: false,
          meetingUrl: null
        },
        {
          id: "evt_002", 
          title: "API Integration Workshop",
          description: "Hands-on workshop for developers integrating ArbiBoard APIs into their applications.",
          type: "workshop",
          date: "2024-08-22T16:00:00Z",
          duration: 120,
          timezone: "UTC",
          maxAttendees: 100,
          currentAttendees: 78,
          speaker: {
            name: "Sarah Chen",
            title: "Lead Developer Advocate",
            avatar: "/speakers/sarah.jpg"
          },
          topics: ["API Authentication", "WebSocket Feeds", "Error Handling", "Rate Limiting"],
          calendlyUrl: "https://calendly.com/arbiboard/api-workshop",
          isRegistered: false,
          meetingUrl: null
        },
        {
          id: "evt_003",
          title: "Community Trading Meetup",
          description: "Monthly community meetup to discuss market trends, share strategies, and network with fellow traders.",
          type: "meetup",
          date: "2024-08-30T19:00:00Z",
          duration: 60,
          timezone: "UTC", 
          maxAttendees: 200,
          currentAttendees: 156,
          speaker: {
            name: "David Rodriguez",
            title: "Community Manager",
            avatar: "/speakers/david.jpg"
          },
          topics: ["Market Trends", "Strategy Sharing", "Q&A Session", "Networking"],
          calendlyUrl: "https://calendly.com/arbiboard/community-meetup",
          isRegistered: false,
          meetingUrl: null
        }
      ];

      res.json({
        success: true,
        events,
        message: "Events retrieved successfully"
      });

    } catch (error) {
      console.error("[EVENTS-API] Error fetching events:", error);
      res.status(500).json({ 
        error: "Failed to fetch events",
        details: error.message 
      });
    }
  });

  // Register for event
  app.post("/api/events/:eventId/register", standardRateLimit, async (req, res) => {
    try {
      const { eventId } = req.params;
      const { name, email, company } = req.body;

      // Validate required fields
      if (!name || !email) {
        return res.status(400).json({
          error: "Name and email are required for registration"
        });
      }

      // In production, save registration to database
      const registration = {
        eventId,
        attendee: {
          name,
          email,
          company: company || null
        },
        registrationDate: new Date().toISOString(),
        registrationId: `reg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        status: 'confirmed'
      };

      console.log('[EVENTS-API] Event registration:', registration);

      // Create Calendly integration URL with pre-filled data
      const calendlyUrl = `https://calendly.com/arbiboard/event-${eventId}?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`;

      // Send confirmation email (in production)
      // await sendEventConfirmationEmail(email, eventId, registration);

      res.json({
        success: true,
        registrationId: registration.registrationId,
        calendlyUrl,
        message: "Successfully registered for event"
      });

    } catch (error) {
      console.error("[EVENTS-API] Error registering for event:", error);
      res.status(500).json({
        error: "Failed to register for event",
        details: error.message
      });
    }
  });

  // Webhooks endpoint for Calendly/external integrations  
  app.post("/api/events/webhook", async (req, res) => {
    try {
      const { event_type, payload } = req.body;

      // Handle different webhook types
      switch (event_type) {
        case 'invitee.created':
          // New registration from Calendly
          const registration = {
            eventId: payload.event.uuid,
            attendee: {
              name: payload.invitee.name,
              email: payload.invitee.email,
              timezone: payload.invitee.timezone
            },
            scheduledTime: payload.event.start_time,
            calendlyUuid: payload.invitee.uuid,
            registrationDate: new Date().toISOString()
          };

          // Save to database
          console.log('[EVENTS-WEBHOOK] New registration:', registration);
          
          // Send automatic reminder email 24h before event
          // scheduleEventReminder(registration);
          
          break;

        case 'invitee.canceled':
          // Handle cancellation
          console.log('[EVENTS-WEBHOOK] Registration canceled:', payload.invitee.uuid);
          break;

        default:
          console.log('[EVENTS-WEBHOOK] Unknown event type:', event_type);
      }

      res.json({ success: true, message: "Webhook processed successfully" });

    } catch (error) {
      console.error("[EVENTS-WEBHOOK] Error processing webhook:", error);
      res.status(500).json({ 
        error: "Failed to process webhook",
        details: error.message 
      });
    }
  });

  // Get event registrations (admin endpoint)
  app.get("/api/events/:eventId/registrations", standardRateLimit, async (req, res) => {
    try {
      const { eventId } = req.params;
      
      // Mock registrations data
      const registrations = [
        {
          id: "reg_001",
          attendee: {
            name: "Alice Johnson",
            email: "alice@company.com",
            company: "TradeTech Ltd"
          },
          registrationDate: "2024-07-20T10:00:00Z",
          status: "confirmed"
        },
        {
          id: "reg_002", 
          attendee: {
            name: "Bob Smith",
            email: "bob@startup.io",
            company: "Betting Startup"
          },
          registrationDate: "2024-07-21T14:30:00Z",
          status: "confirmed"
        }
      ];

      res.json({
        success: true,
        eventId,
        registrations,
        totalRegistrations: registrations.length,
        message: "Event registrations retrieved successfully"
      });

    } catch (error) {
      console.error("[EVENTS-API] Error fetching registrations:", error);
      res.status(500).json({
        error: "Failed to fetch event registrations", 
        details: error.message
      });
    }
  });
}
