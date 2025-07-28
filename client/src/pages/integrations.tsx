import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plug, 
  Code, 
  Key,
  Globe,
  Webhook,
  Database,
  Smartphone,
  Cloud
} from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  description: string;
  category: string;
  status: 'active' | 'inactive' | 'pending';
  icon: any;
  color: string;
  features: string[];
}

export default function Integrations() {
  const [activeCategory, setActiveCategory] = useState('all');

  const integrations: Integration[] = [
    {
      id: 'api',
      name: 'REST API',
      description: 'Complete REST API access for custom integrations',
      category: 'api',
      status: 'active',
      icon: Code,
      color: 'blue',
      features: ['Real-time odds', 'Bet placement', 'Account management', 'Webhooks']
    },
    {
      id: 'webhook',
      name: 'Webhooks',
      description: 'Real-time event notifications for your applications',
      category: 'api',
      status: 'active',
      icon: Webhook,
      color: 'green',
      features: ['Bet updates', 'Account events', 'Opportunity alerts', 'Custom filters']
    },
    {
      id: 'mobile',
      name: 'Mobile SDK',
      description: 'Native mobile integration for iOS and Android',
      category: 'mobile',
      status: 'active',
      icon: Smartphone,
      color: 'purple',
      features: ['Native UI components', 'Push notifications', 'Offline support', 'Biometric auth']
    },
    {
      id: 'zapier',
      name: 'Zapier',
      description: 'Connect with 5000+ apps through Zapier automation',
      category: 'automation',
      status: 'pending',
      icon: Plug,
      color: 'orange',
      features: ['Automated workflows', 'No-code integration', 'Triggers & actions', 'Multi-step zaps']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Integrations', count: integrations.length },
    { id: 'api', name: 'API & Webhooks', count: integrations.filter(i => i.category === 'api').length },
    { id: 'mobile', name: 'Mobile', count: integrations.filter(i => i.category === 'mobile').length },
    { id: 'automation', name: 'Automation', count: integrations.filter(i => i.category === 'automation').length }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 border-green-400';
      case 'pending': return 'text-yellow-400 border-yellow-400';
      case 'inactive': return 'text-red-400 border-red-400';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  const filteredIntegrations = activeCategory === 'all' 
    ? integrations 
    : integrations.filter(i => i.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Plug className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Integrations</CardTitle>
                  <p className="text-gray-300">API access • Third-party connections • Custom workflows</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-blue-400 text-blue-400">
                  <Globe className="w-3 h-3 mr-1" />
                  API READY
                </Badge>
                <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                  <Key className="w-4 h-4 mr-2" />
                  Generate API Key
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Category Filter */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeCategory === category.id
                      ? 'bg-[#00d4aa] text-white'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIntegrations.map((integration) => {
            const IconComponent = integration.icon;
            return (
              <Card key={integration.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg bg-${integration.color}-500/20`}>
                        <IconComponent className={`w-6 h-6 text-${integration.color}-400`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg text-white">{integration.name}</CardTitle>
                      </div>
                    </div>
                    <Badge variant="outline" className={getStatusColor(integration.status)}>
                      {integration.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm">{integration.description}</p>
                  
                  <div>
                    <h4 className="text-white font-medium text-sm mb-2">Features:</h4>
                    <ul className="space-y-1">
                      {integration.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-[#00d4aa] rounded-full"></div>
                          <span className="text-gray-400 text-xs">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    {integration.status === 'active' ? (
                      <Button className="w-full bg-[#00d4aa] hover:bg-[#00c199] text-white">
                        Configure
                      </Button>
                    ) : integration.status === 'pending' ? (
                      <Button variant="outline" className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400/10">
                        Coming Soon
                      </Button>
                    ) : (
                      <Button variant="outline" className="w-full border-gray-400 text-gray-400" disabled>
                        Unavailable
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}