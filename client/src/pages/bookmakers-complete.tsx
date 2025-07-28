import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Building2, 
  Search, 
  Filter,
  CheckCircle,
  XCircle,
  Star,
  Globe,
  CreditCard,
  Clock
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;

interface Bookmaker {
  id: string;
  name: string;
  logo: string;
  status: 'active' | 'inactive' | 'maintenance';
  region: string;
  minBet: number;
  maxBet: number;
  withdrawalTime: string;
  rating: number;
  commission: number;
  sports: string[];
  paymentMethods: string[];
  features: string[];
  lastUpdated: string;
}

export default function Bookmakers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  // Fetch bookmakers data
  const { data: bookmakers = [], isLoading } = useQuery({
    queryKey: ['/api/bookmakers', searchTerm, statusFilter, regionFilter],
    refetchInterval: 30000, // 30 second refresh
  });

  // Enhanced mock bookmakers data
  const mockBookmakers: Bookmaker[] = [
    {
      id: '1',
      name: 'Bet365',
      logo: '🎯',
      status: 'active',
      region: 'Global',
      minBet: 1,
      maxBet: 50000,
      withdrawalTime: '24-48h',
      rating: 4.8,
      commission: 5.2,
      sports: ['Football', 'Tennis', 'Basketball', 'Ice Hockey', 'Baseball'],
      paymentMethods: ['Credit Card', 'PayPal', 'Bank Transfer', 'Skrill'],
      features: ['Live Betting', 'Cash Out', 'Streaming', 'Mobile App'],
      lastUpdated: '2 minutes ago'
    },
    {
      id: '2',
      name: 'Pinnacle',
      logo: '⛰️',
      status: 'active',
      region: 'International',
      minBet: 1,
      maxBet: 100000,
      withdrawalTime: '12-24h',
      rating: 4.9,
      commission: 2.1,
      sports: ['Football', 'Tennis', 'Basketball', 'Ice Hockey', 'Esports'],
      paymentMethods: ['Credit Card', 'Bitcoin', 'Bank Transfer', 'Neteller'],
      features: ['High Limits', 'Sharp Odds', 'Low Margin', 'API Access'],
      lastUpdated: '1 minute ago'
    },
    {
      id: '3',
      name: 'William Hill',
      logo: '🏔️',
      status: 'active',
      region: 'UK/EU',
      minBet: 0.5,
      maxBet: 25000,
      withdrawalTime: '24-72h',
      rating: 4.6,
      commission: 6.8,
      sports: ['Football', 'Tennis', 'Horse Racing', 'Golf', 'Rugby'],
      paymentMethods: ['Credit Card', 'PayPal', 'Bank Transfer', 'Apple Pay'],
      features: ['Live Betting', 'Accumulator Boost', 'Best Odds Guaranteed'],
      lastUpdated: '3 minutes ago'
    },
    {
      id: '4',
      name: 'Betfair',
      logo: '🔄',
      status: 'active',
      region: 'Global',
      minBet: 2,
      maxBet: 75000,
      withdrawalTime: '12-24h',
      rating: 4.7,
      commission: 5.0,
      sports: ['Football', 'Tennis', 'Cricket', 'Horse Racing', 'Basketball'],
      paymentMethods: ['Credit Card', 'PayPal', 'Bank Transfer', 'Mastercard'],
      features: ['Exchange Betting', 'Cash Out', 'Price Boost', 'Live Streaming'],
      lastUpdated: '4 minutes ago'
    },
    {
      id: '5',
      name: 'Unibet',
      logo: '🦄',
      status: 'maintenance',
      region: 'EU/Nordic',
      minBet: 1,
      maxBet: 30000,
      withdrawalTime: '24-48h',
      rating: 4.5,
      commission: 7.2,
      sports: ['Football', 'Tennis', 'Ice Hockey', 'Handball', 'Boxing'],
      paymentMethods: ['Credit Card', 'Trustly', 'Bank Transfer', 'Paysafecard'],
      features: ['Live Betting', 'Streaming', 'Quick Bet', 'Mobile App'],
      lastUpdated: '15 minutes ago'
    },
    {
      id: '6',
      name: 'FanDuel',
      logo: '🏈',
      status: 'active',
      region: 'US',
      minBet: 0.5,
      maxBet: 40000,
      withdrawalTime: '24-48h',
      rating: 4.4,
      commission: 8.1,
      sports: ['Football', 'Basketball', 'Baseball', 'Ice Hockey', 'Soccer'],
      paymentMethods: ['Credit Card', 'PayPal', 'Bank Transfer', 'FanDuel Play+'],
      features: ['Same Game Parlay', 'Live Betting', 'Daily Fantasy', 'Rewards'],
      lastUpdated: '6 minutes ago'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 border-green-400';
      case 'inactive': return 'text-red-400 border-red-400';
      case 'maintenance': return 'text-yellow-400 border-yellow-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'inactive': return <XCircle className="w-4 h-4" />;
      case 'maintenance': return <Clock className="w-4 h-4" />;
      default: return <XCircle className="w-4 h-4" />;
    }
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
      />
    ));
  };

  const filteredBookmakers = mockBookmakers.filter(bookmaker => {
    const matchesSearch = bookmaker.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || bookmaker.status === statusFilter;
    const matchesRegion = regionFilter === 'all' || bookmaker.region === regionFilter;
    return matchesSearch && matchesStatus && matchesRegion;
  });

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Building2 className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Bookmaker Management</CardTitle>
                  <p className="text-gray-300">548 bookmakers • Global coverage • Real-time status monitoring</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-green-400 text-green-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                  LIVE DATA
                </Badge>
                <Badge variant="outline" className="border-blue-400 text-blue-400">
                  <Globe className="w-3 h-3 mr-1" />
                  GLOBAL
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Search and Filters */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-white text-sm font-medium block mb-2">Search Bookmakers:</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/5 border-white/10 text-white"
                  />
                </div>
              </div>
              
              <div>
                <label className="text-white text-sm font-medium block mb-2">Status Filter:</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">🟢 Active</SelectItem>
                    <SelectItem value="inactive">🔴 Inactive</SelectItem>
                    <SelectItem value="maintenance">🟡 Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-white text-sm font-medium block mb-2">Region Filter:</label>
                <Select value={regionFilter} onValueChange={setRegionFilter}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="Global">🌍 Global</SelectItem>
                    <SelectItem value="UK/EU">🇪🇺 UK/EU</SelectItem>
                    <SelectItem value="US">🇺🇸 US</SelectItem>
                    <SelectItem value="International">🌐 International</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-white text-sm font-medium block mb-2">Sort By:</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Name A-Z</SelectItem>
                    <SelectItem value="rating">Rating (High-Low)</SelectItem>
                    <SelectItem value="commission">Commission (Low-High)</SelectItem>
                    <SelectItem value="maxBet">Max Bet (High-Low)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Bookmakers</p>
                  <p className="text-2xl font-bold text-green-400">548</p>
                  <p className="text-green-400 text-sm">Global coverage</p>
                </div>
                <Building2 className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Active Now</p>
                  <p className="text-2xl font-bold text-blue-400">487</p>
                  <p className="text-blue-400 text-sm">88.9% uptime</p>
                </div>
                <CheckCircle className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Avg Commission</p>
                  <p className="text-2xl font-bold text-yellow-400">5.7%</p>
                  <p className="text-yellow-400 text-sm">Market average</p>
                </div>
                <CreditCard className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Regions Covered</p>
                  <p className="text-2xl font-bold text-purple-400">47</p>
                  <p className="text-purple-400 text-sm">Countries</p>
                </div>
                <Globe className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bookmakers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBookmakers.map((bookmaker) => (
            <Card key={bookmaker.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{bookmaker.logo}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{bookmaker.name}</h3>
                      <p className="text-gray-400 text-sm">{bookmaker.region}</p>
                    </div>
                  </div>
                  
                  <Badge variant="outline" className={getStatusColor(bookmaker.status)}>
                    {getStatusIcon(bookmaker.status)}
                    <span className="ml-1">{bookmaker.status.toUpperCase()}</span>
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-gray-400 text-xs">Min Bet</div>
                    <div className="text-white font-bold">{formatCurrency(bookmaker.minBet)}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-gray-400 text-xs">Max Bet</div>
                    <div className="text-white font-bold">{formatCurrency(bookmaker.maxBet)}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-gray-400 text-xs">Commission</div>
                    <div className="text-yellow-400 font-bold">{bookmaker.commission}%</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-gray-400 text-xs">Withdrawal</div>
                    <div className="text-blue-400 font-bold">{bookmaker.withdrawalTime}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">Rating</span>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {getRatingStars(bookmaker.rating)}
                      </div>
                      <span className="text-white text-sm">({bookmaker.rating})</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-gray-400 text-sm mb-2">Sports Covered:</div>
                  <div className="flex flex-wrap gap-1">
                    {bookmaker.sports.slice(0, 3).map((sport, index) => (
                      <Badge key={index} variant="outline" className="border-gray-400 text-gray-300 text-xs">
                        {sport}
                      </Badge>
                    ))}
                    {bookmaker.sports.length > 3 && (
                      <Badge variant="outline" className="border-gray-400 text-gray-300 text-xs">
                        +{bookmaker.sports.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-gray-400 text-sm mb-2">Key Features:</div>
                  <div className="flex flex-wrap gap-1">
                    {bookmaker.features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="outline" className="border-[#00d4aa] text-[#00d4aa] text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {bookmaker.features.length > 2 && (
                      <Badge variant="outline" className="border-gray-400 text-gray-300 text-xs">
                        +{bookmaker.features.length - 2} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-gray-400 text-xs">
                    Updated: <span className="text-white">{bookmaker.lastUpdated}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                      View Details
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
                      disabled={bookmaker.status !== 'active'}
                    >
                      {bookmaker.status === 'active' ? 'Connect' : 'Unavailable'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Results Summary */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6 text-center">
            <div className="text-gray-300">
              Showing <span className="text-white font-semibold">{filteredBookmakers.length}</span> of <span className="text-white font-semibold">548</span> bookmakers
              {searchTerm && (
                <span> matching "<span className="text-[#00d4aa]">{searchTerm}</span>"</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}