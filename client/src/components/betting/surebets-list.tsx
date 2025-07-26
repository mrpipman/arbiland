import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { type SureBetWithDetails } from "@shared/schema";
import { format } from "date-fns";

interface SureBetsListProps {
  sureBets: SureBetWithDetails[];
  isLoading: boolean;
  onSureBetSelect: (sureBet: SureBetWithDetails) => void;
  selectedSureBet: SureBetWithDetails | null;
}

export default function SureBetsList({ 
  sureBets, 
  isLoading, 
  onSureBetSelect, 
  selectedSureBet 
}: SureBetsListProps) {
  
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Available SureBets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-4 border rounded-lg">
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2 mb-2" />
              <Skeleton className="h-4 w-1/4" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (sureBets.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Available SureBets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">
              <span className="material-icons text-4xl">search_off</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">No SureBets found</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Try adjusting your filters or check back later
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Available SureBets
          <Badge variant="secondary">{sureBets.length}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {sureBets.map((sureBet) => (
          <div
            key={sureBet.id}
            className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${
              selectedSureBet?.id === sureBet.id 
                ? 'border-primary bg-primary/5 dark:bg-primary/10' 
                : 'border-gray-200 dark:border-gray-700'
            }`}
            onClick={() => onSureBetSelect(sureBet)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  {sureBet.market.eventName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {sureBet.market.sport} • {sureBet.market.league}
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-600">
                  +{sureBet.profitMargin}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  ${sureBet.expectedProfit}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
              {sureBet.legs.map((leg) => (
                <div 
                  key={leg.id}
                  className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded text-xs"
                >
                  <div>
                    <div className="font-medium">{leg.odd.selection}</div>
                    <div className="text-gray-600 dark:text-gray-400">
                      {leg.odd.bookmaker.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{leg.odd.odds}</div>
                    <div className="text-gray-600 dark:text-gray-400">
                      ${leg.stake}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>
                Expires: {sureBet.expiresAt ? format(new Date(sureBet.expiresAt), 'MMM dd, HH:mm') : 'N/A'}
              </span>
              <span>
                Match: {format(new Date(sureBet.market.startTime), 'MMM dd, HH:mm')}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}