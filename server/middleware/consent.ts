/**
 * Consent Middleware - Compliance & TOS Awareness (Smart Consent & Reminders)
 * 
 * Funzionalità:
 * - Al primo accesso giornaliero, mostra estratti TOS personalizzati basati su bookmaker selezionati
 * - Richiedi conferma "Ho letto e compreso" con checkbox, salva UserConsent con versione TOS e timestamp
 * - Se TOS cambia (versione > saved), forza nuovo consenso
 * - Notifica via email/WhatsApp la prossima scadenza del consenso
 */

import { Request, Response, NextFunction } from 'express';
import Redis from 'ioredis';

interface UserConsent {
  userId: string;
  bookmaker: string;
  tosVersion: string;
  consentTimestamp: number;
  lastReminderSent: number;
  ipAddress: string;
  userAgent: string;
  acknowledged: boolean;
  expiresAt: number; // 90 days from consent
}

interface ConsentSession {
  userId: string;
  pendingBookmakers: string[];
  dailyConsentCheck: boolean;
  lastCheckDate: string;
}

interface ConsentRequest extends Request {
  consentStatus?: {
    needsConsent: boolean;
    pendingBookmakers: string[];
    isFirstAccessToday: boolean;
    expiredConsents: UserConsent[];
  };
}

// TOS versions per bookmaker
const BOOKMAKER_TOS_VERSIONS: Record<string, string> = {
  'Bet365': 'v2.4.1',
  'William Hill': 'v3.1.2',
  'Pinnacle': 'v1.8.3',
  'Betfair': 'v2.2.0',
  'Betway': 'v1.9.1',
  'PokerStars': 'v2.0.4',
  'Unibet': 'v1.7.2'
};

// TOS excerpts personalizzati per bookmaker
const BOOKMAKER_TOS_EXCERPTS: Record<string, string[]> = {
  'Bet365': [
    "L'età minima per aprire un conto è 18 anni. È necessario fornire documenti di identità validi.",
    "Le scommesse multiple e di sistema sono soggette a limiti massimi specifici per mercato.",
    "I prelievi possono richiedere fino a 5 giorni lavorativi per essere elaborati.",
    "È vietato utilizzare sistemi automatizzati o bot per piazzare scommesse."
  ],
  'William Hill': [
    "Tutti i conti sono soggetti a verifica dell'identità entro 72 ore dalla registrazione.",
    "Le quote possono cambiare in tempo reale. Le scommesse sono accettate alle quote al momento della conferma.",
    "È responsabilità del cliente verificare le regole specifiche di ogni sport prima di scommettere.",
    "I bonus hanno requisiti di puntata specifici che devono essere soddisfatti prima del prelievo."
  ],
  'Pinnacle': [
    "Pinnacle si riserva il diritto di limitare o chiudere conti che mostrano attività di arbitraggio.",
    "Tutte le scommesse sono soggette alle regole specifiche dello sport e del campionato.",
    "I limiti di scommessa possono essere ridotti in base al profilo di rischio del cliente.",
    "Le dispute sulle scommesse devono essere segnalate entro 30 giorni dall'evento."
  ],
  'Betfair': [
    "Come exchange, Betfair applica una commissione su tutte le vincite nette.",
    "È possibile sia 'puntare' (back) che 'bancare' (lay) sui mercati exchange.",
    "Le scommesse non abbinate vengono automaticamente cancellate alla chiusura del mercato.",
    "Betfair si riserva il diritto di sospendere mercati in caso di circostanze sospette."
  ],
  'Betway': [
    "Betway opera sotto licenze rilasciate da autorità di gioco regolamentate.",
    "È vietato condividere credenziali di accesso o permettere l'uso del conto a terzi.",
    "Le vincite superiori a determinati importi possono richiedere verifiche aggiuntive.",
    "Tutti i dati personali sono trattati secondo il GDPR e le normative sulla privacy."
  ],
  'PokerStars': [
    "PokerStars Sports opera separatamente dalla piattaforma poker con regole distinte.",
    "Le scommesse live sono soggette a ritardi di trasmissione e possono essere sospese.",
    "È vietato l'uso di software di terze parti per automatizzare le scommesse.",
    "I prelievi possono richiedere verifiche aggiuntive per importi superiori a €2.000."
  ],
  'Unibet': [
    "Unibet applica politiche di gioco responsabile con strumenti di auto-limitazione.",
    "Tutte le scommesse sono soggette alla normativa della giurisdizione di licenza.",
    "I mercati possono essere sospesi o chiusi anticipatamente in circostanze eccezionali.",
    "È responsabilità del cliente verificare la legalità delle scommesse nella propria giurisdizione."
  ]
};

