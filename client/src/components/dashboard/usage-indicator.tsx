import { usePaidAccess } from "@/hooks/usePaidAccess";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Zap, Building } from "lucide-react";

export default function UsageIndicator() {
  const { currentPlan, dailyUsage, planLimits } = usePaidAccess("starter");

  const getPlanIcon = () => {
    switch (currentPlan) {
      case "pro": return Crown;
      case "enterprise": return Building;
      case "starter": return Zap;
      default: return Zap;
    }
  };

  const getPlanColor = () => {
    switch (currentPlan) {
      case "pro": return "bg-blue-500";
      case "enterprise": return "bg-purple-500";
      case "starter": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const PlanIcon = getPlanIcon();
  const isUnlimited = planLimits.surebetsPerDay === -1;
  const usagePercentage = isUnlimited ? 0 : (dailyUsage / planLimits.surebetsPerDay) * 100;

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-sm">
          <span>Piano Attuale</span>
          <Badge className={`${getPlanColor()} text-white`}>
            <PlanIcon className="w-3 h-3 mr-1" />
            {currentPlan === "free" ? "Free" : currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* SureBets Usage */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">SureBets Oggi</span>
            <span data-testid="daily-usage" className="font-medium">
              {isUnlimited ? `${dailyUsage} utilizzati` : `${dailyUsage}/${planLimits.surebetsPerDay}`}
            </span>
          </div>
          {!isUnlimited && (
            <Progress value={usagePercentage} className="h-2" />
          )}
        </div>

        {/* Feature Status */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Funzionalità Disponibili</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className={`flex items-center ${planLimits.liveStreaming ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-2 h-2 rounded-full mr-2 ${planLimits.liveStreaming ? 'bg-green-500' : 'bg-gray-300'}`} />
              Live Streaming
            </div>
            <div className={`flex items-center ${planLimits.mlPredictions ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-2 h-2 rounded-full mr-2 ${planLimits.mlPredictions ? 'bg-green-500' : 'bg-gray-300'}`} />
              ML Predictions
            </div>
            <div className={`flex items-center ${planLimits.analytics ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-2 h-2 rounded-full mr-2 ${planLimits.analytics ? 'bg-green-500' : 'bg-gray-300'}`} />
              Analytics
            </div>
            <div className={`flex items-center ${planLimits.apiAccess ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-2 h-2 rounded-full mr-2 ${planLimits.apiAccess ? 'bg-green-500' : 'bg-gray-300'}`} />
              API Access
            </div>
          </div>
        </div>

        {/* Upgrade CTA for non-Pro users */}
        {currentPlan !== "enterprise" && (
          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
            <button className="w-full text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
              {currentPlan === "free" ? "Upgrade per sbloccare tutte le funzionalità" : "Upgrade a Enterprise"}
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}