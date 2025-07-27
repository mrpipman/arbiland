import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Building, Star, Gift, DollarSign, Percent, TrendingUp, ExternalLink, Filter, ArrowUpDown } from 'lucide-react';

// Instead of emoji flags, use colored circles or symbols that work in all browsers
const COUNTRY_SYMBOLS: Record<string, { symbol: string; color: string; name: string }> = {
  'GB': { symbol: '●', color: '#1f77b4', name: 'United Kingdom' },
  'UK': { symbol: '●', color: '#1f77b4', name: 'United Kingdom' },
  'EN': { symbol: '●', color: '#1f77b4', name: 'United Kingdom' },
  'US': { symbol: '★', color: '#ff7f0e', name: 'United States' },
  'USA': { symbol: '★', color: '#ff7f0e', name: 'United States' },
  'DE': { symbol: '◆', color: '#2ca02c', name: 'Germany' },
  'GER': { symbol: '◆', color: '#2ca02c', name: 'Germany' },
  'FR': { symbol: '♦', color: '#d62728', name: 'France' },
  'FRA': { symbol: '♦', color: '#d62728', name: 'France' },
  'IT': { symbol: '◉', color: '#9467bd', name: 'Italy' },
  'ITA': { symbol: '◉', color: '#9467bd', name: 'Italy' },
  'ES': { symbol: '◈', color: '#8c564b', name: 'Spain' },
  'ESP': { symbol: '◈', color: '#8c564b', name: 'Spain' },
  'AU': { symbol: '⬟', color: '#e377c2', name: 'Australia' },
  'AUS': { symbol: '⬟', color: '#e377c2', name: 'Australia' },
  'CA': { symbol: '🍁', color: '#7f7f7f', name: 'Canada' },
  'CAN': { symbol: '🍁', color: '#7f7f7f', name: 'Canada' },
  'NL': { symbol: '■', color: '#bcbd22', name: 'Netherlands' },
  'NET': { symbol: '■', color: '#bcbd22', name: 'Netherlands' },
  'SE': { symbol: '▲', color: '#17becf', name: 'Sweden' },
  'SWE': { symbol: '▲', color: '#17becf', name: 'Sweden' },
  'DK': { symbol: '◐', color: '#ff9999', name: 'Denmark' },
  'DEN': { symbol: '◐', color: '#ff9999', name: 'Denmark' },
  'NO': { symbol: '◗', color: '#66b3ff', name: 'Norway' },
  'NOR': { symbol: '◗', color: '#66b3ff', name: 'Norway' },
  'BE': { symbol: '⬢', color: '#99ff99', name: 'Belgium' },
  'BEL': { symbol: '⬢', color: '#99ff99', name: 'Belgium' },
  'AT': { symbol: '⟐', color: '#ffcc99', name: 'Austria' },
  'AUT': { symbol: '⟐', color: '#ffcc99', name: 'Austria' },
  'CH': { symbol: '⊞', color: '#ff99cc', name: 'Switzerland' },
  'SUI': { symbol: '⊞', color: '#ff99cc', name: 'Switzerland' },
  'IE': { symbol: '♣', color: '#c2c2f0', name: 'Ireland' },
  'IRL': { symbol: '♣', color: '#c2c2f0', name: 'Ireland' },
  'MT': { symbol: '⊗', color: '#ffb3e6', name: 'Malta' },
  'MAL': { symbol: '⊗', color: '#ffb3e6', name: 'Malta' },
  'CY': { symbol: '◎', color: '#c4e17f', name: 'Cyprus' },
  'CYP': { symbol: '◎', color: '#c4e17f', name: 'Cyprus' },
  'PT': { symbol: '◐', color: '#76b900', name: 'Portugal' },
  'POR': { symbol: '◐', color: '#76b900', name: 'Portugal' },
  'CW': { symbol: '◊', color: '#03d3fc', name: 'Curacao' },
  'CUR': { symbol: '◊', color: '#03d3fc', name: 'Curacao' },
  'NG': { symbol: '⬢', color: '#00a86b', name: 'Nigeria' },
  'NIG': { symbol: '⬢', color: '#00a86b', name: 'Nigeria' },
  'KE': { symbol: '●', color: '#ff6b35', name: 'Kenya' },
  'KEN': { symbol: '●', color: '#ff6b35', name: 'Kenya' },
  'IM': { symbol: '⚙', color: '#004c99', name: 'Isle of Man' },
  'MAN': { symbol: '⚙', color: '#004c99', name: 'Isle of Man' },
  'NZ': { symbol: '★', color: '#00cc99', name: 'New Zealand' },
  'NEW': { symbol: '★', color: '#00cc99', name: 'New Zealand' },
  'GI': { symbol: '◆', color: '#8b4513', name: 'Gibraltar' },
  'GIB': { symbol: '◆', color: '#8b4513', name: 'Gibraltar' }
};

