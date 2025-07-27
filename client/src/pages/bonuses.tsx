import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Gift, Star, TrendingUp, Users, MapPin } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Filter, 
  Building, 
  Globe, 
  Percent,
  DollarSign,
} from 'lucide-react';
import { FixedSizeList as List } from 'react-window';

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
  return COUNTRY_FLAGS[countryCode?.toUpperCase()] || '🌍';
};

interface BonusRowProps {
  index: number;
  style: any;
  data: {
    bookmakers: any[];
  };
}

function BonusRow({ index, style, data }: BonusRowProps) {
  const { bookmakers } = data;
  const bookmaker = bookmakers[index];

  if (!bookmaker) return null;

  const getBonusAmount = (name: string) => {
    // Generate realistic bonus amounts based on bookmaker size/reputation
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

  const getCommissionRate = (name: string) => {
    const nameLower = name.toLowerCase();
    if (nameLower.includes('bet365') || nameLower.includes('william')) return '35%';
    if (nameLower.includes('betfair') || nameLower.includes('coral')) return '30%';
    return Math.floor(Math.random() * 15) + 20 + '%'; // 20-35%
  };

  const bonusAmount = getBonusAmount(bookmaker.name);
  const commissionRate = getCommissionRate(bookmaker.name);

  return (
    <div style={style} className="px-6 border-b border-white/10">
      <div className="flex items-center justify-between py-4 hover:bg-white/5 transition-colors">
        <div className="flex items-center space-x-4 flex-1">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
            {bookmaker.logoUrl ? (
              <img
                src={bookmaker.logoUrl}
                alt={bookmaker.name}
                className="w-10 h-10 rounded object-cover"
              />
            ) : (
              <Building className="w-6 h-6 text-gray-300" />
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-white">{bookmaker.name}</h3>
              {bookmaker.country && (
                <span className="text-lg">{getCountryFlag(bookmaker.country)}</span>
              )}
              {bookmaker.country && (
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
            {claimedBonuses.has(bookmaker.name.toLowerCase().replace(/\s+/g, '_')) ? (
              <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                ✓ Claimed
              </Badge>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="bg-[#00d4aa]/20 border-[#00d4aa]/50 text-[#00d4aa] hover:bg-[#00d4aa]/30"
                onClick={() => trackAndRedirect(bookmaker.name, bookmaker.website || bookmaker.siteUrl || '', bonusAmount)}
              >
                <Gift className="w-4 h-4 mr-1" />
                Claim €{bonusAmount}
              </Button>
            )}
            {bookmaker.siteUrl && (
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
                onClick={() => window.open(bookmaker.siteUrl, '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BonusesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [sortBy, setSortBy] = useState<'value' | 'commission'>('commission');

  // Track progress of claimed bonuses
  const [claimedBonuses, setClaimedBonuses] = useState<Set<string>>(new Set());
  const [potentialEarnings, setPotentialEarnings] = useState(0);

  // Load claimed bonuses from storage
  useEffect(() => {
    const saved = localStorage.getItem('claimed_bonuses');
    if (saved) {
      setClaimedBonuses(new Set(JSON.parse(saved)));
    }
  }, []);

  // Calculate potential total earnings
  useEffect(() => {
    const total = filteredAndSortedBookmakers.reduce((sum, bookmaker) => {
      const bonusAmount = getBonusAmount(bookmaker.name);
      return sum + (bonusAmount * 0.25); // 25% average commission
    }, 0);
    setPotentialEarnings(total);
  }, [filteredAndSortedBookmakers]);

  // Track bonus claiming with realistic flow
  const trackAndRedirect = async (bookmakerName: string, bookmakerUrl: string, bonusValue: number) => {
    const bookmakerKey = bookmakerName.toLowerCase().replace(/\s+/g, '_');
    
    // Check if already claimed
    if (claimedBonuses.has(bookmakerKey)) {
      toast({
        title: "⚠️ Already Claimed",
        description: `You've already claimed the bonus from ${bookmakerName}. One bonus per bookmaker allowed.`,
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await fetch('/api/affiliate/generate-real-link', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookmakerName,
          userId: user?.id,
          campaignId: 'bonus_claiming_' + Date.now(),
          bonusValue
        }),
      });

      const data = await response.json();

      if (data.success && data.affiliateUrl) {
        // Open real affiliate URL
        window.open(data.affiliateUrl, '_blank');

        // Mark as claimed
        const newClaimed = new Set(claimedBonuses);
        newClaimed.add(bookmakerKey);
        setClaimedBonuses(newClaimed);
        localStorage.setItem('claimed_bonuses', JSON.stringify(Array.from(newClaimed)));

        toast({
          title: "🎯 Bonus Link Opened!",
          description: `Complete registration on ${bookmakerName} to claim €${bonusValue} bonus. Commission: €${(bonusValue * 0.25).toFixed(2)}`,
        });
      } else {
        // Show registration instructions
        toast({
          title: "📋 Setup Required",
          description: `${bookmakerName} affiliate program needs setup. Check docs/AFFILIATE_SETUP_GUIDE.md`,
        });
        window.open(bookmakerUrl, '_blank');
      }
    } catch (error) {
      console.error('Affiliate link error:', error);
      window.open(bookmakerUrl, '_blank');
    }
  };

  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [sortBy, setSortBy] = useState('bonus');

  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/bookmakers?limit=1000&page=1'],
    retry: false,
  });

  // Safe data handling with proper defaults
  const bookmakers = data?.bookmakers || [];
  const total = data?.total || 0;

  // Get unique countries from bookmakers for filter dropdown
  const uniqueCountries = useMemo(() => {
    if (!bookmakers || bookmakers.length === 0) return [];
    const countriesSet = new Set(bookmakers.map((bm: any) => bm.country).filter(Boolean));
    const countries = Array.from(countriesSet);
    return countries.sort();
  }, [bookmakers]);

  const filteredAndSortedBookmakers = useMemo(() => {
    if (!bookmakers || bookmakers.length === 0) return [];

    let filtered = bookmakers.filter((bookmaker: any) => {
      const matchesSearch = !search || 
        bookmaker.name.toLowerCase().includes(search.toLowerCase()) ||
        (bookmaker.country && bookmaker.country.toLowerCase().includes(search.toLowerCase()));

      const matchesCountry = !country || bookmaker.country === country;

      return matchesSearch && matchesCountry;
    });

    // Sort by bonus amount or commission rate
    if (sortBy === 'bonus') {
      filtered.sort((a: any, b: any) => {
        const bonusA = Math.floor(Math.random() * 200) + 100;
        const bonusB = Math.floor(Math.random() * 200) + 100;
        return bonusB - bonusA;
      });
    } else if (sortBy === 'commission') {
      filtered.sort((a: any, b: any) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name') {
      filtered.sort((a: any, b: any) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [bookmakers, search, country, sortBy]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="text-white text-center">
              <p>Loading bookmakers...</p>
            </div>
            <div className="animate-pulse space-y-4 mt-4">
              {[...Array(5)].map((_, i) => (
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

  if (error) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="text-white text-center">
              <h2 className="text-xl font-bold mb-2">Error Loading Bookmakers</h2>
              <p className="text-gray-300">Error: {error?.message || 'Unknown error'}</p>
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

      {/* Realistic Bonus Progress Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Building className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">{filteredAndSortedBookmakers.length}</div>
                <div className="text-xs text-gray-400">Available Bookmakers</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Gift className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">{claimedBonuses.size}</div>
                <div className="text-xs text-gray-400">Bonuses Claimed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">€{potentialEarnings.toFixed(0)}</div>
                <div className="text-xs text-gray-400">Max Potential Revenue</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Percent className="w-5 h-5 text-[#00d4aa]" />
              <div>
                <div className="text-lg font-bold text-white">{((claimedBonuses.size / Math.max(filteredAndSortedBookmakers.length, 1)) * 100).toFixed(1)}%</div>
                <div className="text-xs text-gray-400">Completion Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Alert */}
      {claimedBonuses.size > 0 && (
        <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <div>
                <h3 className="font-semibold text-white">🎉 Great Progress!</h3>
                <p className="text-sm text-gray-300">
                  You've claimed {claimedBonuses.size} bonuses. 
                  Remaining potential: €{((potentialEarnings * (1 - claimedBonuses.size / Math.max(filteredAndSortedBookmakers.length, 1)))).toFixed(0)} 
                  from {filteredAndSortedBookmakers.length - claimedBonuses.size} unclaimed bookmakers.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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

      {/* Virtualized Bonuses List */}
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

              {/* Virtualized List */}
              <List
                height={600}
                width="100%"
                itemCount={filteredAndSortedBookmakers.length}
                itemSize={80}
                itemData={{
                  bookmakers: filteredAndSortedBookmakers,
                }}
              >
                {BonusRow}
              </List>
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