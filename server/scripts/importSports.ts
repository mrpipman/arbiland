import { db } from '../db';
import { sports, bookmakerSports } from '@shared/schema';

interface SportData {
  id: string;
  name: string;
  icon: string;
  category: string;
  popularity: number;
  isActive: boolean;
  marketTypes: string[];
  description: string;
}

// Comprehensive sports data with icons and categories
const SPORTS_DATA: SportData[] = [
  // Popular Ball Sports
  {
    id: 'football',
    name: 'Football (Soccer)',
    icon: '⚽',
    category: 'Ball Sports',
    popularity: 100,
    isActive: true,
    marketTypes: ['match_winner', 'over_under', 'both_teams_score', 'correct_score', 'handicap', 'first_goal', 'anytime_scorer'],
    description: 'The world\'s most popular sport with global leagues and tournaments'
  },
  {
    id: 'american_football',
    name: 'American Football',
    icon: '🏈',
    category: 'Ball Sports',
    popularity: 85,
    isActive: true,
    marketTypes: ['match_winner', 'spread', 'over_under', 'player_props', 'quarter_betting', 'touchdown_scorer'],
    description: 'Popular in North America, featuring NFL, college football, and more'
  },
  {
    id: 'basketball',
    name: 'Basketball',
    icon: '🏀',
    category: 'Ball Sports',
    popularity: 90,
    isActive: true,
    marketTypes: ['match_winner', 'spread', 'over_under', 'player_props', 'quarter_betting', 'first_basket'],
    description: 'Global sport with NBA, EuroLeague, and international competitions'
  },
  {
    id: 'tennis',
    name: 'Tennis',
    icon: '🎾',
    category: 'Racket Sports',
    popularity: 75,
    isActive: true,
    marketTypes: ['match_winner', 'set_winner', 'game_handicap', 'over_under_games', 'first_set_winner'],
    description: 'Individual sport with Grand Slams and ATP/WTA tours'
  },
  {
    id: 'baseball',
    name: 'Baseball',
    icon: '⚾',
    category: 'Ball Sports',
    popularity: 70,
    isActive: true,
    marketTypes: ['match_winner', 'run_line', 'over_under', 'inning_betting', 'player_props', 'first_inning'],
    description: 'Popular in North America and Japan with MLB and international leagues'
  },

  // Olympic Sports
  {
    id: 'athletics',
    name: 'Athletics (Track & Field)',
    icon: '🏃',
    category: 'Olympic Sports',
    popularity: 45,
    isActive: true,
    marketTypes: ['outright_winner', 'head_to_head', 'over_under_time', 'medal_markets'],
    description: 'Track and field events including running, jumping, and throwing'
  },
  {
    id: 'swimming',
    name: 'Swimming',
    icon: '🏊',
    category: 'Olympic Sports',
    popularity: 40,
    isActive: true,
    marketTypes: ['outright_winner', 'head_to_head', 'over_under_time', 'medal_markets'],
    description: 'Aquatic sport with various stroke disciplines and distances'
  },
  {
    id: 'gymnastics',
    name: 'Gymnastics',
    icon: '🤸',
    category: 'Olympic Sports',
    popularity: 35,
    isActive: true,
    marketTypes: ['outright_winner', 'apparatus_winner', 'medal_markets'],
    description: 'Artistic and rhythmic gymnastics with individual and team events'
  },

  // Combat Sports
  {
    id: 'boxing',
    name: 'Boxing',
    icon: '🥊',
    category: 'Combat Sports',
    popularity: 65,
    isActive: true,
    marketTypes: ['match_winner', 'method_of_victory', 'round_betting', 'over_under_rounds'],
    description: 'Professional boxing with various weight classes and organizations'
  },
  {
    id: 'mma',
    name: 'Mixed Martial Arts',
    icon: '🥋',
    category: 'Combat Sports',
    popularity: 80,
    isActive: true,
    marketTypes: ['match_winner', 'method_of_victory', 'round_betting', 'over_under_rounds'],
    description: 'UFC and other MMA promotions featuring multiple fighting disciplines'
  },

  // Winter Sports
  {
    id: 'ice_hockey',
    name: 'Ice Hockey',
    icon: '🏒',
    category: 'Winter Sports',
    popularity: 60,
    isActive: true,
    marketTypes: ['match_winner', 'puck_line', 'over_under', 'period_betting', 'player_props'],
    description: 'NHL and international ice hockey leagues and tournaments'
  },
  {
    id: 'skiing',
    name: 'Skiing',
    icon: '⛷️',
    category: 'Winter Sports',
    popularity: 30,
    isActive: true,
    marketTypes: ['outright_winner', 'head_to_head', 'medal_markets'],
    description: 'Alpine and Nordic skiing competitions and World Cup events'
  },

  // Motor Sports
  {
    id: 'formula1',
    name: 'Formula 1',
    icon: '🏎️',
    category: 'Motor Sports',
    popularity: 70,
    isActive: true,
    marketTypes: ['race_winner', 'podium_finish', 'fastest_lap', 'head_to_head', 'championship_winner'],
    description: 'Premier motorsport championship with global races'
  },
  {
    id: 'motogp',
    name: 'MotoGP',
    icon: '🏍️',
    category: 'Motor Sports',
    popularity: 45,
    isActive: true,
    marketTypes: ['race_winner', 'podium_finish', 'fastest_lap', 'head_to_head'],
    description: 'Premier motorcycle racing championship'
  },

  // Other Popular Sports
  {
    id: 'cricket',
    name: 'Cricket',
    icon: '🏏',
    category: 'Ball Sports',
    popularity: 85,
    isActive: true,
    marketTypes: ['match_winner', 'over_under', 'top_batsman', 'top_bowler', 'method_of_dismissal'],
    description: 'Popular in Commonwealth countries with Test, ODI, and T20 formats'
  },
  {
    id: 'rugby',
    name: 'Rugby',
    icon: '🏉',
    category: 'Ball Sports',
    popularity: 50,
    isActive: true,
    marketTypes: ['match_winner', 'handicap', 'over_under', 'first_try', 'anytime_try'],
    description: 'Rugby Union and League with international competitions'
  },
  {
    id: 'golf',
    name: 'Golf',
    icon: '⛳',
    category: 'Individual Sports',
    popularity: 55,
    isActive: true,
    marketTypes: ['tournament_winner', 'top_5_finish', 'head_to_head', 'round_leader', 'hole_in_one'],
    description: 'PGA Tour, European Tour, and major championships'
  },
  {
    id: 'darts',
    name: 'Darts',
    icon: '🎯',
    category: 'Precision Sports',
    popularity: 40,
    isActive: true,
    marketTypes: ['match_winner', 'set_winner', 'leg_winner', 'checkout_markets', '180s_markets'],
    description: 'Professional darts with PDC and BDO tournaments'
  },
  {
    id: 'snooker',
    name: 'Snooker',
    icon: '🎱',
    category: 'Cue Sports',
    popularity: 35,
    isActive: true,
    marketTypes: ['match_winner', 'frame_winner', 'highest_break', 'total_frames'],
    description: 'Professional snooker with World Championship and ranking events'
  },

  // Esports
  {
    id: 'lol',
    name: 'League of Legends',
    icon: '🎮',
    category: 'Esports',
    popularity: 75,
    isActive: true,
    marketTypes: ['match_winner', 'map_winner', 'first_blood', 'total_kills', 'dragon_markets'],
    description: 'Premier MOBA esport with global leagues and World Championship'
  },
  {
    id: 'csgo',
    name: 'Counter-Strike',
    icon: '🔫',
    category: 'Esports',
    popularity: 70,
    isActive: true,
    marketTypes: ['match_winner', 'map_winner', 'round_winner', 'total_rounds', 'pistol_round'],
    description: 'Tactical FPS esport with major tournaments and leagues'
  },
  {
    id: 'dota2',
    name: 'Dota 2',
    icon: '⚔️',
    category: 'Esports',
    popularity: 65,
    isActive: true,
    marketTypes: ['match_winner', 'map_winner', 'first_blood', 'total_kills', 'roshan_markets'],
    description: 'MOBA esport with The International championship'
  },

  // Emerging Sports
  {
    id: 'table_tennis',
    name: 'Table Tennis',
    icon: '🏓',
    category: 'Racket Sports',
    popularity: 30,
    isActive: true,
    marketTypes: ['match_winner', 'set_winner', 'game_handicap', 'over_under_games'],
    description: 'Fast-paced racket sport with international competitions'
  },
  {
    id: 'badminton',
    name: 'Badminton',
    icon: '🏸',
    category: 'Racket Sports',
    popularity: 25,
    isActive: true,
    marketTypes: ['match_winner', 'set_winner', 'game_handicap', 'over_under_games'],
    description: 'Racket sport popular in Asia with BWF tournaments'
  },
  {
    id: 'volleyball',
    name: 'Volleyball',
    icon: '🏐',
    category: 'Ball Sports',
    popularity: 40,
    isActive: true,
    marketTypes: ['match_winner', 'set_winner', 'total_sets', 'handicap'],
    description: 'Team sport with indoor and beach volleyball competitions'
  },
  {
    id: 'handball',
    name: 'Handball',
    icon: '🤾',
    category: 'Ball Sports',
    popularity: 25,
    isActive: true,
    marketTypes: ['match_winner', 'handicap', 'over_under', 'half_time_winner'],
    description: 'Team sport popular in Europe with international competitions'
  },

  // Virtual Sports
  {
    id: 'virtual_football',
    name: 'Virtual Football',
    icon: '🖥️',
    category: 'Virtual Sports',
    popularity: 20,
    isActive: true,
    marketTypes: ['match_winner', 'over_under', 'both_teams_score', 'correct_score'],
    description: 'Computer-simulated football matches available 24/7'
  },
  {
    id: 'virtual_horse_racing',
    name: 'Virtual Horse Racing',
    icon: '🐎',
    category: 'Virtual Sports',
    popularity: 15,
    isActive: true,
    marketTypes: ['race_winner', 'each_way', 'exacta', 'trifecta'],
    description: 'Computer-simulated horse racing with frequent races'
  }
];