class ConsentManager {
  private sessions: Map<string, ConsentSession> = new Map();
  private readonly CONSENT_VALIDITY_DAYS = 90;
  private readonly REMINDER_DAYS_BEFORE_EXPIRY = 7;
  private redisClient: Redis;

  constructor() {
    this.redisClient = new Redis({
      host: 'localhost',
      port: 6379,
      retryDelayOnFailover: 100,
      enableReadyCheck: false,  
      maxRetriesPerRequest: null,
      lazyConnect: true
    });

    this.redisClient.on('error', (error) => {
      console.error('[CONSENT] Redis connection error:', error);
    });
  }

  async getUserConsents(userId: string): Promise<UserConsent[]> {
    try {
      const cached = await this.redisClient.get(`consents:${userId}`);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (error) {
      console.error('[CONSENT] Redis error getting consents:', error);
    }
    
    return [];
  }

  async saveUserConsent(consent: UserConsent): Promise<void> {
    try {
      const consents = await this.getUserConsents(consent.userId);
      
      // Update existing consent or add new one
      const existingIndex = consents.findIndex(c => 
        c.bookmaker === consent.bookmaker
      );
      
      if (existingIndex >= 0) {
        consents[existingIndex] = consent;
      } else {
        consents.push(consent);
      }
      
      await this.redisClient.setex(
        `consents:${consent.userId}`, 
        this.CONSENT_VALIDITY_DAYS * 24 * 60 * 60, 
        JSON.stringify(consents)
      );
      
    } catch (error) {
      console.error('[CONSENT] Redis error saving consent:', error);
    }
  }

  async getConsentSession(userId: string): Promise<ConsentSession | null> {
    try {
      const cached = await this.redisClient.get(`consent_session:${userId}`);
      if (cached) {
        const session = JSON.parse(cached);
        this.sessions.set(userId, session);
        return session;
      }
    } catch (error) {
      console.error('[CONSENT] Redis error getting session:', error);
    }
    
    return this.sessions.get(userId) || null;
  }

  async createConsentSession(userId: string, bookmakers: string[]): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    const session: ConsentSession = {
      userId,
      pendingBookmakers: bookmakers,
      dailyConsentCheck: true,
      lastCheckDate: today
    };
    
    this.sessions.set(userId, session);
    
    try {
      await this.redisClient.setex(
        `consent_session:${userId}`, 
        24 * 60 * 60, // 24 hours
        JSON.stringify(session)
      );
    } catch (error) {
      console.error('[CONSENT] Redis error saving session:', error);
    }
  }

  getTOSExcerpts(bookmaker: string): string[] {
    return BOOKMAKER_TOS_EXCERPTS[bookmaker] || [
      "Si applicano i termini e condizioni standard del bookmaker.",
      "L'utente deve avere almeno 18 anni per utilizzare questo servizio.",
      "È necessario verificare l'identità prima del primo prelievo."
    ];
  }

  getCurrentTOSVersion(bookmaker: string): string {
    return BOOKMAKER_TOS_VERSIONS[bookmaker] || 'v1.0.0';
  }

