import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FixedSizeList as List } from 'react-window';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';
import { usePaidAccess } from '@/hooks/usePaidAccess';
import { formatRelativeTime } from '@/utils/format';
import { 
  Search, 
  Filter, 
  Building, 
  Globe, 
  Clock,
  ExternalLink,
  Star,
  TrendingUp
} from 'lucide-react';

interface BookmakerRowProps {
  index: number;
  style: any;
  data: {
    bookmakers: any[];
  };
}

function BookmakerRow({ index, style, data }: BookmakerRowProps) {
  const { bookmakers } = data;
  const bookmaker = bookmakers[index];
  
  if (!bookmaker) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500/20 text-green-400 border-green-500/20';
      case 'slow': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
      case 'offline': return 'bg-red-500/20 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return '🟢';
      case 'slow': return '🟡';
      case 'offline': return '🔴';
      default: return '⚪';
    }
  };

  return (
    <div style={style} className="px-6 border-b border-white/10">
      <div className="flex items-center justify-between py-4 hover:bg-white/5 transition-colors">
        <div className="flex items-center space-x-4 flex-1">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
            {bookmaker.logoUrl ? (
              <img
                src={bookmaker.logoUrl}
                alt={bookmaker.name}
                className="w-8 h-8 object-contain rounded"
              />
            ) : (
              <Building className="w-6 h-6 text-[#00d4aa]" />
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className="text-white font-semibold">{bookmaker.name}</h3>
              {bookmaker.featured && (
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
              )}
            </div>
            <div className="flex items-center gap-4 mt-1">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400 text-sm">{bookmaker.region || 'Global'}</span>
              </div>
              {bookmaker.averageOdds && (
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400 text-sm">Avg Odds: {bookmaker.averageOdds.toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Badge className={`${getStatusColor(bookmaker.status)} border`}>
            {getStatusIcon(bookmaker.status)} {bookmaker.status}
          </Badge>
          
          {bookmaker.website && (
            <Button
              variant="outline"
              size="sm"
              className="border-white/20 text-white hover:bg-white/10"
              onClick={() => window.open(bookmaker.website, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              Visit
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookmakersPage() {
  const { t } = useTranslation();
  const { currentPlan } = usePaidAccess();
  
  // Convert plan to access level
  const getAccessLevel = () => {
    if (!currentPlan) return 0; // trial
    if (currentPlan === 'basics') return 1;
    if (currentPlan === 'standard') return 2;  
    if (currentPlan === 'premium') return 3;
    return 0;
  };
  
  const accessLevel = getAccessLevel();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');

  // Fetch bookmakers
  const { data: bookmakers = [], isLoading } = useQuery<any[]>({
    queryKey: ['/api/bookmakers'],
  });

  // Filter bookmakers based on search and filters
  const filteredBookmakers = useMemo(() => {
    return bookmakers.filter((bookmaker: any) => {
      const matchesSearch = bookmaker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           bookmaker.region?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || bookmaker.status === statusFilter;
      const matchesRegion = regionFilter === 'all' || bookmaker.region === regionFilter;
      
      return matchesSearch && matchesStatus && matchesRegion;
    });
  }, [bookmakers, searchTerm, statusFilter, regionFilter]);

  // Apply plan-based limits
  const displayBookmakers = useMemo(() => {
    if (accessLevel === 0) return filteredBookmakers.slice(0, 10); // Trial: 10 bookmakers
    if (accessLevel === 1) return filteredBookmakers.slice(0, 50); // Basics: 50 bookmakers
    return filteredBookmakers; // Standard+: Unlimited
  }, [filteredBookmakers, accessLevel]);

  const getAccessMessage = () => {
    if (accessLevel === 0) return `Trial: ${displayBookmakers.length}/10 bookmakers`;
    if (accessLevel === 1) return `Basics: ${displayBookmakers.length}/50 bookmakers`;
    return `${displayBookmakers.length} bookmakers available`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-32 bg-white/5 rounded-lg"></div>
          <div className="h-96 bg-white/5 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header Card */}
      <Card className="mb-6 bg-white/5 border-white/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-white flex items-center gap-3">
                <Building className="w-8 h-8 text-[#00d4aa]" />
                Bookmakers
              </CardTitle>
              <p className="text-gray-300 mt-2">
                Access our network of {bookmakers.length}+ trusted bookmakers
              </p>
            </div>
            <Badge className="bg-[#00d4aa] text-white">
              {accessLevel === 0 ? 'Trial' : accessLevel === 1 ? 'Basics' : accessLevel === 2 ? 'Standard' : 'Premium'}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Filters Card */}
      <Card className="mb-6 bg-white/5 border-white/10">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search bookmakers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder-gray-400"
                />
              </div>
            </div>
            
            <div className="flex gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32 bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-[#0B193D] border-white/10">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="slow">Slow</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>

              <Select value={regionFilter} onValueChange={setRegionFilter}>
                <SelectTrigger className="w-32 bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent className="bg-[#0B193D] border-white/10">
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="EU">Europe</SelectItem>
                  <SelectItem value="US">United States</SelectItem>
                  <SelectItem value="ASIA">Asia</SelectItem>
                  <SelectItem value="GLOBAL">Global</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
            <p className="text-gray-400 text-sm">
              {getAccessMessage()}
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Filter className="w-4 h-4" />
              {statusFilter !== 'all' && (
                <Badge variant="outline" className="border-white/20 text-white">
                  {statusFilter}
                </Badge>
              )}
              {regionFilter !== 'all' && (
                <Badge variant="outline" className="border-white/20 text-white">
                  {regionFilter}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bookmakers List */}
      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <span>Available Bookmakers</span>
            <Badge variant="outline" className="border-white/20 text-white">
              {displayBookmakers.length} results
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {displayBookmakers.length > 0 ? (
            <List
              height={600}
              width="100%"
              itemCount={displayBookmakers.length}
              itemSize={80}
              itemData={{
                bookmakers: displayBookmakers,
              }}
              className="scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent"
            >
              {BookmakerRow}
            </List>
          ) : (
            <div className="p-12 text-center">
              <Building className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">No bookmakers found</h3>
              <p className="text-gray-400 text-sm">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}