export async function importSports(): Promise<void> {
  console.log('Starting sports import...');
  
  try {
    // Insert sports data
    for (const sport of SPORTS_DATA) {
      try {
        await db.insert(sports)
          .values({
            id: sport.id,
            name: sport.name,
            icon: sport.icon,
            category: sport.category,
            popularity: sport.popularity,
            isActive: sport.isActive,
            marketTypes: sport.marketTypes,
            description: sport.description,
          })
          .onConflictDoUpdate({
            target: sports.id,
            set: {
              name: sport.name,
              icon: sport.icon,
              category: sport.category,
              popularity: sport.popularity,
              isActive: sport.isActive,
              marketTypes: sport.marketTypes,
              description: sport.description,
              updatedAt: new Date(),
            },
          });

        console.log(`✅ Imported sport: ${sport.name}`);
      } catch (error) {
        console.error(`❌ Failed to import sport ${sport.name}:`, error);
      }
    }

    // Create relationships with bookmakers for popular sports
    console.log('Creating bookmaker-sport relationships...');
    
    const allSports = await db.select().from(sports);
    const bookmakerIds = [
      'bet365', 'williamhill', 'betfair', 'pinnacle', 'unibet',
      'ladbrokes', 'paddypower', 'coral', 'skybet', 'betway'
    ];

    for (const bookmaker of bookmakerIds) {
      for (const sport of allSports) {
        // Only create relationships for sports with popularity > 30
        if (sport.popularity > 30) {
          try {
            await db.insert(bookmakerSports)
              .values({
                bookmakerId: bookmaker,
                sportId: sport.id,
                isActive: sport.isActive,
                marketTypes: sport.marketTypes,
              })
              .onConflictDoNothing();
          } catch (error) {
            // Ignore conflicts - relationship might already exist
          }
        }
      }
    }

    console.log('✅ Sports import completed successfully');

    // Generate summary
    const sportsSummary = await db.select().from(sports);
    console.log(`\n📊 Import Summary:`);
    console.log(`Total sports in database: ${sportsSummary.length}`);
    
    const byCategory = sportsSummary.reduce((acc, sport) => {
      acc[sport.category] = (acc[sport.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    console.log('By category:', byCategory);
    
    const activeSports = sportsSummary.filter(s => s.isActive).length;
    console.log(`Active sports: ${activeSports}/${sportsSummary.length}`);

    // Top sports by popularity
    const topSports = sportsSummary
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 10)
      .map(s => `${s.name} (${s.popularity})`);
    
    console.log('Top 10 sports by popularity:', topSports);

  } catch (error) {
    console.error('❌ Sports import failed:', error);
    throw error;
  }
}

// CLI execution
if (require.main === module) {
  importSports()
    .then(() => {
      console.log('Sports import script completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Sports import script failed:', error);
      process.exit(1);
    });
}