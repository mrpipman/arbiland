import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Crown, Zap, Star } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface Plan {
  id: number;
  name: string;
  type: 'free' | 'basic' | 'pro' | 'enterprise';
  price: string;
  billingInterval: string;
  features: string[];
  maxSureBets: number;
  maxBookmakers: number;
  liveDataAccess: boolean;
  premiumSupport: boolean;
  apiAccess: boolean;
  isActive: boolean;
}

const planIcons = {
  free: Star,
  basic: Zap,
  pro: Crown,
  enterprise: Crown,
};

const planColors = {
  free: 'bg-gray-50 border-gray-200',
  basic: 'bg-blue-50 border-blue-200',
  pro: 'bg-purple-50 border-purple-200',
  enterprise: 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200',
};

const buttonColors = {
  free: 'bg-gray-600 hover:bg-gray-700',
  basic: 'bg-blue-600 hover:bg-blue-700',
  pro: 'bg-purple-600 hover:bg-purple-700',
  enterprise: 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600',
};

export default function PlansPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch available plans
  const { data: plans = [], isLoading } = useQuery({
    queryKey: ['/api/plans'],
    queryFn: () => apiRequest('GET', '/api/plans').then(res => res.json()),
  });

  // Create checkout session mutation
  const createCheckoutMutation = useMutation({
    mutationFn: async ({ planId, trial = false }: { planId: number; trial?: boolean }) => {
      const response = await apiRequest('POST', '/api/create-checkout-session', {
        planId,
        trial,
        billingInterval: billingCycle
      });
      return response.json();
    },
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast({
          title: "Checkout Created",
          description: "Redirecting to payment...",
        });
      }
    },
    onError: (error) => {
      toast({
        title: "Payment Error",
        description: error instanceof Error ? error.message : 'Failed to create checkout session',
        variant: "destructive",
      });
    },
  });

  const handleSelectPlan = async (planId: number, trial: boolean = false) => {
    setSelectedPlan(planId);
    try {
      await createCheckoutMutation.mutateAsync({ planId, trial });
    } catch (error) {
      setSelectedPlan(null);
    }
  };

  const filteredPlans = plans.filter((plan: Plan) => 
    plan.billingInterval === billingCycle && plan.isActive
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Unlock premium features and maximize your arbitrage profits
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white dark:bg-gray-800 rounded-lg p-1 border">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              Yearly
              <Badge variant="secondary" className="ml-2">Save 20%</Badge>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {filteredPlans.map((plan: Plan) => {
            const Icon = planIcons[plan.type];
            const isPopular = plan.type === 'pro';
            const isLoading = selectedPlan === plan.id && createCheckoutMutation.isPending;
            
            return (
              <Card 
                key={plan.id} 
                className={`relative ${planColors[plan.type]} ${
                  isPopular ? 'ring-2 ring-purple-500 ring-opacity-50' : ''
                } transition-all duration-300 hover:shadow-lg`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-purple-500 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <CardDescription className="text-lg">
                    {plan.type === 'free' ? (
                      <span className="text-2xl font-bold">Free</span>
                    ) : (
                      <>
                        <span className="text-3xl font-bold">${plan.price}</span>
                        <span className="text-sm">/{billingCycle.slice(0, -2)}</span>
                      </>
                    )}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{plan.maxSureBets} SureBets/day</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{plan.maxBookmakers} Bookmakers</span>
                    </div>
                    {plan.liveDataAccess && (
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-sm">Live Data Access</span>
                      </div>
                    )}
                    {plan.premiumSupport && (
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-sm">Premium Support</span>
                      </div>
                    )}
                    {plan.apiAccess && (
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-sm">API Access</span>
                      </div>
                    )}
                  </div>

                  {plan.features && plan.features.length > 0 && (
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <h4 className="font-medium mb-2">Features:</h4>
                      <ul className="space-y-1">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="flex flex-col gap-2">
                  {plan.type === 'free' ? (
                    <Button className="w-full" variant="outline">
                      Current Plan
                    </Button>
                  ) : (
                    <>
                      <Button
                        onClick={() => handleSelectPlan(plan.id)}
                        disabled={isLoading}
                        className={`w-full ${buttonColors[plan.type]} text-white`}
                      >
                        {isLoading ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Processing...
                          </div>
                        ) : (
                          'Get Started'
                        )}
                      </Button>
                      
                      {plan.type !== 'free' && (
                        <Button
                          onClick={() => handleSelectPlan(plan.id, true)}
                          variant="outline"
                          className="w-full"
                          disabled={isLoading}
                        >
                          14-Day Free Trial
                        </Button>
                      )}
                    </>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Features Comparison */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Why Choose Premium?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-Time Opportunities</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Get instant notifications for profitable arbitrage opportunities as they appear
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Advanced Analytics</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Kelly Criterion optimization, profit tracking, and detailed performance metrics
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Premium Support</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Priority customer support with dedicated account management
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}