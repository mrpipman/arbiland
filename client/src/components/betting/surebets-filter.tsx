import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SureBetsFilterProps {
  onFiltersChange: (filters: { sport?: string; league?: string; minProfit?: number }) => void;
}

export default function SureBetsFilter({ onFiltersChange }: SureBetsFilterProps) {
  const [sport, setSport] = useState<string>("all");
  const [league, setLeague] = useState<string>("all");
  const [minProfit, setMinProfit] = useState<string>("");

  const applyFilters = () => {
    const filters: { sport?: string; league?: string; minProfit?: number } = {};
    
    if (sport && sport !== "all") filters.sport = sport;
    if (league && league !== "all") filters.league = league;
    if (minProfit) filters.minProfit = parseFloat(minProfit);
    
    onFiltersChange(filters);
  };

  const clearFilters = () => {
    setSport("all");
    setLeague("all");
    setMinProfit("");
    onFiltersChange({});
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Filter SureBets
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              Sport
            </label>
            <Select value={sport} onValueChange={setSport}>
              <SelectTrigger>
                <SelectValue placeholder="All Sports" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sports</SelectItem>
                <SelectItem value="Football">Football</SelectItem>
                <SelectItem value="Basketball">Basketball</SelectItem>
                <SelectItem value="Tennis">Tennis</SelectItem>
                <SelectItem value="Hockey">Hockey</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              League
            </label>
            <Select value={league} onValueChange={setLeague}>
              <SelectTrigger>
                <SelectValue placeholder="All Leagues" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Leagues</SelectItem>
                <SelectItem value="Premier League">Premier League</SelectItem>
                <SelectItem value="Champions League">Champions League</SelectItem>
                <SelectItem value="NBA">NBA</SelectItem>
                <SelectItem value="NFL">NFL</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
              Min Profit ($)
            </label>
            <Input
              type="number"
              placeholder="0.00"
              value={minProfit}
              onChange={(e) => setMinProfit(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>

          <div className="flex items-end space-x-2">
            <Button onClick={applyFilters} className="flex-1">
              Apply
            </Button>
            <Button onClick={clearFilters} variant="outline">
              Clear
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}