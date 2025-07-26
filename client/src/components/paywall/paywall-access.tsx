import { ReactNode } from "react";
import { useFeatureAccess } from "@/hooks/use-plan-access";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, Crown, Zap, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";

interface PaywallAccessProps {
  feature: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export function PaywallAccess({ feature, children, fallback }: PaywallAccessProps) {
  const { hasAccess, isLoading, currentPlan } = useFeatureAccess(feature);
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (hasAccess) {
    return <>{children}</>;
  }

  if (fallback) {
    return <>{fallback}</>;
  }

  const featureDetails = {
    analytics: {
      title: "Advanced Analytics",
      description: "Get detailed insights into your betting performance with advanced charts and metrics.",
      icon: TrendingUp,
      planRequired: "Premium"
    },
    advanced: {
      title: "Advanced Features",
      description: "Unlock powerful tools like Kelly Criterion optimization and AI-powered recommendations.",
      icon: Zap,
      planRequired: "Premium"
    },
    priority_support: {
      title: "Priority Support",
      description: "Get dedicated support with faster response times and priority handling.",
      icon: Crown,
      planRequired: "Premium"
    }
  };

  const details = featureDetails[feature as keyof typeof featureDetails] || {
    title: "Premium Feature",
    description: "This feature requires a premium subscription.",
    icon: Lock,
    planRequired: "Premium"
  };

  const IconComponent = details.icon;

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <IconComponent className="h-8 w-8 text-primary" />
          </div>
        </div>
        <CardTitle className="flex items-center justify-center gap-2">
          {details.title}
          <Badge variant="secondary">{details.planRequired}</Badge>
        </CardTitle>
        <CardDescription>
          {details.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <div className="text-sm text-muted-foreground">
          Current Plan: <Badge variant="outline">{currentPlan}</Badge>
        </div>
        <Button 
          onClick={() => setLocation('/plans')}
          className="w-full"
        >
          Upgrade to {details.planRequired}
        </Button>
      </CardContent>
    </Card>
  );
}

export function withPaidAccess<T extends {}>(feature: string) {
  return function(Component: React.ComponentType<T>) {
    return function WrappedComponent(props: T) {
      return (
        <PaywallAccess feature={feature}>
          <Component {...props} />
        </PaywallAccess>
      );
    };
  };
}