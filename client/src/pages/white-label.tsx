import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Palette, 
  Code, 
  Download,
  Settings,
  Eye,
  Smartphone,
  Monitor,
  Globe
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;

export default function WhiteLabel() {
  const [selectedTheme, setSelectedTheme] = useState('dark');
  const [companyName, setCompanyName] = useState('Your Company');
  const [primaryColor, setPrimaryColor] = useState('#00d4aa');

  const themes = [
    { id: 'dark', name: 'Dark Theme', preview: 'bg-gray-900 text-white' },
    { id: 'light', name: 'Light Theme', preview: 'bg-white text-gray-900' },
    { id: 'blue', name: 'Ocean Blue', preview: 'bg-blue-900 text-blue-100' },
    { id: 'green', name: 'Forest Green', preview: 'bg-green-900 text-green-100' }
  ];

  const features = [
    'Complete white-label solution',
    'Custom branding and colors',
    'Your domain integration',
    'API access and documentation',
    'Mobile app customization',
    'Priority support and onboarding'
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: 2999,
      features: ['Up to 100 users', 'Basic customization', 'Email support'],
      popular: false
    },
    {
      name: 'Professional',
      price: 5999,
      features: ['Up to 500 users', 'Full customization', 'Priority support', 'Custom domain'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 9999,
      features: ['Unlimited users', 'Source code access', 'Dedicated support', 'Custom integrations'],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Palette className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">White Label Solution</CardTitle>
                  <p className="text-gray-300">Custom branding • Full customization • Enterprise deployment</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-purple-400 text-purple-400">
                  <Code className="w-3 h-3 mr-1" />
                  ENTERPRISE
                </Badge>
                <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                  Request Demo
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">What's Included</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#00d4aa] rounded-full"></div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Key Benefits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Globe className="w-5 h-5 text-[#00d4aa] mt-0.5" />
                  <div>
                    <h4 className="text-white font-medium">Global Deployment</h4>
                    <p className="text-gray-400 text-sm">Deploy on your infrastructure worldwide</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Smartphone className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="text-white font-medium">Mobile Ready</h4>
                    <p className="text-gray-400 text-sm">Native iOS and Android applications</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Code className="w-5 h-5 text-yellow-400 mt-0.5" />
                  <div>
                    <h4 className="text-white font-medium">Full API Access</h4>
                    <p className="text-gray-400 text-sm">Complete API documentation and SDKs</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingTiers.map((tier) => (
            <Card 
              key={tier.name}
              className={`relative bg-white/5 border rounded-xl shadow-lg backdrop-blur-sm ${
                tier.popular ? 'border-[#00d4aa] ring-2 ring-[#00d4aa]/50' : 'border-white/10'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-[#00d4aa] text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="text-xl font-bold text-white mb-2">
                  {tier.name}
                </CardTitle>
                <div className="text-3xl font-bold text-white">
                  {formatCurrency(tier.price)}
                  <span className="text-gray-400 text-sm">/month</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[#00d4aa] rounded-full"></div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${
                    tier.popular
                      ? 'bg-[#00d4aa] hover:bg-[#00c199] text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}