  async checkConsentRequired(userId: string, bookmakers: string[]): Promise<{
    needsConsent: boolean;
    pendingBookmakers: string[];
    isFirstAccessToday: boolean;
    expiredConsents: UserConsent[];
  }> {
    const today = new Date().toISOString().split('T')[0];
    const existingSession = await this.getConsentSession(userId);
    const isFirstAccessToday = !existingSession || existingSession.lastCheckDate !== today;
    
    if (!isFirstAccessToday && existingSession) {
      return {
        needsConsent: existingSession.pendingBookmakers.length > 0,
        pendingBookmakers: existingSession.pendingBookmakers,
        isFirstAccessToday: false,
        expiredConsents: []
      };
    }
    
    const userConsents = await this.getUserConsents(userId);
    const pendingBookmakers: string[] = [];
    const expiredConsents: UserConsent[] = [];
    const now = Date.now();
    
    for (const bookmaker of bookmakers) {
      const currentVersion = this.getCurrentTOSVersion(bookmaker);
      const existingConsent = userConsents.find(c => c.bookmaker === bookmaker);
      
      if (!existingConsent) {
        // No consent exists
        pendingBookmakers.push(bookmaker);
      } else if (existingConsent.tosVersion !== currentVersion) {
        // TOS version changed, need new consent
        pendingBookmakers.push(bookmaker);
        expiredConsents.push(existingConsent);
      } else if (now > existingConsent.expiresAt) {
        // Consent expired (90 days)
        pendingBookmakers.push(bookmaker);
        expiredConsents.push(existingConsent);
      }
    }
    
    // Check for consents expiring soon (7 days)
    const expiringSoon = userConsents.filter(consent => {
      const daysUntilExpiry = (consent.expiresAt - now) / (24 * 60 * 60 * 1000);
      return daysUntilExpiry > 0 && daysUntilExpiry <= this.REMINDER_DAYS_BEFORE_EXPIRY;
    });
    
    // Send reminders for expiring consents
    for (const consent of expiringSoon) {
      await this.sendExpiryReminder(consent);
    }
    
    if (pendingBookmakers.length > 0 || isFirstAccessToday) {
      await this.createConsentSession(userId, pendingBookmakers);
    }
    
    return {
      needsConsent: pendingBookmakers.length > 0,
      pendingBookmakers,
      isFirstAccessToday,
      expiredConsents
    };
  }

  async recordConsent(
    userId: string, 
    bookmaker: string, 
    acknowledged: boolean,
    ipAddress: string,
    userAgent: string
  ): Promise<{ success: boolean; message: string }> {
    if (!acknowledged) {
      return { success: false, message: 'Consent must be acknowledged to proceed' };
    }
    
    const tosVersion = this.getCurrentTOSVersion(bookmaker);
    const now = Date.now();
    
    const consent: UserConsent = {
      userId,
      bookmaker,
      tosVersion,
      consentTimestamp: now,
      lastReminderSent: 0,
      ipAddress,
      userAgent,
      acknowledged: true,
      expiresAt: now + (this.CONSENT_VALIDITY_DAYS * 24 * 60 * 60 * 1000)
    };
    
    await this.saveUserConsent(consent);
    
    // Update session to remove this bookmaker from pending
    const session = await this.getConsentSession(userId);
    if (session) {
      session.pendingBookmakers = session.pendingBookmakers.filter(b => b !== bookmaker);
      
      this.sessions.set(userId, session);
      
      try {
        await this.redisClient.setex(
          `consent_session:${userId}`, 
          24 * 60 * 60,
          JSON.stringify(session)
        );
      } catch (error) {
        console.error('[CONSENT] Redis error updating session:', error);
      }
    }
    
    // Log analytics
    await this.logAnalyticsEvent(userId, 'ConsentGiven', {
      bookmaker,
      tosVersion,
      ipAddress,
      userAgent: userAgent.substring(0, 100),
      consentMethod: 'checkbox_acknowledgment'
    });
    
    console.log(`[CONSENT] User ${userId} consented to ${bookmaker} TOS ${tosVersion}`);
    
    return { 
      success: true, 
      message: `Consent recorded for ${bookmaker} (${tosVersion})` 
    };
  }

  async sendExpiryReminder(consent: UserConsent): Promise<void> {
    const daysSinceLastReminder = (Date.now() - consent.lastReminderSent) / (24 * 60 * 60 * 1000);
    
    // Send reminder only once per day
    if (daysSinceLastReminder < 1) {
      return;
    }
    
    const daysUntilExpiry = Math.ceil((consent.expiresAt - Date.now()) / (24 * 60 * 60 * 1000));
    
    try {
      // Mock notification sending - in production would use email/WhatsApp service
      console.log(`[CONSENT] Sending expiry reminder to user ${consent.userId}`);
      console.log(`[CONSENT] ${consent.bookmaker} consent expires in ${daysUntilExpiry} days`);
      
      // Update last reminder timestamp
      consent.lastReminderSent = Date.now();
      await this.saveUserConsent(consent);
      
      // Log analytics
      await this.logAnalyticsEvent(consent.userId, 'ConsentExpiryReminder', {
        bookmaker: consent.bookmaker,
        daysUntilExpiry,
        tosVersion: consent.tosVersion,
        reminderMethod: 'email_whatsapp'
      });
      
      // In production would implement:
      // await emailService.sendConsentReminder(userEmail, consent, daysUntilExpiry);
      // await whatsappService.sendConsentReminder(userPhone, consent, daysUntilExpiry);
      
    } catch (error) {
      console.error('[CONSENT] Error sending expiry reminder:', error);
    }
  }

