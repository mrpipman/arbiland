import cron from 'node-cron';
import { storage } from './storage';
import { CacheManager } from './cache';

interface UpdateStatus {
  liveLastUpdate: Date;
  prematchLastUpdate: Date;
  liveStatus: 'running' | 'idle' | 'error';
  prematchStatus: 'running' | 'idle' | 'error';
}

let updateStatus: UpdateStatus = {
  liveLastUpdate: new Date(),
  prematchLastUpdate: new Date(),
  liveStatus: 'idle',
  prematchStatus: 'idle',
};

// Mock odds data for demonstration - in production, replace with real API calls
const generateMockOdds = (isLive: boolean) => {
  const bookmakers = ['Bet365', 'William Hill', 'Betfair', 'Pinnacle', 'Unibet'];
  const sports = ['Football', 'Basketball', 'Tennis', 'Soccer'];
  
  return Array.from({ length: Math.floor(Math.random() * 20) + 5 }, (_, i) => ({
    id: `${isLive ? 'live' : 'prematch'}_${Date.now()}_${i}`,
    eventId: `event_${Math.floor(Math.random() * 100)}`,
    bookmaker: bookmakers[Math.floor(Math.random() * bookmakers.length)],
    sport: sports[Math.floor(Math.random() * sports.length)],
    market: 'match_winner',
    selection: ['home', 'away', 'draw'][Math.floor(Math.random() * 3)],
    odds: (Math.random() * 5 + 1.1).toFixed(2),
    isLive,
    lastUpdate: new Date(),
  }));
};

// Fetch live odds every 5 seconds
export async function fetchLiveOdds() {
  console.log('🔴 Fetching live odds...');
  updateStatus.liveStatus = 'running';
  
  try {
    // In production, replace with actual API calls to bookmakers
    const liveOdds = generateMockOdds(true);
    
    // Store odds in database
    for (const odds of liveOdds) {
      await storage.createOdds({
        eventId: odds.eventId,
        bookmakerId: odds.bookmaker, // In production, map to actual bookmaker IDs
        market: odds.market,
        selection: odds.selection,
        odds: parseFloat(odds.odds),
        isLive: true,
      });
    }
    
    // Invalidate related cache
    await CacheManager.invalidatePattern('*live*');
    await CacheManager.invalidatePattern('*opportunities*');
    
    updateStatus.liveLastUpdate = new Date();
    updateStatus.liveStatus = 'idle';
    
    console.log(`✅ Updated ${liveOdds.length} live odds`);
  } catch (error) {
    console.error('❌ Error fetching live odds:', error);
    updateStatus.liveStatus = 'error';
  }
}

// Fetch pre-match odds every 30 seconds
export async function fetchPrematchOdds() {
  console.log('🟡 Fetching pre-match odds...');
  updateStatus.prematchStatus = 'running';
  
  try {
    // In production, replace with actual API calls
    const prematchOdds = generateMockOdds(false);
    
    // Store odds in database
    for (const odds of prematchOdds) {
      await storage.createOdds({
        eventId: odds.eventId,
        bookmakerId: odds.bookmaker,
        market: odds.market,
        selection: odds.selection,
        odds: parseFloat(odds.odds),
        isLive: false,
      });
    }
    
    // Invalidate related cache
    await CacheManager.invalidatePattern('*prematch*');
    await CacheManager.invalidatePattern('*opportunities*');
    
    updateStatus.prematchLastUpdate = new Date();
    updateStatus.prematchStatus = 'idle';
    
    console.log(`✅ Updated ${prematchOdds.length} pre-match odds`);
  } catch (error) {
    console.error('❌ Error fetching pre-match odds:', error);
    updateStatus.prematchStatus = 'error';
  }
}

// Start schedulers
export function startSchedulers() {
  console.log('🚀 Starting odds schedulers...');
  
  // Live odds every 5 seconds
  cron.schedule('*/5 * * * * *', fetchLiveOdds);
  
  // Pre-match odds every 30 seconds
  cron.schedule('*/30 * * * * *', fetchPrematchOdds);
  
  // Initial fetch
  setTimeout(fetchLiveOdds, 1000);
  setTimeout(fetchPrematchOdds, 2000);
}

// Get current update status
export function getUpdateStatus(): UpdateStatus {
  return updateStatus;
}

// ETL functions for analytics
export async function runDailyETL() {
  console.log('📊 Running daily ETL process...');
  
  try {
    // Extract bet results and sure bets from the last 24 hours
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    
    // In production, implement actual ETL logic
    const extractedData = {
      betResults: await storage.getBetsAfterDate(yesterday),
      sureBets: await storage.getOpportunitiesAfterDate(yesterday),
      userStats: await storage.getUserStatsAfterDate(yesterday),
    };
    
    // Transform data for BigQuery
    const transformedData = {
      ...extractedData,
      processedAt: new Date(),
      recordCount: extractedData.betResults.length + extractedData.sureBets.length,
    };
    
    // In production: Load into BigQuery using bq CLI
    console.log(`📈 ETL completed: ${transformedData.recordCount} records processed`);
    
    return transformedData;
  } catch (error) {
    console.error('❌ ETL process failed:', error);
    throw error;
  }
}

// Schedule daily ETL at 2 AM
cron.schedule('0 2 * * *', runDailyETL);