import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { TrendingUp, Brain, Target, Zap, Clock, BarChart3 } from "lucide-react";
import { format } from "date-fns";

interface ValueSuggestion {
  id: number;
  marketId: number;
  bookmakerId: number;
  selection: string;
  bookmakerOdds: string;
  trueProbability: string;
  impliedProbability: string;
  expectedValue: string;
  valuePercentage: string;
  confidence: string;
  recommendedStake: string;
  sport: string;
  league: string;
  eventName: string;
  eventStartTime: string;
  analysisMethod: string;
  dataSourceUrl?: string;
  isActive: boolean;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
}

interface ValueBetsResponse {
  success: boolean;
  suggestions: ValueSuggestion[];
  total: number;
  filters: any;
  generatedAt: string;
}

export default function ValueBetsPanel() {
  const [filters, setFilters] = useState({
    minEV: 0.05,
    minConfidence: 70,
    sport: 'all',
    limit: 20
  });

  const { data: valueBetsData, isLoading, refetch } = useQuery<ValueBetsResponse>({
    queryKey: ['/api/value_suggestions', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.minEV > 0) params.append('minEV', filters.minEV.toString());
      if (filters.minConfidence > 0) params.append('minConfidence', filters.minConfidence.toString());
      if (filters.sport && filters.sport !== 'all') params.append('sport', filters.sport);
      params.append('limit', filters.limit.toString());

      const response = await fetch(`/api/value_suggestions?${params}`);
      if (!response.ok) throw new Error('Failed to fetch value suggestions');
      return response.json();
    },
  });

  const valueBets = valueBetsData?.suggestions || [];

  const getEVBadgeColor = (ev: string) => {
    const evNum = parseFloat(ev) * 100;
    if (evNum >= 10) return "bg-green-500 text-white";
    if (evNum >= 7) return "bg-blue-500 text-white";
    if (evNum >= 5) return "bg-orange-500 text-white";
    return "bg-gray-500 text-white";
  };

  const getConfidenceBadgeColor = (confidence: string) => {
    const confNum = parseFloat(confidence);
    if (confNum >= 90) return "bg-emerald-500 text-white";
    if (confNum >= 80) return "bg-blue-500 text-white";
    if (confNum >= 70) return "bg-yellow-500 text-white";
    return "bg-gray-500 text-white";
  };

  const getAnalysisMethodIcon = (method: string) => {
    if (method.includes('ensemble')) return <Brain className="w-4 h-4" />;
    if (method.includes('neural')) return <Zap className="w-4 h-4" />;
    if (method.includes('xgboost')) return <BarChart3 className="w-4 h-4" />;
    return <Target className="w-4 h-4" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-semibold flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-green-500" />
            ML-Powered Value Bets
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            AI-analyzed betting opportunities with positive expected value
          </p>
        </div>
        <Button onClick={() => refetch()} variant="outline">
          Refresh Analysis
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter Value Bets</CardTitle>
          <CardDescription>Customize your analysis criteria</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Sport</label>
              <Select value={filters.sport} onValueChange={(value) => setFilters({...filters, sport: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="All Sports" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sports</SelectItem>
                  <SelectItem value="Football">Football</SelectItem>
                  <SelectItem value="Basketball">Basketball</SelectItem>
                  <SelectItem value="Tennis">Tennis</SelectItem>
                  <SelectItem value="Baseball">Baseball</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Min Expected Value: {(filters.minEV * 100).toFixed(1)}%
              </label>
              <Slider
                value={[filters.minEV * 100]}
                onValueChange={([value]) => setFilters({...filters, minEV: value / 100})}
                max={20}
                min={0}
                step={0.5}
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Min Confidence: {filters.minConfidence}%
              </label>
              <Slider
                value={[filters.minConfidence]}
                onValueChange={([value]) => setFilters({...filters, minConfidence: value})}
                max={100}
                min={50}
                step={5}
                className="w-full"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Value Bets List */}
      <div className="grid gap-4">
        {isLoading ? (
          // Loading skeleton
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : valueBets.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-600 dark:text-gray-400">
                No Value Bets Found
              </h4>
              <p className="text-gray-500 dark:text-gray-500 mt-2">
                Adjust your filters or check back later for new opportunities
              </p>
            </CardContent>
          </Card>
        ) : (
          valueBets.map((bet, index) => (
            <motion.div
              key={bet.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {bet.sport} • {bet.league}
                        </Badge>
                        <Badge className={getAnalysisMethodIcon(bet.analysisMethod) ? "flex items-center gap-1" : ""}>
                          {getAnalysisMethodIcon(bet.analysisMethod)}
                          {bet.analysisMethod.replace(/_/g, ' ')}
                        </Badge>
                      </div>
                      <h4 className="text-lg font-semibold">{bet.eventName}</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Selection: <span className="font-medium capitalize">{bet.selection.replace('_', ' ')}</span>
                      </p>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {format(new Date(bet.eventStartTime), 'MMM dd, HH:mm')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Bookmaker Odds</p>
                      <p className="text-lg font-bold text-blue-600">{parseFloat(bet.bookmakerOdds).toFixed(2)}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">True Probability</p>
                      <p className="text-lg font-bold text-green-600">
                        {(parseFloat(bet.trueProbability) * 100).toFixed(1)}%
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Expected Value</p>
                      <p className="text-lg font-bold text-emerald-600">
                        +{(parseFloat(bet.expectedValue) * 100).toFixed(1)}%
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Kelly Stake</p>
                      <p className="text-lg font-bold text-purple-600">${bet.recommendedStake}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <Badge className={getEVBadgeColor(bet.expectedValue)}>
                        EV: +{(parseFloat(bet.expectedValue) * 100).toFixed(1)}%
                      </Badge>
                      <Badge className={getConfidenceBadgeColor(bet.confidence)}>
                        {parseFloat(bet.confidence).toFixed(0)}% Confidence
                      </Badge>
                      <Badge variant="outline">
                        Value: {parseFloat(bet.valuePercentage).toFixed(1)}%
                      </Badge>
                    </div>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      Place Bet
                    </Button>
                  </div>

                  {bet.dataSourceUrl && (
                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-500">
                        Analysis from: {bet.dataSourceUrl.split('/')[2]}
                        {" • "}
                        Generated: {format(new Date(bet.createdAt), 'HH:mm')}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Summary Stats */}
      {valueBets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Analysis Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{valueBets.length}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Value Opportunities</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {(valueBets.reduce((avg, bet) => avg + parseFloat(bet.expectedValue), 0) / valueBets.length * 100).toFixed(1)}%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Expected Value</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">
                  {(valueBets.reduce((avg, bet) => avg + parseFloat(bet.confidence), 0) / valueBets.length).toFixed(0)}%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Confidence</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600">
                  ${valueBets.reduce((sum, bet) => sum + parseFloat(bet.recommendedStake), 0).toFixed(0)}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Kelly Stakes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}