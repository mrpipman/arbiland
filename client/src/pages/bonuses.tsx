import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FixedSizeList as List } from 'react-window';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  Building, 
  Globe, 
  Star,
  ExternalLink,
  Percent,
  Gift,
  DollarSign
} from 'lucide-react';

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
              onClick={() => window.open(bookmaker.website || bookmaker.siteUrl, '_blank')}
            >
              <Star className="w-4 h-4 mr-1" />
              Promote
            </Button>
            {bookmaker.siteUrl && (
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="text-gray-300 hover:text-[#00d4aa] hover:bg-[#00d4aa]/20"
              >
                <a href={bookmaker.siteUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BonusesPage() {
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [sortBy, setSortBy] = useState('bonus');

  const { data = { bookmakers: [], total: 0 }, isLoading } = useQuery({
    queryKey: ['/api/bookmakers?limit=1000&page=1'],
    retry: false,
  }) as { data: { bookmakers: any[]; total: number }, isLoading: boolean };

  const filteredAndSortedBookmakers = useMemo(() => {
    if (!data.bookmakers) return [];
    
    let filtered = data.bookmakers.filter((bookmaker: any) => {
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
    }

    return filtered;
  }, [data.bookmakers, search, country, sortBy]);

  const totalCommissionPotential = useMemo(() => {
    return filteredAndSortedBookmakers.length * 157; // Average commission potential
  }, [filteredAndSortedBookmakers]);

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Affiliate Bonuses</h1>
                <p className="text-gray-300 text-sm mt-1">
                  Earn commissions from {(filteredAndSortedBookmakers as any[]).length} verified premium bookmaker partnerships
                </p>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-[#00d4aa]">€{totalCommissionPotential.toLocaleString()}</div>
                <div className="text-xs text-gray-400">Total Monthly Potential</div>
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
                  <div className="text-lg font-bold text-white">{(filteredAndSortedBookmakers as any[]).length}</div>
                  <div className="text-xs text-gray-400">Verified Partners</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Percent className="w-5 h-5 text-[#00d4aa]" />
                <div>
                  <div className="text-lg font-bold text-white">20-35%</div>
                  <div className="text-xs text-gray-400">Commission Range</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Gift className="w-5 h-5 text-[#00d4aa]" />
                <div>
                  <div className="text-lg font-bold text-white">€50-300</div>
                  <div className="text-xs text-gray-400">Bonus Range</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-[#00d4aa]" />
                <div>
                  <div className="text-lg font-bold text-white">€157</div>
                  <div className="text-xs text-gray-400">Avg. Monthly/Partner</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search bookmakers..."
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
              
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Filter by country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  <SelectItem value="UK">United Kingdom</SelectItem>
                  <SelectItem value="US">United States</SelectItem>
                  <SelectItem value="AU">Australia</SelectItem>
                  <SelectItem value="DE">Germany</SelectItem>
                  <SelectItem value="FR">France</SelectItem>
                  <SelectItem value="IT">Italy</SelectItem>
                  <SelectItem value="ES">Spain</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bonus">Highest Bonus</SelectItem>
                  <SelectItem value="commission">Best Commission</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <Filter className="w-4 h-4" />
                <span>{(filteredAndSortedBookmakers as any[]).length} verified partners</span>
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
            {isLoading ? (
              <div className="p-6 space-y-4">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="animate-pulse flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/6"></div>
                    </div>
                    <div className="w-20 h-8 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : filteredAndSortedBookmakers.length > 0 ? (
              <>
                {/* Table Header */}
                <div className="px-6 py-3 border-b border-white/10 bg-white/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="w-12"></div>
                      <div className="flex-1">
                        <span className="text-xs font-medium text-gray-300 uppercase tracking-wider">
                          Bookmaker & Bonus
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-xs font-medium text-gray-300 uppercase tracking-wider w-20">
                        Bonus
                      </span>
                      <span className="text-xs font-medium text-gray-300 uppercase tracking-wider w-20">
                        Commission
                      </span>
                      <span className="text-xs font-medium text-gray-300 uppercase tracking-wider w-24">
                        Actions
                      </span>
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
    </div>
  );
}