  private async logAnalyticsEvent(userId: string, eventType: string, metadata: any): Promise<void> {
    try {
      const event = {
        eventType,
        userId,
        timestamp: new Date().toISOString(),
        metadata,
        source: 'consent_middleware'
      };

      console.log(`[CONSENT] Analytics: ${eventType}`, metadata);
      
      // In production would send to analytics service:
      // await analyticsService.track(event);
      
    } catch (error) {
      console.error('[CONSENT] Analytics logging error:', error);
    }
  }

  async getConsentStats(userId: string): Promise<any> {
    const consents = await this.getUserConsents(userId);
    const session = await this.getConsentSession(userId);
    const now = Date.now();
    
    const validConsents = consents.filter(c => now < c.expiresAt);
    const expiredConsents = consents.filter(c => now >= c.expiresAt);
    const expiringSoon = consents.filter(c => {
      const daysUntilExpiry = (c.expiresAt - now) / (24 * 60 * 60 * 1000);
      return daysUntilExpiry > 0 && daysUntilExpiry <= this.REMINDER_DAYS_BEFORE_EXPIRY;
    });
    
    return {
      totalConsents: consents.length,
      validConsents: validConsents.length,
      expiredConsents: expiredConsents.length,
      expiringSoon: expiringSoon.length,
      pendingBookmakers: session?.pendingBookmakers || [],
      consentValidityDays: this.CONSENT_VALIDITY_DAYS,
      reminderDaysBeforeExpiry: this.REMINDER_DAYS_BEFORE_EXPIRY,
      consents: consents.map(c => ({
        bookmaker: c.bookmaker,
        tosVersion: c.tosVersion,
        consentDate: new Date(c.consentTimestamp).toISOString(),
        expiresAt: new Date(c.expiresAt).toISOString(),
        daysUntilExpiry: Math.ceil((c.expiresAt - now) / (24 * 60 * 60 * 1000)),
        isValid: now < c.expiresAt,
        acknowledged: c.acknowledged
      }))
    };
  }
}

// Singleton instance
const consentManager = new ConsentManager();

// Middleware function
export const consentMiddleware = async (
  req: ConsentRequest, 
  res: Response, 
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.headers['x-user-id'] as string;
    const selectedBookmakers = (req.headers['x-selected-bookmakers'] as string)?.split(',') || ['Bet365'];
    
    if (!userId) {
      return next();
    }

    const consentCheck = await consentManager.checkConsentRequired(userId, selectedBookmakers);
    
    // Add consent status to request
    req.consentStatus = consentCheck;
    
    // If consent is needed, block the request
    if (consentCheck.needsConsent && consentCheck.pendingBookmakers.length > 0) {
      res.setHeader('X-Consent-Required', 'true');
      res.setHeader('X-Pending-Bookmakers', consentCheck.pendingBookmakers.join(','));
      res.setHeader('X-First-Access-Today', consentCheck.isFirstAccessToday.toString());
      
      const tosData = consentCheck.pendingBookmakers.map(bookmaker => ({
        bookmaker,
        version: consentManager.getCurrentTOSVersion(bookmaker),
        excerpts: consentManager.getTOSExcerpts(bookmaker)
      }));
      
      return res.status(428).json({
        error: "Terms of Service consent required",
        message: `Please review and accept the Terms of Service for: ${consentCheck.pendingBookmakers.join(', ')}`,
        consentRequired: {
          isFirstAccessToday: consentCheck.isFirstAccessToday,
          pendingBookmakers: consentCheck.pendingBookmakers,
          expiredConsents: consentCheck.expiredConsents.length,
          tosData,
          consentUrl: `/api/consent/${userId}/give-consent`
        }
      });
    }
    
    // Add headers for completed consents
    res.setHeader('X-Consent-Required', 'false');
    res.setHeader('X-First-Access-Today', consentCheck.isFirstAccessToday.toString());
    
    next();

  } catch (error) {
    console.error('[CONSENT] Middleware error:', error);
    next(); // Continue on error, don't block legitimate users
  }
};

// Export manager for API endpoints
export { consentManager };