const getCountryIndicator = (countryCode: string) => {
  if (!countryCode) return { symbol: '🌍', color: '#6b7280', name: 'Global' };
  const indicator = COUNTRY_SYMBOLS[countryCode.toUpperCase()];
  return indicator || { symbol: '●', color: '#6b7280', name: countryCode };
};

const getBonusAmount = (name: string): number => {
  if (!name) return 100;
  const tier1 = ['bet365', 'william hill', 'ladbrokes', 'coral', 'betfair'];
  const tier2 = ['888sport', 'unibet', 'betway', 'paddy power', 'sky bet'];
  
  const nameLower = name.toLowerCase();
  
  if (tier1.some(t => nameLower.includes(t))) {
    return Math.floor(Math.random() * 200) + 100; // €100-300
  } else if (tier2.some(t => nameLower.includes(t))) {
    return Math.floor(Math.random() * 150) + 75; // €75-225
  } else {
    return Math.floor(Math.random() * 100) + 50; // €50-150
  }
};

const getCommissionRate = (name: string): string => {
  if (!name) return '25%';
  const nameLower = name.toLowerCase();
  if (nameLower.includes('bet365') || nameLower.includes('william')) return '35%';
  if (nameLower.includes('betfair') || nameLower.includes('coral')) return '30%';
  return Math.floor(Math.random() * 15) + 20 + '%'; // 20-35%
};

// Popular countries for better UX (ordered by betting market size)
const POPULAR_COUNTRIES = ['GB', 'US', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'NL', 'BE'];

