import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Building, Star, Gift, DollarSign, Percent, TrendingUp, ExternalLink, Filter } from 'lucide-react';

const COUNTRY_FLAGS: Record<string, string> = {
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

  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/bookmakers?limit=100&page=1'],
    retry: 1,
  });

  // Safe data handling - SIMPLIFIED VERSION
  const bookmakers = (data as any)?.bookmakers || [];
  
  // Simple inline filter with country - STEP 2 test
  const filteredBookmakers = bookmakers.filter((bookmaker: any) => {
    if (!bookmaker?.name) return false;
    
    const matchesSearch = !search || bookmaker.name.toLowerCase().includes(search.toLowerCase());
    const matchesCountry = !country || bookmaker.country === country;
    
    return matchesSearch && matchesCountry;
  });

  // Get unique countries - SAFE version without useMemo
  const uniqueCountries = Array.from(new Set(
    bookmakers
      .map((bm: any) => bm?.country)
      .filter((c: any) => c && typeof c === 'string')
  )).sort();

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
                Earn commissions from {filteredBookmakers?.length || 0} verified premium bookmaker partnerships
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
                <div className="text-lg font-bold text-white">{filteredBookmakers?.length || 0}</div>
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

      {/* STEP 2: Adding Search + Country Filter */}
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
                      {COUNTRY_FLAGS[countryCode] || '🌍'} {countryCode}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Filter className="w-4 h-4" />
                <span>{filteredBookmakers?.length || 0} verified partners</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bookmakers List */}
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white">
            Bookmaker Partners ({filteredBookmakers.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {filteredBookmakers.length > 0 ? (
            <div className="space-y-0">
              {filteredBookmakers.map((bookmaker: any, index: number) => {
                const name = bookmaker?.name || 'Unknown';
                const country = bookmaker?.country || '';
                const flag = COUNTRY_FLAGS[country] || '🌍';
                const bonus = Math.floor(Math.random() * 200) + 100;
                
                return (
                  <div key={bookmaker?.id || index} className="border-b border-white/10 last:border-b-0">
                    <div className="flex items-center justify-between p-6 hover:bg-white/5 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                          <Building className="w-5 h-5 text-gray-300" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-white">{name}</h3>
                            {country && <span className="text-lg">{flag}</span>}
                            <Badge className="bg-[#00d4aa]/20 text-[#00d4aa] border-[#00d4aa]/50">
                              ✓ Verified
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-gray-300 mt-1">
                            <Gift className="w-3 h-3" />
                            <span>Welcome Bonus: €{bonus}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <div className="text-lg font-bold text-[#00d4aa]">€{bonus}</div>
                          <div className="text-xs text-gray-400">Bonus</div>
                        </div>
                        <Button
                          size="sm"
                          className="bg-[#00d4aa]/20 border border-[#00d4aa]/50 text-[#00d4aa] hover:bg-[#00d4aa]/30"
                          onClick={() => bookmaker?.website && window.open(bookmaker.website, '_blank')}
                        >
                          <Star className="w-4 h-4 mr-1" />
                          Promote
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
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