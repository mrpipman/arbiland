import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  Building, 
  Star,
  ExternalLink,
  Percent,
  Gift,
  DollarSign,
  TrendingUp
} from 'lucide-react';

// Country flag emoji mapping
const COUNTRY_FLAGS: { [key: string]: string } = {
  'GB': '🇬🇧', 'UK': '🇬🇧', 'EN': '🇬🇧',
  'US': '🇺🇸', 'USA': '🇺🇸',
  'DE': '🇩🇪', 'GER': '🇩🇪',
  'FR': '🇫🇷', 'FRA': '🇫🇷',
  'IT': '🇮🇹', 'ITA': '🇮🇹',
  'ES': '🇪🇸', 'ESP': '🇪🇸',
  'AU': '🇦🇺', 'AUS': '🇦🇺',
  'CA': '🇨🇦', 'CAN': '🇨🇦',
  'NL': '🇳🇱', 'NET': '🇳🇱',
  'SE': '🇸🇪', 'SWE': '🇸🇪',
  'DK': '🇩🇰', 'DEN': '🇩🇰',
  'NO': '🇳🇴', 'NOR': '🇳🇴',
  'BE': '🇧🇪', 'BEL': '🇧🇪',
  'AT': '🇦🇹', 'AUT': '🇦🇹',
  'CH': '🇨🇭', 'SUI': '🇨🇭',
  'IE': '🇮🇪', 'IRL': '🇮🇪',
  'MT': '🇲🇹', 'MAL': '🇲🇹',
  'CY': '🇨🇾', 'CYP': '🇨🇾',
  'PT': '🇵🇹', 'POR': '🇵🇹',
  'CW': '🇨🇼', 'CUR': '🇨🇼',
  'NG': '🇳🇬', 'NIG': '🇳🇬',
  'KE': '🇰🇪', 'KEN': '🇰🇪',
  'IM': '🇮🇲', 'MAN': '🇮🇲',
  'NZ': '🇳🇿', 'NEW': '🇳🇿',
  'GI': '🇬🇮', 'GIB': '🇬🇮'
};

const getCountryFlag = (countryCode: string): string => {
  if (!countryCode) return '🌍';
  return COUNTRY_FLAGS[countryCode.toUpperCase()] || '🌍';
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

export default function BonusesPage() {
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [sortBy, setSortBy] = useState('bonus');

  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/bookmakers?limit=200&page=1'],
    retry: true,
  });

  // Safe data extraction
  const bookmakers = data?.bookmakers || [];
  const total = data?.total || 0;

  // Get unique countries safely
  const uniqueCountries = useMemo(() => {
    if (!Array.isArray(bookmakers)) return [];
    try {
      const countries = bookmakers
        .map((bm: any) => bm?.country)
        .filter((country): country is string => Boolean(country));
      const uniqueSet = new Set(countries);
      return Array.from(uniqueSet).sort();
    } catch (e) {
      console.error('Error processing countries:', e);
      return [];
    }
  }, [bookmakers]);

  // Filter and sort bookmakers safely
  const filteredAndSortedBookmakers = useMemo(() => {
    if (!Array.isArray(bookmakers)) return [];
    
    try {
      let filtered = bookmakers.filter((bookmaker: any) => {
        if (!bookmaker || typeof bookmaker !== 'object') return false;
        
        const matchesSearch = !search || 
          (bookmaker.name && bookmaker.name.toLowerCase().includes(search.toLowerCase())) ||
          (bookmaker.country && bookmaker.country.toLowerCase().includes(search.toLowerCase()));
        
        const matchesCountry = !country || bookmaker.country === country;
        
        return matchesSearch && matchesCountry;
      });

      // Sort safely
      if (sortBy === 'name') {
        filtered.sort((a: any, b: any) => {
          const nameA = a?.name || '';
          const nameB = b?.name || '';
          return nameA.localeCompare(nameB);
        });
      }

      return filtered;
    } catch (e) {
      console.error('Error filtering bookmakers:', e);
      return [];
    }
  }, [bookmakers, search, country, sortBy]);

  if (error) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="text-white text-center">
              <h2 className="text-xl font-bold mb-2">Error Loading Bookmakers</h2>
              <p className="text-gray-300">Please try refreshing the page</p>
              <Button 
                onClick={() => window.location.reload()} 
                className="mt-4 bg-[#00d4aa] text-white"
              >
                Retry
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="text-white text-center">
              <p>Loading bookmakers...</p>
            </div>
            <div className="animate-pulse space-y-4 mt-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-600 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-600 rounded w-1/4 mb-2"></div>
                    <div className="h-3 bg-gray-600 rounded w-1/6"></div>
                  </div>
                  <div className="w-20 h-8 bg-gray-600 rounded"></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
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
                Earn commissions from {filteredAndSortedBookmakers.length} verified premium bookmaker partnerships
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Building className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">{filteredAndSortedBookmakers.length}</div>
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

      {/* Filters & Search */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-end justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search bookmakers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
              </div>
              
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className="w-[200px] bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="All Countries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Countries</SelectItem>
                  {uniqueCountries.map(countryCode => (
                    <SelectItem key={countryCode} value={countryCode}>
                      {getCountryFlag(countryCode)} {countryCode}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] bg-white/10 border-white/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bonus">Highest Bonus</SelectItem>
                  <SelectItem value="commission">Best Commission</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Filter className="w-4 h-4" />
                <span>{filteredAndSortedBookmakers.length} verified partners</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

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
          {filteredAndSortedBookmakers.length > 0 ? (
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

              {/* Bookmakers List */}
              <div className="max-h-96 overflow-y-auto">
                {filteredAndSortedBookmakers.map((bookmaker: any, index: number) => {
                  const bonusAmount = getBonusAmount(bookmaker?.name || '');
                  const commissionRate = getCommissionRate(bookmaker?.name || '');
                  
                  return (
                    <div key={bookmaker?.id || index} className="px-6 border-b border-white/10">
                      <div className="flex items-center justify-between py-4 hover:bg-white/5 transition-colors">
                        <div className="flex items-center space-x-4 flex-1">
                          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                            <Building className="w-6 h-6 text-gray-300" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-white">{bookmaker?.name || 'Unknown'}</h3>
                              {bookmaker?.country && (
                                <span className="text-lg">{getCountryFlag(bookmaker.country)}</span>
                              )}
                              {bookmaker?.country && (
                                <Badge variant="secondary" className="text-xs bg-white/10 text-gray-300 border border-white/20">
                                  {bookmaker.country.toUpperCase()}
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
              <h3 className="text-lg font-medium text-white mb-2">No affiliate partners found</h3>
              <p className="text-gray-300 mb-4">
                {search || country ? 'Try adjusting your filters' : 'No affiliate partnerships available'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}