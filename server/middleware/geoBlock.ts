import { Request, Response, NextFunction } from 'express';

// Paesi consentiti per l'accesso alle funzionalità di betting
const ALLOWED_COUNTRIES = [
  'IT', // Italia
  'GB', // Regno Unito
  'IE', // Irlanda
  'MT', // Malta
  'ES', // Spagna
  'FR', // Francia
  'DE', // Germania
  'NL', // Paesi Bassi
  'BE', // Belgio
  'AT', // Austria
  'CH', // Svizzera
  'SE', // Svezia
  'DK', // Danimarca
  'NO', // Norvegia
  'FI', // Finlandia
];

// Servizio GeoIP semplificato (in produzione usare MaxMind o simili)
interface GeoIPResponse {
  country_code: string;
  country_name: string;
  ip: string;
}

async function getCountryFromIP(ip: string): Promise<string | null> {
  try {
    // In sviluppo, simula diverse geo-location
    if (process.env.NODE_ENV === 'development') {
      // Simula IP italiani per default in dev
      if (ip === '127.0.0.1' || ip === '::1' || ip.startsWith('192.168') || ip.startsWith('10.')) {
        return 'IT';
      }
    }

    // In produzione, usare un servizio GeoIP reale come ip-api.com o MaxMind
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    
    const response = await fetch(`http://ip-api.com/json/${ip}?fields=countryCode`, {
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      console.warn(`[GEO-BLOCK] GeoIP API error: ${response.status}`);
      return null;
    }

    const data = await response.json();
    return data.countryCode || null;
  } catch (error) {
    console.error('[GEO-BLOCK] Error fetching country:', error);
    return null;
  }
}

function getClientIP(req: Request): string {
  // Priorità degli header per determinare l'IP reale del client
  const xForwardedFor = req.headers['x-forwarded-for'] as string;
  const xRealIP = req.headers['x-real-ip'] as string;
  const cfConnectingIP = req.headers['cf-connecting-ip'] as string; // Cloudflare
  const xClientIP = req.headers['x-client-ip'] as string;

  let clientIP: string;

  // CloudFlare CF-Connecting-IP ha la massima priorità
  if (cfConnectingIP) {
    clientIP = cfConnectingIP;
  }
  // X-Forwarded-For può contenere multiple IP separate da virgole
  else if (xForwardedFor) {
    clientIP = xForwardedFor.split(',')[0].trim();
  }
  // X-Real-IP
  else if (xRealIP) {
    clientIP = xRealIP;
  }
  // X-Client-IP
  else if (xClientIP) {
    clientIP = xClientIP;
  }
  // Fallback all'IP della connessione diretta
  else {
    clientIP = req.connection.remoteAddress || req.socket.remoteAddress || req.ip || '127.0.0.1';
  }

  // Rimuovi prefisso IPv6 se presente
  if (clientIP.startsWith('::ffff:')) {
    clientIP = clientIP.substring(7);
  }

  console.log(`[GEO-BLOCK] Client IP detected: ${clientIP} (headers: CF=${cfConnectingIP}, XFF=${xForwardedFor}, XReal=${xRealIP})`);
  return clientIP;
}

export function geoBlockMiddleware(req: Request, res: Response, next: NextFunction) {
  // Bypass per utenti autenticati con ruoli speciali (admin, tester, etc.)
  const user = (req as any).user;
  if (user && (user.role === 'admin' || user.role === 'tester' || user.bypass_geo === true)) {
    console.log(`[GEO-BLOCK] Bypassing geo-block for user ${user.id} with role ${user.role}`);
    return next();
  }

  const clientIP = getClientIP(req);
  
  // Determina il paese dal IP
  getCountryFromIP(clientIP)
    .then((countryCode) => {
      if (!countryCode) {
        console.warn(`[GEO-BLOCK] Could not determine country for IP ${clientIP}, allowing access`);
        // In caso di errore GeoIP, permettiamo l'accesso per non bloccare utenti legittimi
        return next();
      }

      console.log(`[GEO-BLOCK] IP ${clientIP} resolved to country: ${countryCode}`);

      // Verifica se il paese è consentito
      if (!ALLOWED_COUNTRIES.includes(countryCode)) {
        console.warn(`[GEO-BLOCK] Access denied for country ${countryCode} from IP ${clientIP}`);
        
        return res.status(403).json({
          error: 'Geographic Restriction',
          message: 'Access to betting services is not available in your country due to regulatory restrictions.',
          country_code: countryCode,
          ip: clientIP,
          allowed_countries: ALLOWED_COUNTRIES,
          timestamp: new Date().toISOString()
        });
      }

      // Paese consentito, continua
      console.log(`[GEO-BLOCK] Access granted for country ${countryCode} from IP ${clientIP}`);
      
      // Aggiungi informazioni geo ai header di risposta per debugging
      res.setHeader('X-Client-Country', countryCode);
      res.setHeader('X-Client-IP', clientIP);
      res.setHeader('X-Geo-Allowed', 'true');
      
      next();
    })
    .catch((error) => {
      console.error('[GEO-BLOCK] Error in geo-blocking middleware:', error);
      // In caso di errore, permettiamo l'accesso per non bloccare utenti legittimi
      next();
    });
}

// Middleware specifico per endpoint di betting ad alto rischio
export function strictGeoBlockMiddleware(req: Request, res: Response, next: NextFunction) {
  const clientIP = getClientIP(req);
  
  getCountryFromIP(clientIP)
    .then((countryCode) => {
      if (!countryCode) {
        console.error(`[STRICT-GEO-BLOCK] Could not determine country for IP ${clientIP}, denying access to betting endpoint`);
        return res.status(403).json({
          error: 'Geographic Verification Required',
          message: 'Unable to verify your location. Betting services require geographic verification.',
          ip: clientIP
        });
      }

      if (!ALLOWED_COUNTRIES.includes(countryCode)) {
        console.warn(`[STRICT-GEO-BLOCK] Betting access denied for country ${countryCode} from IP ${clientIP}`);
        
        return res.status(403).json({
          error: 'Betting Restricted',
          message: 'Betting services are not available in your jurisdiction.',
          country_code: countryCode,
          ip: clientIP,
          endpoint: req.path
        });
      }

      console.log(`[STRICT-GEO-BLOCK] Betting access granted for country ${countryCode} from IP ${clientIP}`);
      next();
    })
    .catch((error) => {
      console.error('[STRICT-GEO-BLOCK] Error in strict geo-blocking:', error);
      // Per endpoint di betting, in caso di errore blocchiamo l'accesso
      res.status(500).json({
        error: 'Geographic Verification Error',
        message: 'Unable to process geographic verification. Please try again later.'
      });
    });
}

// Endpoint per testare la geo-location
export function geoLocationTest(req: Request, res: Response) {
  const clientIP = getClientIP(req);
  
  getCountryFromIP(clientIP)
    .then((countryCode) => {
      res.json({
        ip: clientIP,
        country_code: countryCode,
        is_allowed: countryCode ? ALLOWED_COUNTRIES.includes(countryCode) : false,
        allowed_countries: ALLOWED_COUNTRIES,
        headers: {
          'x-forwarded-for': req.headers['x-forwarded-for'],
          'cf-connecting-ip': req.headers['cf-connecting-ip'],
          'x-real-ip': req.headers['x-real-ip'],
          'x-client-ip': req.headers['x-client-ip']
        },
        timestamp: new Date().toISOString()
      });
    })
    .catch((error) => {
      res.status(500).json({
        error: 'GeoIP Service Error',
        message: error.message,
        ip: clientIP
      });
    });
}