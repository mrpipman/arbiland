import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Surebet {
  id: number;
  marketId: number;
  sport: string;
  league: string;
  eventName: string;
  profitMargin: string;
  totalStake: string;
  expectedProfit: string;
  isLive: boolean;
  provider: string;
  expiresAt: string;
  legs: Array<{
    selection: string;
    odds: number;
    bookmakerId: number;
    stake: string;
    expectedReturn: string;
  }>;
}

export default function Scanner() {
  const [surebets, setSurebets] = useState<Surebet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    sport: '',
    league: '',
    minProfit: ''
  });

  const mockSurebets: Surebet[] = [
    {
      id: 1,
      marketId: 101,
      sport: 'football',
      league: 'Premier League',
      eventName: 'Manchester City vs Arsenal',
      profitMargin: '3.2',
      totalStake: '100',
      expectedProfit: '3.20',
      isLive: true,
      provider: 'OddsJam',
      expiresAt: new Date(Date.now() + 3600000).toISOString(),
      legs: [
        {
          selection: 'Manchester City Win',
          odds: 2.10,
          bookmakerId: 1,
          stake: '47.62',
          expectedReturn: '100.00'
        },
        {
          selection: 'Arsenal Win',
          odds: 4.50,
          bookmakerId: 2,
          stake: '22.22',
          expectedReturn: '100.00'
        }
      ]
    },
    {
      id: 2,
      marketId: 102,
      sport: 'tennis',
      league: 'ATP Tour',
      eventName: 'Djokovic vs Nadal',
      profitMargin: '2.1',
      totalStake: '100',
      expectedProfit: '2.10',
      isLive: false,
      provider: 'BetBurger',
      expiresAt: new Date(Date.now() + 1800000).toISOString(),
      legs: [
        {
          selection: 'Djokovic Win',
          odds: 1.85,
          bookmakerId: 3,
          stake: '54.05',
          expectedReturn: '100.00'
        },
        {
          selection: 'Nadal Win',
          odds: 2.20,
          bookmakerId: 4,
          stake: '45.45',
          expectedReturn: '100.00'
        }
      ]
    }
  ];

  useEffect(() => {
    const fetchSurebets = async () => {
      try {
        const params = new URLSearchParams();
        if (filters.sport) params.append('sport', filters.sport);
        if (filters.league) params.append('league', filters.league);
        if (filters.minProfit) params.append('minProfit', filters.minProfit);

        const response = await fetch(`/api/surebets?${params}`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setSurebets(data.sureBets || []);
        setError(null);
      } catch (err) {
        console.error('Surebets fetch error:', err);
        setSurebets(mockSurebets);
        setError('Using fallback data - API temporarily unavailable');
      } finally {
        setLoading(false);
      }
    };

    fetchSurebets();
    const interval = setInterval(fetchSurebets, 10000);
    return () => clearInterval(interval);
  }, [filters]);

  const getTimeRemaining = (expiresAt: string) => {
    const now = new Date().getTime();
    const expiry = new Date(expiresAt).getTime();
    const remaining = expiry - now;

    if (remaining <= 0) return 'Expired';

    const minutes = Math.floor(remaining / (1000 * 60));
    const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p>Scanning for arbitrage opportunities...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Surebets Scanner</h1>
          <p className="text-blue-200">Live arbitrage opportunities across multiple bookmakers</p>
          {error && (
            <div className="mt-4 p-4 bg-yellow-900/50 border border-yellow-600 rounded-lg">
              <p className="text-yellow-200">⚠️ {error}</p>
            </div>
          )}
        </div>

        {/* Filters */}
        <Card className="bg-white/10 border-white/20 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Sport</label>
                <Select value={filters.sport} onValueChange={(value) => setFilters(prev => ({ ...prev, sport: value }))}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="All Sports" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Sports</SelectItem>
                    <SelectItem value="football">Football</SelectItem>
                    <SelectItem value="tennis">Tennis</SelectItem>
                    <SelectItem value="basketball">Basketball</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">League</label>
                <Input
                  value={filters.league}
                  onChange={(e) => setFilters(prev => ({ ...prev, league: e.target.value }))}
                  placeholder="Enter league name"
                  className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Min Profit %</label>
                <Input
                  type="number"
                  value={filters.minProfit}
                  onChange={(e) => setFilters(prev => ({ ...prev, minProfit: e.target.value }))}
                  placeholder="0.0"
                  className="bg-white/10 border-white/20 text-white placeholder-gray-400"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Surebets List */}
        <div className="space-y-4">
          {surebets.length === 0 ? (
            <Card className="bg-white/10 border-white/20">
              <CardContent className="text-center py-12">
                <p className="text-gray-300 text-lg">No arbitrage opportunities found</p>
                <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or check back later</p>
              </CardContent>
            </Card>
          ) : (
            surebets.map((surebet) => (
              <Card key={surebet.id} className="bg-white/10 border-white/20 hover:bg-white/15 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-white text-lg">{surebet.eventName}</CardTitle>
                      <p className="text-gray-300 text-sm">{surebet.league} • {surebet.sport}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-400">{surebet.profitMargin}%</div>
                      <div className="text-sm text-gray-300">Profit</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-300">Expected Profit</div>
                      <div className="text-lg font-semibold text-green-400">€{surebet.expectedProfit}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-300">Total Stake</div>
                      <div className="text-lg font-semibold text-white">€{surebet.totalStake}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-300">Time Remaining</div>
                      <div className="text-lg font-semibold text-yellow-400">{getTimeRemaining(surebet.expiresAt)}</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {surebet.legs.map((leg, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                        <div>
                          <div className="font-medium text-white">{leg.selection}</div>
                          <div className="text-sm text-gray-300">Odds: {leg.odds}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-white">€{leg.stake}</div>
                          <div className="text-sm text-gray-300">Stake</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      {surebet.isLive && (
                        <Badge variant="destructive" className="bg-red-600">
                          🔴 LIVE
                        </Badge>
                      )}
                      <Badge variant="outline" className="border-blue-500 text-blue-300">
                        {surebet.provider}
                      </Badge>
                    </div>
                    <Button 
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => {
                        // In a real app, this would open a bet placement modal
                        alert('Bet placement feature coming soon!');
                      }}
                    >
                      Place Bets
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}