import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Building } from 'lucide-react';

export default function BonusesMinimalPage() {
  const [search, setSearch] = useState('');

  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/bookmakers?limit=50&page=1'],
    retry: 1,
  });

  if (isLoading) return <div className="p-6 text-white">Loading...</div>;
  if (error) return <div className="p-6 text-red-400">Error: {error.message}</div>;

  // Safe data extraction - NO useMemo, NO complex logic
  const bookmakers = (data as any)?.bookmakers || [];
  
  // Simple filter - inline, no external functions
  const filteredBookmakers = bookmakers.filter((bm: any) => {
    if (!search) return true;
    return bm?.name?.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-[#0B193D] p-6 space-y-6">
      {/* Simple Header */}
      <Card className="bg-white/5 border border-white/10">
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-white">Bonuses - Minimal Test</h1>
          <p className="text-gray-300">Found {filteredBookmakers.length} bookmakers</p>
        </CardContent>
      </Card>

      {/* Simple Search */}
      <Card className="bg-white/5 border border-white/10">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white"
            />
          </div>
        </CardContent>
      </Card>

      {/* Simple List - NO complex rendering */}
      <Card className="bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="text-white">
            Bookmakers ({filteredBookmakers.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-h-96 overflow-y-auto">
            {filteredBookmakers.map((bookmaker: any, index: number) => (
              <div key={index} className="p-4 border-b border-white/10 flex items-center space-x-3">
                <Building className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-white font-medium">{bookmaker?.name || 'Unknown'}</div>
                  <div className="text-gray-400 text-sm">{bookmaker?.country || 'Unknown'}</div>
                </div>
                <Badge className="ml-auto bg-green-500/20 text-green-400">
                  Verified
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}