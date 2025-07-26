import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Clock, Zap, RotateCcw } from "lucide-react";

interface LastUpdateResponse {
  success: boolean;
  lastUpdates: {
    live: {
      timestamp: string;
      secondsAgo: number;
    };
    prematch: {
      timestamp: string;
      secondsAgo: number;
    };
  };
  message: string;
  timestamp: string;
}

export function OddsStatusBadge() {
  const { data, isLoading } = useQuery<LastUpdateResponse>({
    queryKey: ["/api/status/last-update"],
    refetchInterval: 1000, // Aggiorna ogni secondo per mostrare contatori real-time
    staleTime: 500,
  });

  if (isLoading || !data?.success) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="flex items-center space-x-1">
                <RotateCcw className="h-3 w-3 animate-spin" />
                <span className="text-xs">Loading...</span>
              </Badge>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Caricamento stato aggiornamenti odds...</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  const { live, prematch } = data.lastUpdates;
  
  // Determina il colore del badge in base alla frequenza di aggiornamento
  const getLiveBadgeVariant = (secondsAgo: number) => {
    if (secondsAgo <= 5) return "default"; // Verde - aggiornato di recente
    if (secondsAgo <= 15) return "secondary"; // Giallo - un po' vecchio
    return "destructive"; // Rosso - troppo vecchio
  };
  
  const getPrematchBadgeVariant = (secondsAgo: number) => {
    if (secondsAgo <= 30) return "default"; // Verde - aggiornato di recente
    if (secondsAgo <= 60) return "secondary"; // Giallo - un po' vecchio
    return "destructive"; // Rosso - troppo vecchio
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('it-IT', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <TooltipProvider>
      <div className="flex items-center space-x-2">
        {/* Badge Live */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge 
              variant={getLiveBadgeVariant(live.secondsAgo)}
              className="flex items-center space-x-1 text-xs"
            >
              <Zap className="h-3 w-3" />
              <span>Live: {live.secondsAgo}s</span>
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-sm">
              <div className="font-medium">Odds Live</div>
              <div>Ultimo aggiornamento: {formatTime(live.timestamp)}</div>
              <div>Frequenza: ogni 5 secondi</div>
              <div className="text-xs text-muted-foreground mt-1">
                {live.secondsAgo <= 5 ? "✅ Aggiornato" : 
                 live.secondsAgo <= 15 ? "⚠️ Ritardo" : "❌ Problema"}
              </div>
            </div>
          </TooltipContent>
        </Tooltip>

        {/* Badge Pre-match */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge 
              variant={getPrematchBadgeVariant(prematch.secondsAgo)}
              className="flex items-center space-x-1 text-xs"
            >
              <Clock className="h-3 w-3" />
              <span>Pre: {prematch.secondsAgo}s</span>
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-sm">
              <div className="font-medium">Odds Pre-Match</div>
              <div>Ultimo aggiornamento: {formatTime(prematch.timestamp)}</div>
              <div>Frequenza: ogni 30 secondi</div>
              <div className="text-xs text-muted-foreground mt-1">
                {prematch.secondsAgo <= 30 ? "✅ Aggiornato" : 
                 prematch.secondsAgo <= 60 ? "⚠️ Ritardo" : "❌ Problema"}
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}