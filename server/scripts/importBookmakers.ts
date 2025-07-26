import { readFileSync } from 'fs';
import { parse } from 'csv-parse/sync';
import { db } from '../db';
import { bookmakers } from '@shared/schema';

interface BookmakerCSVRow {
  id: string;
  name: string;
  siteUrl: string;
  betUrlTemplate: string;
  logoUrl: string;
  country: string;
  region: string;
  status: string;
  commission: string;
  maxStake: string;
  currencies: string;
  sports: string;
  markets: string;
  liveSupport: string;
  mobileApp: string;
  apiAccess: string;
  reputation: string;
  founded: string;
  license: string;
  contactEmail: string;
  supportPhone: string;
}

// Major global bookmakers data
const BOOKMAKERS_DATA = `id,name,siteUrl,betUrlTemplate,logoUrl,country,region,status,commission,maxStake,currencies,sports,markets,liveSupport,mobileApp,apiAccess,reputation,founded,license,contactEmail,supportPhone
bet365,Bet365,https://www.bet365.com,https://www.bet365.com/betslip/?selection={selection}&odds={odds},https://logos.bet365.com/logo.png,GB,EU,active,0.05,10000,GBP|EUR|USD,football|basketball|tennis|cricket|rugby|golf|baseball|hockey|soccer,match_winner|over_under|handicap|correct_score|both_teams_score,true,true,true,9.5,2000,UK Gambling Commission,support@bet365.com,+44-1782-684757
williamhill,William Hill,https://sports.williamhill.com,https://sports.williamhill.com/betting/betslip?selection={selection},https://logos.williamhill.com/logo.png,GB,EU,active,0.04,8000,GBP|EUR|USD,football|basketball|tennis|cricket|rugby|golf|snooker|darts,match_winner|over_under|handicap|first_goal|anytime_scorer,true,true,false,9.2,1934,UK Gambling Commission,help@williamhill.com,+44-800-0288-365
betfair,Betfair Exchange,https://www.betfair.com,https://www.betfair.com/exchange/betslip?selection={selection}&odds={odds},https://logos.betfair.com/logo.png,GB,EU,active,0.02,0,GBP|EUR|USD,football|basketball|tennis|cricket|rugby|golf|politics|entertainment,match_winner|over_under|handicap|correct_score|next_goal,true,true,true,9.8,2000,UK Gambling Commission,support@betfair.com,+44-207-151-5000
pinnacle,Pinnacle,https://www.pinnacle.com,https://www.pinnacle.com/betslip?selection={selection},https://logos.pinnacle.com/logo.png,CW,INTL,active,0.0,25000,USD|EUR|GBP|CAD,football|basketball|tennis|baseball|hockey|mma|boxing|esports,match_winner|over_under|handicap|period_betting|prop_bets,true,true,true,9.7,1998,Curacao eGaming,support@pinnacle.com,+1-866-332-7731
unibet,Unibet,https://www.unibet.com,https://www.unibet.com/betting/betslip?selection={selection},https://logos.unibet.com/logo.png,MT,EU,active,0.06,5000,EUR|GBP|USD|SEK,football|basketball|tennis|cricket|rugby|golf|handball|volleyball,match_winner|over_under|handicap|both_teams_score|first_half,true,true,false,8.9,1997,Malta Gaming Authority,support@unibet.com,+356-2133-3444
ladbrokes,Ladbrokes,https://sports.ladbrokes.com,https://sports.ladbrokes.com/betting/betslip?selection={selection},https://logos.ladbrokes.com/logo.png,GB,EU,active,0.05,6000,GBP|EUR|USD,football|basketball|tennis|cricket|rugby|golf|greyhounds|horses,match_winner|over_under|handicap|correct_score|first_goal,true,true,false,8.7,1886,UK Gambling Commission,help@ladbrokes.com,+44-800-032-1133
paddypower,Paddy Power,https://www.paddypower.com,https://www.paddypower.com/bet?selection={selection},https://logos.paddypower.com/logo.png,IE,EU,active,0.05,5000,EUR|GBP|USD,football|basketball|tennis|cricket|rugby|golf|gaelic|hurling,match_winner|over_under|handicap|both_teams_score|novelty_bets,true,true,false,8.8,1988,Irish Revenue,info@paddypower.com,+353-1-905-0132
coral,Coral,https://sports.coral.co.uk,https://sports.coral.co.uk/betting/betslip?selection={selection},https://logos.coral.com/logo.png,GB,EU,active,0.05,5000,GBP|EUR,football|basketball|tennis|cricket|rugby|golf|boxing|darts,match_winner|over_under|handicap|correct_score|anytime_scorer,true,true,false,8.6,1926,UK Gambling Commission,help@coral.co.uk,+44-800-0284-622
skybet,SkyBet,https://www.skybet.com,https://www.skybet.com/betting/betslip?selection={selection},https://logos.skybet.com/logo.png,GB,EU,active,0.05,3000,GBP,football|basketball|tennis|cricket|rugby|golf|snooker|darts,match_winner|over_under|handicap|both_teams_score|corners,true,true,false,8.5,2001,UK Gambling Commission,help@skybet.com,+44-333-0083-365
betway,Betway,https://betway.com,https://betway.com/betslip?selection={selection},https://logos.betway.com/logo.png,MT,EU,active,0.05,10000,EUR|GBP|USD|ZAR,football|basketball|tennis|cricket|rugby|golf|esports|mma,match_winner|over_under|handicap|correct_score|player_props,true,true,false,8.9,2006,Malta Gaming Authority,support@betway.com,+356-2778-0155
bwin,bwin,https://sports.bwin.com,https://sports.bwin.com/betting/betslip?selection={selection},https://logos.bwin.com/logo.png,MT,EU,active,0.05,5000,EUR|GBP|USD,football|basketball|tennis|cricket|rugby|golf|handball|volleyball,match_winner|over_under|handicap|both_teams_score|corners,true,true,false,8.4,1997,Malta Gaming Authority,support@bwin.com,+356-2778-0100
interwetten,Interwetten,https://www.interwetten.com,https://www.interwetten.com/betting/betslip?selection={selection},https://logos.interwetten.com/logo.png,MT,EU,active,0.04,7500,EUR|GBP|USD,football|basketball|tennis|cricket|rugby|golf|handball|volleyball,match_winner|over_under|handicap|both_teams_score|cards,true,true,false,8.3,1990,Malta Gaming Authority,support@interwetten.com,+356-2778-2778
marathonbet,Marathon Bet,https://www.marathonbet.com,https://www.marathonbet.com/betting/betslip?selection={selection},https://logos.marathonbet.com/logo.png,CW,INTL,active,0.03,15000,EUR|GBP|USD|RUB,football|basketball|tennis|cricket|rugby|golf|volleyball|handball,match_winner|over_under|handicap|both_teams_score|period_betting,true,true,false,8.6,1997,Curacao eGaming,support@marathonbet.com,+357-2200-5500
sbobet,SBOBET,https://www.sbobet.com,https://www.sbobet.com/betting/betslip?selection={selection},https://logos.sbobet.com/logo.png,PH,ASIA,active,0.04,50000,USD|EUR|GBP|HKD,football|basketball|tennis|cricket|rugby|golf|badminton|table_tennis,match_winner|over_under|handicap|both_teams_score|asian_handicap,true,true,false,8.7,2004,Philippines CEZA,cs@sbobet.com,+63-2-880-2888
1xbet,1xBet,https://1xbet.com,https://1xbet.com/betting/betslip?selection={selection},https://logos.1xbet.com/logo.png,CW,INTL,active,0.06,100000,USD|EUR|GBP|RUB,football|basketball|tennis|cricket|rugby|golf|esports|virtual,match_winner|over_under|handicap|both_teams_score|player_props,true,true,false,7.9,2007,Curacao eGaming,info@1xbet.com,+357-2200-0067
dafabet,Dafabet,https://www.dafabet.com,https://www.dafabet.com/betting/betslip?selection={selection},https://logos.dafabet.com/logo.png,PH,ASIA,active,0.05,25000,USD|EUR|GBP|THB,football|basketball|tennis|cricket|rugby|golf|badminton|volleyball,match_winner|over_under|handicap|both_teams_score|asian_handicap,true,true,false,8.2,2004,Philippines CEZA,support@dafabet.com,+63-2-887-8888
draftkings,DraftKings,https://sportsbook.draftkings.com,https://sportsbook.draftkings.com/betslip?selection={selection},https://logos.draftkings.com/logo.png,US,NA,active,0.1,10000,USD,football|basketball|tennis|baseball|hockey|golf|mma|soccer,match_winner|over_under|handicap|player_props|same_game_parlay,true,true,true,9.1,2012,Multiple US States,support@draftkings.com,+1-855-357-2387
fanduel,FanDuel,https://sportsbook.fanduel.com,https://sportsbook.fanduel.com/betslip?selection={selection},https://logos.fanduel.com/logo.png,US,NA,active,0.1,10000,USD,football|basketball|tennis|baseball|hockey|golf|mma|soccer,match_winner|over_under|handicap|player_props|boosts,true,true,true,9.0,2009,Multiple US States,support@fanduel.com,+1-800-326-3835
betmgm,BetMGM,https://sports.betmgm.com,https://sports.betmgm.com/betslip?selection={selection},https://logos.betmgm.com/logo.png,US,NA,active,0.1,10000,USD,football|basketball|tennis|baseball|hockey|golf|mma|soccer,match_winner|over_under|handicap|player_props|parlays,true,true,false,8.8,2018,Multiple US States,support@betmgm.com,+1-888-463-8646
caesars,Caesars Sportsbook,https://www.caesars.com/sportsbook,https://www.caesars.com/sportsbook/betslip?selection={selection},https://logos.caesars.com/logo.png,US,NA,active,0.1,10000,USD,football|basketball|tennis|baseball|hockey|golf|mma|soccer,match_winner|over_under|handicap|player_props|live_betting,true,true,false,8.7,2021,Multiple US States,support@caesars.com,+1-855-633-8238
pointsbet,PointsBet,https://pointsbet.com,https://pointsbet.com/betslip?selection={selection},https://logos.pointsbet.com/logo.png,US,NA,active,0.08,25000,USD|AUD,football|basketball|tennis|baseball|hockey|golf|mma|afl,match_winner|over_under|handicap|player_props|pointsbetting,true,true,false,8.3,2017,Multiple US States,support@pointsbet.com,+1-833-648-7638`;

