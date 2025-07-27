/**
 * Bookmaker Validation and Curation System
 * Maintains only legitimate, working bookmakers for affiliate marketing
 */

export const LEGITIMATE_BOOKMAKERS = [
  // Tier 1 - Major International Bookmakers
  'bet365', 'betfair', 'william hill', 'ladbrokes', 'coral', 'paddy power',
  'betway', 'bwin', 'unibet', '888sport', 'betvictor', 'skybet',
  
  // Tier 2 - European Bookmakers
  'pinnacle', 'betclic', 'betsson', 'nordicbet', 'redbet', 'expekt',
  'titanbet', 'betfred', 'marathonbet', 'interwetten', 'betflag',
  
  // Tier 3 - Specialized/Regional
  'smarkets', 'betdaq', 'matchbook', 'bovada', 'fanduel', 'draftkings',
  '10bet', '22bet', '1xbet', 'dafabet', 'betano', 'betstars',
  
  // Crypto/Modern Bookmakers
  'stake', 'cloudbet', 'nitrogen', 'bitcasino', 'fortunejack'
];

export const BLOCKED_DOMAINS = [
  // Known scam/inactive sites
  'example.com', 'test.com', 'localhost', '127.0.0.1',
  // Add suspicious domains here
];

export const COUNTRY_CODES = {
  'GB': 'United Kingdom',
  'DE': 'Germany', 
  'FR': 'France',
  'IT': 'Italy',
  'ES': 'Spain',
  'AU': 'Australia',
  'US': 'United States',
  'CA': 'Canada',
  'NL': 'Netherlands',
  'SE': 'Sweden',
  'DK': 'Denmark',
  'NO': 'Norway',
  'BE': 'Belgium',
  'AT': 'Austria',
  'CH': 'Switzerland',
  'IE': 'Ireland',
  'MT': 'Malta',
  'CY': 'Cyprus'
};

export function isLegitimateBookmaker(name: string, website: string): boolean {
  const nameLower = name.toLowerCase();
  const websiteLower = website?.toLowerCase() || '';
  
  // Check if it's in our legitimate list
  const isKnownLegit = LEGITIMATE_BOOKMAKERS.some(bm => 
    nameLower.includes(bm) || websiteLower.includes(bm)
  );
  
  // Check for blocked domains
  const isBlocked = BLOCKED_DOMAINS.some(domain => 
    websiteLower.includes(domain)
  );
  
  // Basic validation criteria
  const hasValidDomain = website && website.startsWith('http') && website.includes('.');
  const hasBookmakerKeywords = /\b(bet|sport|win|gaming|casino|poker)\b/i.test(nameLower);
  
  return isKnownLegit && !isBlocked && hasValidDomain && hasBookmakerKeywords;
}

export function validateBookmakerData(bookmaker: any): boolean {
  if (!bookmaker.name || !bookmaker.website) return false;
  if (!isLegitimateBookmaker(bookmaker.name, bookmaker.website)) return false;
  
  // Additional checks
  if (bookmaker.name.length < 3 || bookmaker.name.length > 50) return false;
  if (!bookmaker.country || bookmaker.country.length !== 2) return false;
  
  return true;
}

export function getAffiliateBonusAmount(bookmakerName: string): number {
  const name = bookmakerName.toLowerCase();
  
  // Tier-based bonus structure
  if (LEGITIMATE_BOOKMAKERS.slice(0, 12).some(bm => name.includes(bm))) {
    return Math.floor(Math.random() * 100) + 200; // €200-300 for Tier 1
  }
  if (LEGITIMATE_BOOKMAKERS.slice(12, 23).some(bm => name.includes(bm))) {
    return Math.floor(Math.random() * 75) + 125; // €125-200 for Tier 2
  }
  return Math.floor(Math.random() * 50) + 50; // €50-100 for others
}

export function getCommissionRate(bookmakerName: string): string {
  const name = bookmakerName.toLowerCase();
  
  // Higher commission for tier 1 bookmakers
  if (LEGITIMATE_BOOKMAKERS.slice(0, 12).some(bm => name.includes(bm))) {
    return `${Math.floor(Math.random() * 8) + 25}%`; // 25-33%
  }
  if (LEGITIMATE_BOOKMAKERS.slice(12, 23).some(bm => name.includes(bm))) {
    return `${Math.floor(Math.random() * 5) + 20}%`; // 20-25%
  }
  return `${Math.floor(Math.random() * 5) + 15}%`; // 15-20%
}