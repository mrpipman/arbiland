import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTranslation } from 'react-i18next';
import { 
  Code, 
  ExternalLink, 
  Key, 
  Zap, 
  Shield,
  Clock,
  CheckCircle
} from 'lucide-react';

export default function ApiDocumentation() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header Card */}
      <Card className="mb-6 bg-white/5 border-white/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-white flex items-center gap-3">
                <Code className="w-8 h-8 text-[#00d4aa]" />
                API Documentation
              </CardTitle>
              <p className="text-gray-300 mt-2">
                Integrate ArbiBoard's powerful arbitrage detection into your applications
              </p>
            </div>
            <Badge className="bg-[#00d4aa] text-white">Standard Plan</Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Documentation */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-white/5 border-white/10">
              <TabsTrigger value="overview" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
                Overview
              </TabsTrigger>
              <TabsTrigger value="endpoints" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
                Endpoints
              </TabsTrigger>
              <TabsTrigger value="examples" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
                Examples
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">ArbiBoard API v1.0</CardTitle>
                  <p className="text-gray-300">
                    Real-time arbitrage opportunities, bookmaker data, and ML predictions
                  </p>
                </CardHeader>
                <CardContent className="text-white space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-[#00d4aa]" />
                      <span>Real-time data updates</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-[#00d4aa]" />
                      <span>Secure authentication</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-[#00d4aa]" />
                      <span>Sub-100ms response times</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#00d4aa]" />
                      <span>99.9% uptime SLA</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="endpoints">
              <div className="space-y-4">
                {[
                  {
                    method: 'GET',
                    endpoint: '/api/opportunities',
                    description: 'Get live arbitrage opportunities',
                    params: 'sport, min_roi, bookmakers'
                  },
                  {
                    method: 'GET', 
                    endpoint: '/api/bookmakers',
                    description: 'Get bookmaker list and status',
                    params: 'region, status, categories'
                  },
                  {
                    method: 'POST',
                    endpoint: '/api/predictions',
                    description: 'Get ML probability predictions',
                    params: 'event_id, model_type'
                  }
                ].map((api, index) => (
                  <Card key={index} className="bg-white/5 border-white/10">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge className={api.method === 'GET' ? 'bg-green-500' : 'bg-blue-500'}>
                            {api.method}
                          </Badge>
                          <code className="text-[#00d4aa] font-mono">{api.endpoint}</code>
                        </div>
                        <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                          Try it
                        </Button>
                      </div>
                      <p className="text-gray-300 mt-2">{api.description}</p>
                      <p className="text-sm text-gray-400 mt-1">Parameters: {api.params}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="examples">
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Code Examples</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-black/20 rounded-lg p-4 border border-white/10">
                    <pre className="text-[#00d4aa] font-mono text-sm overflow-x-auto">
{`// Get arbitrage opportunities
const response = await fetch('/api/opportunities', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});

const opportunities = await response.json();
console.log(opportunities);`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Key className="w-5 h-5 text-[#00d4aa]" />
                API Key
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-black/20 p-3 rounded border border-white/10">
                  <code className="text-gray-300 font-mono text-sm">sk_test_***************</code>
                </div>
                <Button className="w-full bg-[#00d4aa] hover:bg-[#00c199] text-white">
                  Generate New Key
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Rate Limits</CardTitle>
            </CardHeader>
            <CardContent className="text-white space-y-2">
              <div className="flex justify-between">
                <span>Requests/minute:</span>
                <span className="text-[#00d4aa]">1000</span>
              </div>
              <div className="flex justify-between">
                <span>Requests/day:</span>
                <span className="text-[#00d4aa]">50,000</span>
              </div>
              <div className="flex justify-between">
                <span>Concurrent:</span>
                <span className="text-[#00d4aa]">10</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Support</CardTitle>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20">
                <ExternalLink className="w-4 h-4 mr-2" />
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}