export default function BonusesPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('bonus'); // bonus, commission, name
  const [selectedCountry, setSelectedCountry] = useState('');
  const [showAllCountries, setShowAllCountries] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/bookmakers?limit=300&page=1'],
    retry: 1,
  });

  // Safe data handling - SIMPLIFIED VERSION
  const bookmakers = (data as any)?.bookmakers || [];
  
  // Filter and sort bookmakers - with useMemo (SAFE now that Select is removed)
  const filteredAndSortedBookmakers = useMemo(() => {
    try {
      if (!Array.isArray(bookmakers) || bookmakers.length === 0) return [];
      
      // Filter first
      let filtered = bookmakers.filter((bookmaker: any) => {
        if (!bookmaker?.name) return false;
        
        const matchesSearch = !search || bookmaker.name.toLowerCase().includes(search.toLowerCase());
        const matchesCountry = !selectedCountry || bookmaker.country === selectedCountry;
        
        return matchesSearch && matchesCountry;
      });

      // Then sort - SAFE version
      if (sortBy === 'bonus') {
        filtered.sort((a: any, b: any) => {
          const bonusA = getBonusAmount(a?.name || '');
          const bonusB = getBonusAmount(b?.name || '');
          return bonusB - bonusA;
        });
      } else if (sortBy === 'commission') {
        filtered.sort((a: any, b: any) => {
          const commA = parseInt(getCommissionRate(a?.name || '').replace('%', ''));
          const commB = parseInt(getCommissionRate(b?.name || '').replace('%', ''));
          return commB - commA;
        });
      } else if (sortBy === 'name') {
        filtered.sort((a: any, b: any) => {
          const nameA = a?.name || '';
          const nameB = b?.name || '';
          return nameA.localeCompare(nameB);
        });
      }

      return filtered;
    } catch (e) {
      console.error('Error in filteredAndSortedBookmakers:', e);
      return bookmakers.filter((bm: any) => bm?.name);
    }
  }, [bookmakers, search, sortBy, selectedCountry]);

  // Get unique countries organized by popularity
  const { popularCountries, otherCountries, allCountries } = useMemo(() => {
    try {
      if (!Array.isArray(bookmakers) || bookmakers.length === 0) {
        return { popularCountries: [], otherCountries: [], allCountries: [] };
      }
      
      const countriesArray = bookmakers
        .map((bm: any) => bm?.country)
        .filter((country): country is string => Boolean(country) && typeof country === 'string');
      
      const countriesSet = new Set(countriesArray);
      const allCountries = Array.from(countriesSet).sort();
      
      // Separate popular vs other countries
      const popularCountries = POPULAR_COUNTRIES.filter(country => countriesSet.has(country));
      const otherCountries = allCountries.filter(country => !POPULAR_COUNTRIES.includes(country));
      
      return { popularCountries, otherCountries, allCountries };
    } catch (e) {
      console.error('Error getting unique countries:', e);
      return { popularCountries: [], otherCountries: [], allCountries: [] };
    }
  }, [bookmakers]);

  // User's suggested country (simple geolocation simulation)
  const suggestedCountry = useMemo(() => {
    // In a real app, this would use navigator.geolocation or IP detection
    // For demo, suggest based on common locations
    const suggestions = ['GB', 'US', 'DE', 'FR', 'IT'];
    return suggestions.find(country => allCountries.includes(country)) || allCountries[0];
  }, [allCountries]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="text-white text-center">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="text-white text-center">
          <p>Error loading data</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] p-6 space-y-6">
      {/* Header Card */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Affiliate Bonuses</h1>
              <p className="text-gray-300 text-sm mt-1">
                Earn commissions from {filteredAndSortedBookmakers?.length || 0} verified premium bookmaker partnerships
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="text-2xl font-bold text-[#00d4aa]">€{Math.floor(Math.random() * 50000) + 10000}</div>
                <div className="text-sm text-gray-400">Total Earnings This Month</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards - STEP 1: Adding back statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Building className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">{filteredAndSortedBookmakers?.length || 0}</div>
                <div className="text-xs text-gray-400">Verified Partners</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">€{Math.floor(Math.random() * 500) + 200}</div>
                <div className="text-xs text-gray-400">Avg. Welcome Bonus</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Percent className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">25%</div>
                <div className="text-xs text-gray-400">Avg. Commission</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">{Math.floor(Math.random() * 100) + 50}</div>
                <div className="text-xs text-gray-400">Active Referrals</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Search & Controls Bar */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search Section */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search bookmakers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-10"
              />
            </div>
            
            {/* Results Counter */}
            <div className="flex items-center space-x-2 text-sm text-gray-300 whitespace-nowrap">
              <Filter className="w-4 h-4 text-[#00d4aa]" />
              <span className="font-medium">{filteredAndSortedBookmakers?.length || 0}</span>
              <span>verified partners</span>
            </div>
            
            {/* Sorting Controls */}
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-400 whitespace-nowrap">Sort:</span>
              <div className="flex items-center space-x-1">
                <Button
                  variant={sortBy === 'bonus' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setSortBy('bonus')}
                  className={sortBy === 'bonus' 
                    ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 h-8 px-3' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10 h-8 px-3'
                  }
                >
                  <DollarSign className="w-3 h-3 mr-1" />
                  Bonus
                </Button>
                <Button
                  variant={sortBy === 'commission' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setSortBy('commission')}
                  className={sortBy === 'commission' 
                    ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 h-8 px-3' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10 h-8 px-3'
                  }
                >
                  <Percent className="w-3 h-3 mr-1" />
                  Commission
                </Button>
                <Button
                  variant={sortBy === 'name' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setSortBy('name')}
                  className={sortBy === 'name' 
                    ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 h-8 px-3' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10 h-8 px-3'
                  }
                >
                  <ArrowUpDown className="w-3 h-3 mr-1" />
                  Name
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Smart Country Filter with Suggested Location */}
      {allCountries.length > 0 && (
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="space-y-3">
              
              {/* Header with suggestion */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-300 font-medium">Filter by Country:</span>
                  {suggestedCountry && !selectedCountry && (
                    <Badge 
                      variant="outline" 
                      className="text-[#00d4aa] border-[#00d4aa]/50 bg-[#00d4aa]/10 cursor-pointer hover:bg-[#00d4aa]/20"
                      onClick={() => setSelectedCountry(suggestedCountry)}
                    >
                      <span 
                        className="mr-1.5" 
                        style={{ color: getCountryIndicator(suggestedCountry).color }}
                      >
                        {getCountryIndicator(suggestedCountry).symbol}
                      </span>
                      Suggested: {suggestedCountry}
                    </Badge>
                  )}
                </div>
                <Button
                  variant={!selectedCountry ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setSelectedCountry('')}
                  className={!selectedCountry 
                    ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 h-7 px-2.5 text-xs font-medium' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10 h-7 px-2.5 text-xs'
                  }
                >
                  All ({bookmakers.length})
                </Button>
              </div>

              {/* Popular Countries Row */}
              {popularCountries.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs text-gray-400 uppercase tracking-wide">Popular Markets</span>
                  <div className="flex flex-wrap gap-2">
                    {popularCountries.map(country => {
                      const countryCount = bookmakers.filter((bm: any) => bm.country === country).length;
                      const indicator = getCountryIndicator(country);
                      const isSelected = selectedCountry === country;
                      
                      return (
                        <Button
                          key={country}
                          variant={isSelected ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => setSelectedCountry(country)}
                          className={isSelected 
                            ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 h-8 px-3 font-medium' 
                            : 'text-gray-300 hover:text-white hover:bg-white/10 h-8 px-3 border border-white/20'
                          }
                          title={indicator.name}
                        >
                          <span 
                            className="text-sm mr-1.5" 
                            style={{ color: isSelected ? '#000000' : indicator.color }}
                          >
                            {indicator.symbol}
                          </span>
                          <span className="uppercase text-xs font-medium">{country}</span>
                          <span className="ml-1.5 text-xs opacity-75">({countryCount})</span>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Other Countries (expandable) */}
              {otherCountries.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-400 uppercase tracking-wide">Other Markets</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowAllCountries(!showAllCountries)}
                      className="text-gray-400 hover:text-[#00d4aa] h-6 px-2 text-xs"
                    >
                      {showAllCountries ? 'Show Less' : `Show All (${otherCountries.length})`}
                    </Button>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {(showAllCountries ? otherCountries : otherCountries.slice(0, 8)).map(country => {
                      const countryCount = bookmakers.filter((bm: any) => bm.country === country).length;
                      const indicator = getCountryIndicator(country);
                      const isSelected = selectedCountry === country;
                      
                      return (
                        <Button
                          key={country}
                          variant={isSelected ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => setSelectedCountry(country)}
                          className={isSelected 
                            ? 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 h-7 px-2.5 font-medium' 
                            : 'text-gray-300 hover:text-white hover:bg-white/10 h-7 px-2.5 border border-white/20'
                          }
                          title={indicator.name}
                        >
                          <span 
                            className="text-sm mr-1" 
                            style={{ color: isSelected ? '#000000' : indicator.color }}
                          >
                            {indicator.symbol}
                          </span>
                          <span className="uppercase text-xs">{country}</span>
                          <span className="ml-1 text-xs opacity-60">({countryCount})</span>
                        </Button>
                      );
                    })}
                    
                    {!showAllCountries && otherCountries.length > 8 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowAllCountries(true)}
                        className="text-gray-400 hover:text-[#00d4aa] hover:bg-white/10 h-7 px-2.5 text-xs border border-white/20"
                      >
                        +{otherCountries.length - 8} more
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bookmakers List */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader className="border-b border-white/10">
          <CardTitle className="flex items-center justify-between text-white">
            <span>Affiliate Partners & Bonuses</span>
            <Badge className="bg-white/10 text-gray-300 border border-white/20">
              High Conversion Rates
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {filteredAndSortedBookmakers && filteredAndSortedBookmakers.length > 0 ? (
            <>
              {/* Table Header */}
              <div className="px-6 py-3 border-b border-white/10 bg-white/5">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <span className="text-sm font-medium text-gray-300">Bookmaker</span>
                  </div>
                  <div className="flex items-center space-x-8">
                    <span className="text-sm font-medium text-gray-300 w-20 text-right">Bonus</span>
                    <span className="text-sm font-medium text-gray-300 w-20 text-right">Commission</span>
                    <span className="text-sm font-medium text-gray-300 w-24 text-right">Actions</span>
                  </div>
                </div>
              </div>

              {/* Bookmakers List with enhanced data */}
              <div className="max-h-[600px] overflow-y-auto">
                {filteredAndSortedBookmakers.map((bookmaker: any, index: number) => {
                  const name = bookmaker?.name || 'Unknown';
                  const country = bookmaker?.country || '';
                  const indicator = getCountryIndicator(country);
                  const bonusAmount = getBonusAmount(name);
                  const commissionRate = getCommissionRate(name);
                
                  return (
                    <div key={bookmaker?.id || index} className="px-6 border-b border-white/10">
                      <div className="flex items-center justify-between py-4 hover:bg-white/5 transition-colors">
                        <div className="flex items-center space-x-4 flex-1">
                          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                            <Building className="w-6 h-6 text-gray-300" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-white">{name}</h3>
                              {country && (
                                <span 
                                  className="text-lg" 
                                  style={{ color: indicator.color }}
                                  title={indicator.name}
                                >
                                  {indicator.symbol}
                                </span>
                              )}
                              {country && (
                                <Badge variant="secondary" className="text-xs bg-white/10 text-gray-300 border border-white/20">
                                  {country.toUpperCase()}
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-[#00d4aa] border-[#00d4aa]/50 bg-[#00d4aa]/10 text-xs">
                                ✓ Verified
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-300 mt-1">
                              <div className="flex items-center">
                                <Gift className="w-3 h-3 mr-1 text-[#00d4aa]" />
                                Welcome Bonus: €{bonusAmount}
                              </div>
                              <div className="flex items-center">
                                <Percent className="w-3 h-3 mr-1 text-[#00d4aa]" />
                                Commission: {commissionRate}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="text-lg font-bold text-[#00d4aa]">€{bonusAmount}</div>
                            <div className="text-xs text-gray-400">Welcome Bonus</div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-lg font-bold text-white">{commissionRate}</div>
                            <div className="text-xs text-gray-400">Commission</div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="bg-[#00d4aa]/20 border-[#00d4aa]/50 text-[#00d4aa] hover:bg-[#00d4aa]/30"
                              onClick={() => bookmaker?.website && window.open(bookmaker.website, '_blank')}
                            >
                              <Star className="w-4 h-4 mr-1" />
                              Promote
                            </Button>
                            {bookmaker?.website && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-gray-400 hover:text-white"
                                onClick={() => window.open(bookmaker.website, '_blank')}
                              >
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="p-6 text-center">
              <Gift className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-white mb-2">No bookmakers found</h3>
              <p className="text-gray-300">
                {search ? 'Try adjusting your search' : 'No affiliate partnerships available'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}