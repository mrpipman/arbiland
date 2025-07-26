import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X, Star, Crown, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Plan {
  id: string;
  name: string;
  price: number;
  period: 'month' | 'year';
  popular?: boolean;
  enterprise?: boolean;
  features: Array<{
    name: string;
    included: boolean;
    limit?: string;
  }>;
  limits: {
    opportunities: string;
    bookmakers: string;
    alerts: string;
    apiCalls: string;
  };
}

export default function PlansPage() {
  const { t } = useTranslation();
  const [billingPeriod, setBillingPeriod] = useState<'month' | 'year'>('month');

  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      period: billingPeriod,
      features: [
        { name: 'Basic arbitrage calculator', included: true },
        { name: 'Limited opportunities', included: true, limit: '10/day' },
        { name: 'Email alerts', included: true },
        { name: 'Basic statistics', included: true },
        { name: 'Community forum access', included: true },
        { name: 'Live odds tracking', included: false },
        { name: 'Advanced strategies', included: false },
        { name: 'API access', included: false },
        { name: 'Priority support', included: false }
      ],
      limits: {
        opportunities: '10/day',
        bookmakers: '5 bookmakers',
        alerts: '3 alerts',
        apiCalls: 'None'
      }
    },
    {
      id: 'basics',
      name: 'Basics',
      price: billingPeriod === 'month' ? 99 : 990,
      period: billingPeriod,
      popular: true,
      features: [
        { name: '7-day free trial', included: true },
        { name: 'Advanced arbitrage calculator', included: true },
        { name: 'Unlimited opportunities', included: true },
        { name: 'Real-time odds tracking', included: true },
        { name: 'Advanced statistics & analytics', included: true },
        { name: 'Email & SMS alerts', included: true },
        { name: 'Kelly Criterion optimization', included: true },
        { name: 'Multi-sport coverage', included: true },
        { name: 'Basic API access', included: true, limit: '1000/day' },
        { name: 'Priority email support', included: true },
        { name: 'Advanced risk management', included: false },
        { name: 'White-label solution', included: false }
      ],
      limits: {
        opportunities: 'Unlimited',
        bookmakers: '50+ bookmakers',
        alerts: 'Unlimited',
        apiCalls: '1,000/day'
      }
    },
    {
      id: 'standard',
      name: 'Standard',
      price: billingPeriod === 'month' ? 299 : 2990,
      period: billingPeriod,
      features: [
        { name: 'Everything in Basics', included: true },
        { name: 'Advanced ML predictions', included: true },
        { name: 'Custom risk profiles', included: true },
        { name: 'Advanced API access', included: true, limit: '5,000/day' },
        { name: 'Phone support', included: true },
        { name: 'Advanced reporting', included: true },
        { name: 'Multiple account management', included: true },
        { name: 'Advanced filtering', included: true },
        { name: 'Custom alerts', included: true },
        { name: 'White-label solution', included: false },
        { name: 'Dedicated account manager', included: false }
      ],
      limits: {
        opportunities: 'Unlimited',
        bookmakers: '75+ bookmakers',
        alerts: 'Unlimited',
        apiCalls: '5,000/day'
      }
    },
    {
      id: 'premium',
      name: 'Premium',
      price: billingPeriod === 'month' ? 599 : 5990,
      period: billingPeriod,
      enterprise: true,
      features: [
        { name: 'Everything in Standard', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: 'White-label solution', included: true },
        { name: 'Custom integrations', included: true },
        { name: 'Advanced API access', included: true, limit: '10,000/day' },
        { name: '24/7 priority support', included: true },
        { name: 'SLA guarantee', included: true },
        { name: 'Custom training', included: true },
        { name: 'Enterprise reporting', included: true },
        { name: 'Custom development', included: true },
        { name: 'On-premise deployment', included: true }
      ],
      limits: {
        opportunities: 'Unlimited',
        bookmakers: '100+ bookmakers',
        alerts: 'Unlimited',
        apiCalls: '10,000/day'
      }
    }
  ];

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'free': return <Star className="w-5 h-5" />;
      case 'basics': return <Zap className="w-5 h-5" />;
      case 'standard': return <Crown className="w-5 h-5" />;
      case 'premium': return <Crown className="w-5 h-5" />;
      default: return <Star className="w-5 h-5" />;
    }
  };

  const getPlanColor = (planId: string) => {
    switch (planId) {
      case 'free': return 'border-gray-200';
      case 'basics': return 'border-blue-500 shadow-lg';
      case 'standard': return 'border-green-500 shadow-lg';
      case 'premium': return 'border-purple-500 shadow-lg';
      default: return 'border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Choose Your Plan</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Unlock the full potential of arbitrage trading with our comprehensive platform. 
          Start free and upgrade as you grow.
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setBillingPeriod('month')}
            className={`px-4 py-2 rounded-md transition-all ${
              billingPeriod === 'month' 
                ? 'bg-white shadow-sm text-gray-900' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod('year')}
            className={`px-4 py-2 rounded-md transition-all ${
              billingPeriod === 'year' 
                ? 'bg-white shadow-sm text-gray-900' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Yearly
            <Badge className="ml-2 bg-green-100 text-green-800">Save 17%</Badge>
          </button>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {plans.map((plan) => (
          <Card 
            key={plan.id} 
            className={`relative ${getPlanColor(plan.id)} ${
              plan.popular ? 'ring-2 ring-blue-500' : ''
            } ${
              plan.enterprise ? 'ring-2 ring-purple-500' : ''
            }`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-blue-500 text-white px-4 py-1">
                  Most Popular
                </Badge>
              </div>
            )}

            {/* Enterprise Badge */}
            {plan.enterprise && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-purple-500 text-white px-4 py-1">
                  Enterprise
                </Badge>
              </div>
            )}

            {/* Free Trial Badge */}
            {plan.id === 'basics' && (
              <div className="absolute -top-3 right-4">
                <Badge className="bg-green-500 text-white px-3 py-1 text-xs">
                  7-Day Free Trial
                </Badge>
              </div>
            )}

            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className={`p-3 rounded-full ${
                  plan.id === 'free' ? 'bg-gray-100' :
                  plan.id === 'basics' ? 'bg-blue-100' :
                  plan.id === 'standard' ? 'bg-green-100' :
                  'bg-purple-100'
                }`}>
                  {getPlanIcon(plan.id)}
                </div>
              </div>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <div className="mt-4">
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold">
                    {plan.price === 0 ? 'Free' : `€${plan.price}`}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-gray-500 ml-2">
                      /{billingPeriod}
                    </span>
                  )}
                </div>
                {plan.price > 0 && billingPeriod === 'year' && (
                  <p className="text-sm text-gray-500 mt-1">
                    €{(plan.price / 12).toFixed(0)}/month billed annually
                  </p>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Key Limits */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <h4 className="font-medium text-sm text-gray-700">Plan Limits</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-500">Opportunities:</span>
                    <div className="font-medium">{plan.limits.opportunities}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Bookmakers:</span>
                    <div className="font-medium">{plan.limits.bookmakers}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Alerts:</span>
                    <div className="font-medium">{plan.limits.alerts}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">API Calls:</span>
                    <div className="font-medium">{plan.limits.apiCalls}</div>
                  </div>
                </div>
              </div>

              {/* Features List */}
              <div className="space-y-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {feature.included ? (
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-gray-300 flex-shrink-0" />
                      )}
                    </div>
                    <div className="flex-1">
                      <span className={`text-sm ${
                        feature.included ? 'text-gray-900' : 'text-gray-400'
                      }`}>
                        {feature.name}
                      </span>
                      {feature.limit && (
                        <Badge variant="outline" className="ml-2 text-xs">
                          {feature.limit}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button 
                className={`w-full mt-6 ${
                  plan.id === 'free' ? 'bg-gray-600 hover:bg-gray-700' :
                  plan.id === 'basics' ? 'bg-blue-600 hover:bg-blue-700' :
                  plan.id === 'standard' ? 'bg-green-600 hover:bg-green-700' :
                  'bg-purple-600 hover:bg-purple-700'
                }`}
                size="lg"
              >
                {plan.id === 'free' ? 'Get Started Free' : 
                 plan.id === 'basics' ? 'Start 7-Day Trial' :
                 plan.id === 'standard' ? 'Choose Standard' :
                 'Choose Premium'}
              </Button>

              {/* Additional Info */}
              {plan.id !== 'free' && (
                <p className="text-xs text-gray-500 text-center mt-3">
                  {plan.id === 'basics' ? '7-day free trial • Cancel anytime' :
                   plan.id === 'standard' ? 'Advanced features • Phone support' :
                   'Enterprise features • Dedicated support'}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Can I upgrade or downgrade anytime?</h3>
              <p className="text-gray-600 text-sm">
                Yes, you can change your plan at any time. Upgrades take effect immediately, 
                and downgrades will take effect at the end of your current billing cycle.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-600 text-sm">
                We accept all major credit cards, PayPal, and bank transfers for Enterprise plans. 
                All payments are processed securely through Stripe.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Is there a free trial?</h3>
              <p className="text-gray-600 text-sm">
                Yes! Basics plans include a 7-day free trial. Standard and Premium plans can be trialed 
                with a custom demo. No credit card required for the free plan.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">How accurate are the arbitrage opportunities?</h3>
              <p className="text-gray-600 text-sm">
                Our system monitors 100+ bookmakers in real-time with 99.9% accuracy. 
                All opportunities are verified before being displayed to ensure profitability.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
              <p className="text-gray-600 text-sm">
                We offer a 30-day money-back guarantee for all paid plans. 
                If you're not satisfied, contact support for a full refund.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What kind of support do you provide?</h3>
              <p className="text-gray-600 text-sm">
                Free users get community support, Pro users get priority email support, 
                and Enterprise users get dedicated phone support with SLA guarantees.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Sales */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-8 text-center text-white mt-16">
        <h3 className="text-2xl font-bold mb-4">Need a Custom Solution?</h3>
        <p className="text-lg mb-6 opacity-90">
          Large teams, custom integrations, or specific requirements? 
          Let's discuss a plan that works for you.
        </p>
        <Button variant="secondary" size="lg">
          Contact Sales Team
        </Button>
      </div>
    </div>
  );
}