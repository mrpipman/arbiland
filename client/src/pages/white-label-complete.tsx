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

        {/* Main Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="customization" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Customization
            </TabsTrigger>
            <TabsTrigger value="pricing" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Pricing
            </TabsTrigger>
            <TabsTrigger value="demo" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Live Demo
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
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
          </TabsContent>

          <TabsContent value="customization" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Brand Customization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-white text-sm font-medium block mb-2">Company Name:</label>
                    <Input
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="bg-white/5 border-white/10 text-white"
                      placeholder="Enter your company name"
                    />
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium block mb-2">Primary Color:</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-10 h-10 rounded border border-white/10"
                      />
                      <Input
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="bg-white/5 border-white/10 text-white flex-1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-white text-sm font-medium block mb-2">Theme:</label>
                    <div className="grid grid-cols-2 gap-2">
                      {themes.map((theme) => (
                        <button
                          key={theme.id}
                          onClick={() => setSelectedTheme(theme.id)}
                          className={`p-3 rounded-lg border text-sm ${
                            selectedTheme === theme.id
                              ? 'border-[#00d4aa] bg-[#00d4aa]/20'
                              : 'border-white/10 bg-white/5'
                          }`}
                        >
                          <div className={`w-full h-8 rounded mb-2 ${theme.preview}`}></div>
                          <span className="text-white">{theme.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Eye className="w-5 h-5 mr-2" />
                    Live Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-6 h-6 rounded"
                          style={{ backgroundColor: primaryColor }}
                        ></div>
                        <span className="text-white font-medium">{companyName}</span>
                      </div>
                      <Badge 
                        className="text-white"
                        style={{ backgroundColor: primaryColor }}
                      >
                        Live
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="h-3 bg-white/10 rounded"></div>
                      <div className="h-3 bg-white/10 rounded w-3/4"></div>
                      <div className="h-3 bg-white/10 rounded w-1/2"></div>
                    </div>

                    <div className="mt-4 flex space-x-2">
                      <Button 
                        size="sm"
                        style={{ backgroundColor: primaryColor }}
                        className="text-white"
                      >
                        Primary Action
                      </Button>
                      <Button size="sm" variant="outline" className="border-white/20 text-white">
                        Secondary
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6">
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
          </TabsContent>

          <TabsContent value="demo" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Interactive Demo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-white/5 rounded-lg p-8 border border-white/10 text-center">
                  <Monitor className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Live Demo Environment</h3>
                  <p className="text-gray-300 mb-6">
                    Experience the full white-label solution with your custom branding in a live environment.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                      Launch Demo
                    </Button>
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                      Schedule Call
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}