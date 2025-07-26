import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/utils/format';
import { 
  Crown, 
  Check, 
  Zap, 
  Brain, 
  Shield, 
  TrendingUp,
  ArrowLeft,
  Sparkles
} from 'lucide-react';

interface PlanFeature {
  name: string;
  included: boolean;
}

interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  period: string;
  badge?: string;
  badgeColor?: string;
  popular?: boolean;
  features: PlanFeature[];
  description: string;
  icon: any;
  referralCommission: number;
}

export default function Upgrade() {
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<string>('standard');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans: Plan[] = [
    {
      id: 'basics',
      name: 'Basics Plan',
      price: billingCycle === 'monthly' ? 99 : 990,
      currency: '€',
      period: billingCycle === 'monthly' ? '/month' : '/year',
      badge: billingCycle === 'annual' ? '2 months free' : undefined,
      badgeColor: 'green',
      icon: Shield,
      referralCommission: 20,
      description: 'Essential arbitrage tools for beginners',
      features: [
        { name: 'Up to 50 arbitrage opportunities/day', included: true },
        { name: 'Basic Dutch calculator', included: true },
        { name: 'Email support', included: true },
        { name: 'Mobile app access', included: true },
        { name: 'Live betting opportunities', included: false },
        { name: 'ML predictions', included: false },
        { name: 'Advanced analytics', included: false },
        { name: 'API access', included: false }
      ]
    },
    {
      id: 'standard',
      name: 'Standard Plan',
      price: billingCycle === 'monthly' ? 299 : 2990,
      currency: '€',
      period: billingCycle === 'monthly' ? '/month' : '/year',
      badge: 'Most Popular',
      badgeColor: 'blue',
      popular: true,
      icon: TrendingUp,
      referralCommission: 15,
      description: 'Professional tools for serious arbitrage traders',
      features: [
        { name: 'Unlimited arbitrage opportunities', included: true },
        { name: 'Advanced Dutch calculator', included: true },
        { name: 'Live betting opportunities', included: true },
        { name: 'Basic ML predictions', included: true },
        { name: 'Priority support', included: true },
        { name: 'Advanced analytics dashboard', included: true },
        { name: 'Mobile + desktop apps', included: true },
        { name: 'API access (limited)', included: false }
      ]
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: billingCycle === 'monthly' ? 599 : 5990,
      currency: '€',
      period: billingCycle === 'monthly' ? '/month' : '/year',
      badge: 'Best Value',
      badgeColor: 'purple',
      icon: Crown,
      referralCommission: 10,
      description: 'Complete arbitrage mastery with AI intelligence',
      features: [
        { name: 'Everything in Standard', included: true },
        { name: 'Advanced ML predictions & models', included: true },
        { name: 'Custom betting strategies', included: true },
        { name: 'Full API access', included: true },
        { name: 'White-label solutions', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: 'Custom integrations', included: true },
        { name: 'Advanced risk management', included: true }
      ]
    }
  ];

  const handleUpgrade = (planId: string) => {
    const plan = plans.find(p => p.id === planId);
    if (!plan) return;
    
    // Redirect to checkout with correct pricing
    const params = new URLSearchParams({
      plan: planId,
      name: plan.name,
      price: plan.price.toString()
    });
    setLocation('/checkout?' + params.toString());
  };

  const currentPlan = plans.find(plan => plan.id === selectedPlan);

  return (
    <div className="min-h-screen bg-oddsjam-navy p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="outline" 
            onClick={() => setLocation('/matcher')}
            className="border-white/20 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dutch Matcher
          </Button>
          
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="border-oddsjam-accent text-oddsjam-accent">
              <Sparkles className="w-3 h-3 mr-1" />
              7-Day Free Trial
            </Badge>
          </div>
        </div>

        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <Crown className="w-12 h-12 text-oddsjam-accent mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Upgrade Your Trading Power</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Unlock advanced arbitrage tools, ML predictions, and professional analytics to maximize your betting profits
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Billing Toggle */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-center space-x-4">
          <span className={`text-sm ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              billingCycle === 'annual' ? 'bg-oddsjam-accent' : 'bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-sm ${billingCycle === 'annual' ? 'text-white' : 'text-gray-400'}`}>
            Annual
          </span>
          {billingCycle === 'annual' && (
            <Badge className="bg-green-500 text-white ml-2">Save 20%</Badge>
          )}
        </div>
      </div>

      {/* Plans Grid */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <Card 
                key={plan.id}
                className={`relative bg-white/5 border rounded-xl shadow-lg backdrop-blur-sm transition-all hover:scale-105 ${
                  plan.popular 
                    ? 'border-oddsjam-accent ring-2 ring-oddsjam-accent/50' 
                    : 'border-white/10 hover:border-white/20'
                } ${selectedPlan === plan.id ? 'ring-2 ring-blue-400' : ''}`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className={`${
                      plan.badgeColor === 'blue' ? 'bg-blue-500' :
                      plan.badgeColor === 'green' ? 'bg-green-500' :
                      plan.badgeColor === 'purple' ? 'bg-purple-500' : 'bg-gray-500'
                    } text-white px-3 py-1`}>
                      {plan.badge}
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="mb-4">
                    <IconComponent className="w-8 h-8 text-oddsjam-accent mx-auto" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-white">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-white">
                      {plan.currency}{plan.price}
                    </span>
                    <span className="text-gray-300">{plan.period}</span>
                  </div>
                  <p className="text-gray-300 mt-2">{plan.description}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className={`w-4 h-4 ${
                          feature.included ? 'text-green-400' : 'text-gray-500'
                        }`} />
                        <span className={`text-sm ${
                          feature.included ? 'text-white' : 'text-gray-400 line-through'
                        }`}>
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="text-center mb-4">
                      <span className="text-sm text-gray-300">Referral Commission: </span>
                      <span className="text-oddsjam-accent font-semibold">{plan.referralCommission}%</span>
                    </div>
                    
                    <Button 
                      className={`w-full ${
                        plan.popular 
                          ? 'bg-oddsjam-accent hover:bg-oddsjam-accent/90 text-white' 
                          : 'oddsjam-button'
                      }`}
                      onClick={() => handleUpgrade(plan.id)}
                    >
                      {selectedPlan === plan.id ? 'Current Plan' : 'Start Free Trial'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-white text-center">
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">What is the 7-day free trial?</h3>
                  <p className="text-gray-300">
                    All plans include a 7-day free trial with full access to premium features. No credit card required to start.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Can I change my plan anytime?</h3>
                  <p className="text-gray-300">
                    Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately with prorated billing.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">What payment methods do you accept?</h3>
                  <p className="text-gray-300">
                    We accept all major credit cards, PayPal, and bank transfers for annual subscriptions.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">How accurate are the arbitrage opportunities?</h3>
                  <p className="text-gray-300">
                    Our system monitors 400+ bookmakers in real-time with 99.9% accuracy. All opportunities are verified before being displayed.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Do you offer refunds?</h3>
                  <p className="text-gray-300">
                    We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, contact support for a full refund.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">What kind of support do you provide?</h3>
                  <p className="text-gray-300">
                    Basics gets email support, Standard gets priority email + phone, Premium gets dedicated account manager with 24/7 support.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}