export async function importBookmakers(): Promise<void> {
  console.log('Starting bookmaker import...');
  
  try {
    // Parse CSV data
    const records: BookmakerCSVRow[] = parse(BOOKMAKERS_DATA, {
      columns: true,
      skip_empty_lines: true,
    });

    console.log(`Parsed ${records.length} bookmaker records`);

    // Process and insert bookmakers
    for (const record of records) {
      try {
        const bookmakerData = {
          id: record.id,
          name: record.name,
          siteUrl: record.siteUrl,
          betUrlTemplate: record.betUrlTemplate,
          logoUrl: record.logoUrl,
          country: record.country,
          region: record.region,
          status: record.status as 'active' | 'inactive' | 'maintenance',
          commission: parseFloat(record.commission),
          maxStake: parseInt(record.maxStake),
          currencies: record.currencies.split('|'),
          sports: record.sports.split('|'),
          markets: record.markets.split('|'),
          liveSupport: record.liveSupport === 'true',
          mobileApp: record.mobileApp === 'true',
          apiAccess: record.apiAccess === 'true',
          reputation: parseFloat(record.reputation),
          founded: parseInt(record.founded),
          license: record.license,
          contactEmail: record.contactEmail,
          supportPhone: record.supportPhone,
        };

        // Upsert bookmaker
        await db.insert(bookmakers)
          .values(bookmakerData)
          .onConflictDoUpdate({
            target: bookmakers.id,
            set: {
              ...bookmakerData,
              updatedAt: new Date(),
            },
          });

        console.log(`✅ Imported: ${record.name}`);
      } catch (error) {
        console.error(`❌ Failed to import ${record.name}:`, error);
      }
    }

    console.log('✅ Bookmaker import completed successfully');

    // Generate summary
    const summary = await db.select().from(bookmakers);
    console.log(`\n📊 Import Summary:`);
    console.log(`Total bookmakers in database: ${summary.length}`);
    
    const byRegion = summary.reduce((acc, bm) => {
      acc[bm.region] = (acc[bm.region] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    console.log('By region:', byRegion);
    
    const byStatus = summary.reduce((acc, bm) => {
      acc[bm.status] = (acc[bm.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    console.log('By status:', byStatus);

  } catch (error) {
    console.error('❌ Bookmaker import failed:', error);
    throw error;
  }
}

// CLI execution
if (require.main === module) {
  importBookmakers()
    .then(() => {
      console.log('Import script completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Import script failed:', error);
      process.exit(1);
    });
}