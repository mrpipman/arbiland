import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Check, 
  X, 
  Crown, 
  Zap, 
  Target,
  Star,
  TrendingUp,
  Shield,
  Headphones,
  BarChart3
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;

interface PlanFeature {
  name: string;
  basics: boolean | string;
  standard: boolean | string;
  premium: boolean | string;
}

interface Plan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  popular?: boolean;
  features: string[];
  limitations?: string[];
  icon: any;
  color: string;
  buttonText: string;
  trialDays: number;
}

export default function Plans() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans: Plan[] = [
    {
      id: 'basics',
      name: 'Basics',
      price: billingCycle === 'monthly' ? 99 : 999,
      originalPrice: billingCycle === 'yearly' ? 1188 : undefined,
      description: 'Essential arbitrage tools for beginners',
      features: [
        'Real-time odds comparison',
        'Basic arbitrage calculator',
        'Up to 50 opportunities/day',
        'Email support',
        '20% referral commission',
        'Mobile app access',
        'Basic analytics dashboard'
      ],
      limitations: [
        'Limited to 3 sports',
        'No live betting alerts',
        'Standard support only'
      ],
      icon: Target,
      color: 'blue',
      buttonText: 'Start Free Trial',
      trialDays: 7
    },
    {
      id: 'standard',
      name: 'Standard',
      price: billingCycle === 'monthly' ? 299 : 2999,
      originalPrice: billingCycle === 'yearly' ? 3588 : undefined,
      description: 'Advanced features for serious traders',
      popular: true,
      features: [
        'All Basics features',
        'Unlimited opportunities',
        'Live betting alerts',
        'Advanced analytics',
        'Custom filters & alerts',
        '15% referral commission',
        'Priority support',
        'API access',
        'Multi-account management',
        'Risk management tools'
      ],
      limitations: [
        'Limited historical data (6 months)',
        'No white-label options'
      ],
      icon: BarChart3,
      color: 'green',
      buttonText: 'Start Free Trial',
      trialDays: 7
    },
    {
      id: 'premium',
      name: 'Premium',
      price: billingCycle === 'monthly' ? 599 : 5999,
      originalPrice: billingCycle === 'yearly' ? 7188 : undefined,
      description: 'Professional-grade tools for maximum profit',
      features: [
        'All Standard features',
        'ML predictions & insights',
        'Advanced portfolio tracking',
        'Unlimited historical data',
        'White-label solutions',
        '10% referral commission',
        'Dedicated account manager',
        'Custom integrations',
        'Advanced API limits',
        'Real-time notifications',
        'Custom reporting',
        'Priority feature requests'
      ],
      icon: Crown,
      color: 'purple',
      buttonText: 'Start Free Trial',
      trialDays: 7
    }
  ];

  const featureComparison: PlanFeature[] = [
    {
      name: 'Opportunities per day',
      basics: '50',
      standard: 'Unlimited',
      premium: 'Unlimited'
    },
    {
      name: 'Sports coverage',
      basics: '3 sports',
      standard: 'All sports',
      premium: 'All sports'
    },
    {
      name: 'Live betting alerts',
      basics: false,
      standard: true,
      premium: true
    },
    {
      name: 'Advanced analytics',
      basics: false,
      standard: true,
      premium: true
    },
    {
      name: 'API access',
      basics: false,
      standard: 'Basic',
      premium: 'Advanced'
    },
    {
      name: 'ML predictions',
      basics: false,
      standard: false,
      premium: true
    },
    {
      name: 'Portfolio tracking',
      basics: 'Basic',
      standard: 'Advanced',
      premium: 'Professional'
    },
    {
      name: 'Historical data',
      basics: '1 month',
      standard: '6 months',
      premium: 'Unlimited'
    },
    {
      name: 'Support level',
      basics: 'Email',
      standard: 'Priority',
      premium: 'Dedicated manager'
    },
    {
      name: 'Referral commission',
      basics: '20%',
      standard: '15%',
      premium: '10%'
    }
  ];

  const getDiscountPercentage = (monthly: number, yearly: number) => {
    const monthlyTotal = monthly * 12;
    const discount = ((monthlyTotal - yearly) / monthlyTotal) * 100;
    return Math.round(discount);
  };

  const renderFeatureValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-green-400" />
      ) : (
        <X className="w-5 h-5 text-gray-500" />
      );
    }
    return <span className="text-white text-sm">{value}</span>;
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">Choose Your Plan</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Start with a 7-day free trial. No credit card required. Cancel anytime.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <span className={`text-sm ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                billingCycle === 'yearly' ? 'bg-[#00d4aa]' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-400'}`}>
              Yearly
            </span>
            {billingCycle === 'yearly' && (
              <Badge className="bg-green-500/20 text-green-400 border-green-500/20">
                Save up to 20%
              </Badge>
            )}
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const IconComponent = plan.icon;
            return (
              <Card
                key={plan.id}
                className={`relative bg-white/5 border rounded-xl shadow-lg backdrop-blur-sm transition-all hover:bg-white/10 ${
                  plan.popular 
                    ? 'border-[#00d4aa] ring-2 ring-[#00d4aa]/50' 
                    : 'border-white/10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-[#00d4aa] text-white px-4 py-1">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-full bg-${plan.color}-500/20`}>
                      <IconComponent className={`w-8 h-8 text-${plan.color}-400`} />
                    </div>
                  </div>
                  
                  <CardTitle className="text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </CardTitle>
                  
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-center space-x-2">
                      <span className="text-4xl font-bold text-white">
                        {formatCurrency(plan.price)}
                      </span>
                      <span className="text-gray-400">
                        /{billingCycle === 'monthly' ? 'month' : 'year'}
                      </span>
                    </div>
                    
                    {plan.originalPrice && (
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-gray-500 line-through text-sm">
                          {formatCurrency(plan.originalPrice)}
                        </span>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/20">
                          Save {getDiscountPercentage(plan.price * 12 / (billingCycle === 'yearly' ? 1 : 12), plan.price)}%
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-gray-300 text-sm mt-4">
                    {plan.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-6">
                  <Button
                    className={`w-full py-3 font-semibold transition-all ${
                      plan.popular
                        ? 'bg-[#00d4aa] hover:bg-[#00c199] text-white'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                    }`}
                  >
                    {plan.buttonText}
                  </Button>

                  <div className="text-center">
                    <p className="text-sm text-gray-400">
                      {plan.trialDays}-day free trial • No credit card required
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-white text-sm">What's included:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.limitations && plan.limitations.length > 0 && (
                      <div className="pt-3 border-t border-white/10">
                        <h4 className="font-semibold text-gray-400 text-sm mb-2">Limitations:</h4>
                        <ul className="space-y-1">
                          {plan.limitations.map((limitation, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <X className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-400 text-sm">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Compare All Features
          </h2>
          
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-6 px-6 text-white font-semibold">
                      Features
                    </th>
                    <th className="text-center py-6 px-6 text-white font-semibold">
                      Basics
                    </th>
                    <th className="text-center py-6 px-6 text-white font-semibold relative">
                      Standard
                      <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-[#00d4aa] text-white text-xs">
                        Popular
                      </Badge>
                    </th>
                    <th className="text-center py-6 px-6 text-white font-semibold">
                      Premium
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {featureComparison.map((feature, index) => (
                    <tr key={index} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-4 px-6 text-gray-300">
                        {feature.name}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {renderFeatureValue(feature.basics)}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {renderFeatureValue(feature.standard)}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {renderFeatureValue(feature.premium)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3">
                  How does the free trial work?
                </h3>
                <p className="text-gray-300 text-sm">
                  All plans include a 7-day free trial with full access to features. No credit card required to start. You can cancel anytime during the trial period.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3">
                  Can I change plans later?
                </h3>
                <p className="text-gray-300 text-sm">
                  Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate the billing accordingly.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3">
                  What payment methods do you accept?
                </h3>
                <p className="text-gray-300 text-sm">
                  We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through Stripe.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-3">
                  Is there a money-back guarantee?
                </h3>
                <p className="text-gray-300 text-sm">
                  Yes, we offer a 30-day money-back guarantee. If you're not satisfied with our service, contact support for a full refund.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-[#00d4aa]/20 to-blue-500/20 border border-[#00d4aa]/20 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Start Winning?
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                Join thousands of profitable arbitrage traders using ArbiBoard
              </p>
              <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white px-8 py-3 text-lg">
                Start Your Free Trial Today
              </Button>
              <p className="text-sm text-gray-400 mt-4">
                No credit card required • Cancel anytime • 7-day free trial
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}