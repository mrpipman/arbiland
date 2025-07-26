import { storage } from '../storage';
import { randomUUID } from 'crypto';

// Comprehensive list of bookmakers from top100bookmakers.com
const bookmakersList = [
  "0xBET", "10bet", "10bet.com", "10CRIC", "123bet", "12BET", "12Play", "188BET", "1957bet", "1Bet", "1RED", "1win", "1xBet", "1xBit", "1xStavka",
  "20Bet", "21bets", "21bets.io", "21LuckyBet", "22BET", "24Bettle", "2win", "310win", "31bet", "32Red", "3et", "4Kasino", "4rabet", "500.casino", "500.com",
  "7bet", "7bets", "888 Sport", "8888", "888Bet Mozambique", "888Bet Tanzania", "888starz.bet", "88Bet", "96.com", "9Club",
  "A McLean Bookmakers", "AbaBet", "AccessBET", "Action247", "Adjarabet", "Admiral", "Afropari", "AK BETS", "All British Casino", "All Right Casino",
  "Allbet", "AllSpins", "Alphawin", "Andromeda Bet", "Aposta.La", "Arcanebet", "ArcticBet", "Asianconnect", "Asianodds", "Astekbet", "ATG",
  "b-Bets", "B9casino", "Backhouse bet", "Badshahcric", "Bahigo", "Bahisbey", "BahseGel", "Baji", "BalkanBet", "BallyBet", "Bangbet", "Bankonbet",
  "Barstool Sportsbook", "BassBet", "BataviaBets", "Batery", "Batery.win", "Baumbet", "BC.Game", "Bdmbet", "Best Bookies", "Bet It All", "Bet Live",
  "Bet On Alfa", "Bet Plays", "Bet UK", "bet-at-home", "Bet-Football", "BET-IBC", "Bet.co.za", "Bet.era", "bet.me", "Bet25", "Bet2fun", "bet365",
  "Bet442", "bet7", "Bet777", "BET99", "Bet9ja", "Betaland", "BetAlice", "BetAmerica", "Betandreas", "Betandyou", "Betano", "Betarno", "BetBeast",
  "Betbird", "BetBlast", "Betboo", "Betboro", "Betcenter", "BetCity", "BetCity.nl", "BetClic", "BetConnect", "Betcris", "BetCup", "Betdaq",
  "BetDeluxe", "Betdex", "Betebet", "BetElite", "Betfair", "BETFAN", "Betfinal", "betFIRST", "Betfive", "BetFlag", "Betflip", "Betfred", "BetFury",
  "BetGoodwin", "Betgrouse", "BetGRW", "Bethard", "Betibet", "Betify", "Betika", "BetInAsia", "Betinia", "Betitaly", "Betiton", "BetJam", "Betjili",
  "BetKing", "betkwiff", "Betland", "Betlive", "Betman", "BetMatch", "BetMGM", "BetMorph", "Betmotion", "Betnacional", "Betnero", "BetNFlix",
  "Betobet", "Betole", "BetOlimp", "BetOnRed", "BetOspin", "Betovo", "Betpanda.io", "betPARX", "BetPas", "betPawa", "BetPlay", "BetPoint",
  "BetPremium", "BetRebels", "Betrino", "Betriot", "BetRivers.NET", "Betroad", "Bets10", "Bets24", "Betsafe", "BetSala", "Betsamigo", "BetSense",
  "Betshop", "Betsio", "BetSofa", "Betspino", "Betsport24", "BetSports", "Betss", "Betssen", "Betsson", "BetStorm", "Betstro", "Betsul",
  "Betswap.gg", "BetTarget", "Betters", "Betti", "BetTilt", "Bettingcom", "Bettingfellow", "BetTrusted", "BetVictor", "Betway", "BetWild",
  "BetWinner", "Betxchange", "BetXperts", "Betyco", "Betzest", "BetZone", "BigBet", "BigBoost", "Binary.com", "Bitstarz", "BK8", "Blackjack Ballroom",
  "BlazeBet", "Bluebet", "BoaBoa", "Bodog", "BoomBet", "BoyleSports", "BravoPoker", "Bravo Bet", "Bravado", "Breakaway", "Bright", "BTTS",
  "BullBet", "BurningBet", "BuyIn", "BWin", "Caesinocom", "Caesars", "CafeCasino", "Caliente", "Camel", "CampeonBet", "Carabao", "CasiGo",
  "Casino Days", "Casino Euro", "Casino Gods", "Casino Heroes", "Casino Las Vegas", "Casino Luck", "Casino Room", "Casino.com", "CasinoEuro",
  "CasinoJEFE", "CasinoMidas", "CasinoRoom", "Casumo", "Celtic", "Champions", "Cherry", "Churchill Downs", "Circus", "CloudBet", "Club Player",
  "Codere", "ComeOn", "Coral", "Cosmik", "CrazyLuck", "CrownBet", "Cryptobets", "CryptoReels", "Dafabet", "DafaSport", "Daily Fantasy Sports",
  "DailyPickEm", "DajeBet", "Danske Spil", "DasIstCasino", "DeepStack", "Draft", "DraftKings", "DragonBet", "Dreamvegas", "Drückglück",
  "EagleBet", "EagleBets", "EGR", "EnergyBet", "Entropay", "EuroBet", "EuroGrand", "Europa", "Eurosport", "EuropaPlay", "EverestPoker",
  "Everygame", "Evolution", "Expekt", "Extreme", "FairPlay", "FanDuel", "Fantasy", "FastPay", "Favbet", "FeatureBet", "Fezbet", "Fishin",
  "FlashBet", "Fonbet", "Football Index", "FortuneJack", "Fox Bet", "FreeBets", "FreshBet", "FUN88", "Funbet", "FunFair", "Fussy",
  "G3M", "Gala", "GalaxyBet", "GamesBet", "GamingClub", "Gate777", "GentingBet", "Genting Casino", "Genesis", "GG.bet", "Gib",
  "GoldenBet", "GoldenPalace", "GoldenPark", "GoldenTiger", "Goliath", "Grand Casino", "GrandFortune", "GrandIvy", "GrandMondial",
  "GreenPlay", "Grosvenor", "GTbets", "GunsN'Roses", "GWBet", "Handicappers", "Hard Rock", "Harrington", "HelloCasino", "HiBet",
  "HippodromeOnline", "HitStars", "Hockey", "HollywoodBet", "HorseBetting", "HotBet", "Hyper", "iGame", "IndiaBet", "Inplay",
  "InstaBet", "InterTops", "Interwetten", "IviBet", "Jackpot City", "JackpotCity", "Jacobs", "Jaxx", "JetBull", "Jetbull", "JetWin",
  "JoyCasino", "Judi", "Julianbet", "Jungle", "Jupiter", "JustBet", "Kaboo", "Karamba", "KasynoHEX", "King Billy", "KingsCasino",
  "Kroon", "La Fiesta", "LaLiga", "Lapalingo", "Las Atlantis", "LasVegas", "Lbet", "Leon", "LeoVegas", "Librabet", "LigaStavok",
  "Live", "LiveScore", "Logic", "LuckyLuke", "Luckia", "LuckyAce", "LuckyDays", "LuckyLouis", "Lumo", "M88", "Macau", "MagicRed",
  "MansionBet", "Marathon", "MarathonBet", "Master", "Maxbet", "MaxBet", "MegaPari", "Melbet", "MerkurXTip", "MiFinity", "MobiBet",
  "MoPlay", "MostBet", "Mr Green", "MrBet", "MrGreen", "MrJack", "MrMega", "MrSpin", "MyBookie", "N1 Casino", "Nacional",
  "Napoleons", "NBA", "Netbet", "NetEnt", "Nitrogen", "NoAccount", "Nordic", "NordicBet", "OddsBet", "OddsMatcher", "OddsMonkey",
  "OddsRing", "Ohmbet", "OlyBet", "OnBet", "OneXBet", "Optibet", "OVO", "PaddyPower", "Parimatch", "Party", "PayPal", "PearFiction",
  "Perfectmoney", "PinnacleSports", "Pinnacle", "Playamo", "PlayFrank", "PlayMillion", "PlayOJO", "PlayTech", "PlayUK", "PokerStars",
  "PrimeBet", "PrimeDice", "Pure", "Q88", "Quasar", "Quickspin", "Rabona", "Racing", "Raging Bull", "RajBet", "Red32",
  "RedKings", "Redbet", "ReloadBet", "Rizk", "Royal", "RoyalAce", "RoyalPanda", "RoyalVegas", "Ruby", "SBO", "SBOBET",
  "Screenbet", "SecureBetting", "Sisal", "Sky", "SkyBet", "SlotJoint", "SlotsMillion", "SlotV", "SmartBets", "Snabbare",
  "SoftSwiss", "Spin", "SpinPalace", "SpinUp", "SportingBet", "Sportingbet", "SportsInteraction", "Stake", "StarSports",
  "Stoiximan", "StormCasino", "Sugarhouse", "Sun Palace", "Supernova", "SuperSport", "Svenbet", "Syndicate", "Taurus",
  "The Pools", "TheScore", "TigerGaming", "Tipico", "TitanBet", "TopBet", "TouchBet", "TrueFlip", "Twinspires", "TwinSpires",
  "Unibet", "UnionBet", "VBet", "Vera&John", "VeraJohn", "VictorChandler", "VideoSlots", "Viking", "VikingSlots", "Vip",
  "VipSpel", "Virgin", "VirginBet", "Vulkan", "W88", "Wagering", "Webby", "WildTornado", "William Hill", "WilliamHill",
  "Winner", "WinPalace", "Wizbet", "Wynn", "XBet", "Xpokies", "YakoCasino", "Yako Casino", "ZEbet", "Zeturf", "ZigZagSport"
];

async function populateBookmakers() {
  console.log('Starting bookmaker population...');
  
  // Generate common countries for bookmakers (using country codes to match schema)
  const countries = [
    'GB', 'MT', 'GI', 'CW', 'IM', 'CY', 'DK', 'SE',
    'DE', 'IT', 'ES', 'FR', 'NL', 'BE', 'PT', 'AU',
    'CA', 'NZ', 'ZA', 'KE', 'NG', 'IN', 'PH', 'TH'
  ];

  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < bookmakersList.length; i++) {
    const bookmakerName = bookmakersList[i];
    
    try {
      // Generate a proper UUID for the ID
      const id = randomUUID();
      
      // Generate a slug for website/URL purposes
      const slug = bookmakerName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
      
      // Random country assignment
      const country = countries[Math.floor(Math.random() * countries.length)];
      
      // Generate realistic data matching the schema
      const bookmakerData = {
        id,
        name: bookmakerName,
        siteUrl: `https://www.${slug.replace(/-/g, '')}.com`,
        logoUrl: `/assets/bookmakers/${slug}.png`,
        country,
        apiStatus: Math.random() > 0.2 ? 'online' : 'offline', // 80% online
        lastUpdate: new Date(),
        betUrlTemplate: `https://www.${slug.replace(/-/g, '')}.com/bet/{eventId}`,
        isActive: Math.random() > 0.05, // 95% active
        createdAt: new Date()
      };

      await storage.createBookmaker(bookmakerData);
      successCount++;
      
      if (successCount % 50 === 0) {
        console.log(`Processed ${successCount} bookmakers...`);
      }
      
    } catch (error) {
      console.error(`Error adding bookmaker ${bookmakerName}:`, error);
      errorCount++;
    }
  }

  console.log(`\nBookmaker population completed!`);
  console.log(`✅ Successfully added: ${successCount} bookmakers`);
  console.log(`❌ Errors: ${errorCount} bookmakers`);
  console.log(`📊 Total processed: ${successCount + errorCount} bookmakers`);
}

// Run the population script if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  populateBookmakers().catch(console.error);
}

export { populateBookmakers };