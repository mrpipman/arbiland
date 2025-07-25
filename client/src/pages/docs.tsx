import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTranslation } from 'react-i18next';
import { 
  Book, 
  Code, 
  Play, 
  Copy, 
  ExternalLink,
  Download,
  Settings,
  Key,
  Zap,
  Shield
} from 'lucide-react';

function SwaggerPlayground() {
  const [apiKey, setApiKey] = useState('');
  const [selectedEndpoint, setSelectedEndpoint] = useState('opportunities');

  const endpoints = [
    {
      method: 'GET',
      path: '/api/opportunities',
      description: 'Get live arbitrage opportunities',
      params: ['limit', 'sport', 'minProfit']
    },
    {
      method: 'GET',
      path: '/api/bookmakers',
      description: 'List all bookmakers',
      params: ['limit', 'page', 'search', 'country']
    },
    {
      method: 'POST',
      path: '/api/matcher/calculate',
      description: 'Calculate Dutch betting stakes',
      params: ['market', 'bankroll', 'commission', 'slippage']
    },
    {
      method: 'POST',
      path: '/api/predict-probability',
      description: 'Get ML probability predictions',
      params: ['eventIds']
    }
  ];

  const handleTryEndpoint = () => {
    // In a real implementation, this would make an actual API call
    console.log('Testing endpoint:', selectedEndpoint, 'with API key:', apiKey);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Play className="w-5 h-5 mr-2" />
          API Playground
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="apiKey">API Key</Label>
          <div className="flex space-x-2 mt-1">
            <Input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key"
              className="font-mono"
            />
            <Button variant="outline" size="sm">
              <Key className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div>
          <Label htmlFor="endpoint">Select Endpoint</Label>
          <Select value={selectedEndpoint} onValueChange={setSelectedEndpoint}>
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {endpoints.map((endpoint) => (
                <SelectItem key={endpoint.path} value={endpoint.path}>
                  <div className="flex items-center space-x-2">
                    <Badge variant={endpoint.method === 'GET' ? 'secondary' : 'default'}>
                      {endpoint.method}
                    </Badge>
                    <span>{endpoint.path}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="bg-surface-50 p-4 rounded-lg font-mono text-sm">
          <div className="text-gray-600 mb-2">Request Example:</div>
          <pre className="text-gray-900">
{`curl -X GET "${window.location.origin}${selectedEndpoint}" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
          </pre>
        </div>

        <Button onClick={handleTryEndpoint} disabled={!apiKey}>
          <Play className="w-4 h-4 mr-2" />
          Try It Out
        </Button>
      </CardContent>
    </Card>
  );
}

function CodeExamples() {
  const [language, setLanguage] = useState('javascript');

  const examples = {
    javascript: `
// Install the SDK
npm install @arbiboard/sdk

// Initialize client
import { ArbiBoard } from '@arbiboard/sdk';

const client = new ArbiBoard({
  apiKey: 'your-api-key-here'
});

// Get live opportunities
const opportunities = await client.opportunities.list({
  limit: 10,
  sport: 'football',
  minProfit: 2.0
});

// Calculate Dutch stakes
const stakes = await client.matcher.calculate({
  market: 'match_winner',
  bankroll: 1000,
  commission: 1.0
});

console.log('Opportunities:', opportunities);
console.log('Stakes:', stakes);`,
    
    python: `
# Install the SDK
pip install arbiboard-sdk

# Initialize client
from arbiboard import ArbiBoard

client = ArbiBoard(api_key='your-api-key-here')

# Get live opportunities
opportunities = client.opportunities.list(
    limit=10,
    sport='football',
    min_profit=2.0
)

# Calculate Dutch stakes
stakes = client.matcher.calculate(
    market='match_winner',
    bankroll=1000,
    commission=1.0
)

print('Opportunities:', opportunities)
print('Stakes:', stakes)`,

    curl: `
# Get live opportunities
curl -X GET "https://api.arbiboard.com/opportunities" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "limit": 10,
    "sport": "football",
    "minProfit": 2.0
  }'

# Calculate Dutch stakes
curl -X POST "https://api.arbiboard.com/matcher/calculate" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "market": "match_winner",
    "bankroll": 1000,
    "commission": 1.0
  }'`
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Code className="w-5 h-5 mr-2" />
            Code Examples
          </CardTitle>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="javascript">JavaScript</SelectItem>
              <SelectItem value="python">Python</SelectItem>
              <SelectItem value="curl">cURL</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{examples[language as keyof typeof examples]}</code>
          </pre>
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-200"
            onClick={() => copyToClipboard(examples[language as keyof typeof examples])}
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function QuickStart() {
  const steps = [
    {
      title: 'Get Your API Key',
      description: 'Sign up for an account and generate your API key from the settings page.',
      icon: Key
    },
    {
      title: 'Install SDK',
      description: 'Install our JavaScript or Python SDK for easy integration.',
      icon: Download
    },
    {
      title: 'Make Your First Call',
      description: 'Fetch live arbitrage opportunities to start building your application.',
      icon: Zap
    },
    {
      title: 'Handle Authentication',
      description: 'Implement proper error handling and rate limiting in your application.',
      icon: Shield
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Start Guide</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                <step.icon className="w-4 h-4 text-primary-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-1">
                  {index + 1}. {step.title}
                </h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-primary-50 rounded-lg">
          <h4 className="font-medium text-primary-900 mb-2">Need Help?</h4>
          <p className="text-sm text-primary-800 mb-3">
            Join our developer community or contact our support team.
          </p>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              Discord
            </Button>
            <Button variant="outline" size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              Support
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function APIReference() {
  const endpoints = [
    {
      method: 'GET',
      path: '/api/opportunities',
      description: 'Retrieve live arbitrage opportunities',
      parameters: [
        { name: 'limit', type: 'integer', description: 'Number of results (max 100)' },
        { name: 'sport', type: 'string', description: 'Filter by sport name' },
        { name: 'minProfit', type: 'number', description: 'Minimum profit percentage' }
      ]
    },
    {
      method: 'GET',
      path: '/api/bookmakers',
      description: 'List all available bookmakers',
      parameters: [
        { name: 'limit', type: 'integer', description: 'Number of results (max 100)' },
        { name: 'page', type: 'integer', description: 'Page number' },
        { name: 'search', type: 'string', description: 'Search by name' },
        { name: 'country', type: 'string', description: 'Filter by country code' }
      ]
    },
    {
      method: 'POST',
      path: '/api/matcher/calculate',
      description: 'Calculate optimal Dutch betting stakes',
      parameters: [
        { name: 'market', type: 'string', description: 'Betting market type' },
        { name: 'bankroll', type: 'number', description: 'Total amount to bet' },
        { name: 'commission', type: 'number', description: 'Commission percentage' },
        { name: 'slippage', type: 'number', description: 'Expected slippage percentage' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {endpoints.map((endpoint, index) => (
        <Card key={index}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Badge variant={endpoint.method === 'GET' ? 'secondary' : 'default'}>
                  {endpoint.method}
                </Badge>
                <code className="text-sm">{endpoint.path}</code>
              </div>
            </div>
            <p className="text-sm text-gray-600">{endpoint.description}</p>
          </CardHeader>
          <CardContent>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Parameters</h4>
              <div className="space-y-2">
                {endpoint.parameters.map((param, paramIndex) => (
                  <div key={paramIndex} className="flex items-start space-x-3 text-sm">
                    <code className="bg-surface-100 px-2 py-1 rounded">{param.name}</code>
                    <Badge variant="outline" className="text-xs">{param.type}</Badge>
                    <span className="text-gray-600">{param.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function DocsPage() {
  const { t } = useTranslation();

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">API Documentation</h1>
        <p className="text-gray-600">
          Comprehensive guide to integrating with the ArbiBoard API for arbitrage betting data and tools.
        </p>
      </div>

      <Tabs defaultValue="quickstart" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="quickstart">Quick Start</TabsTrigger>
          <TabsTrigger value="playground">Playground</TabsTrigger>
          <TabsTrigger value="examples">Examples</TabsTrigger>
          <TabsTrigger value="reference">Reference</TabsTrigger>
        </TabsList>

        <TabsContent value="quickstart">
          <QuickStart />
        </TabsContent>

        <TabsContent value="playground">
          <SwaggerPlayground />
        </TabsContent>

        <TabsContent value="examples">
          <CodeExamples />
        </TabsContent>

        <TabsContent value="reference">
          <APIReference />
        </TabsContent>
      </Tabs>

      {/* SDK Downloads */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Download className="w-5 h-5 mr-2" />
            SDK Downloads
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-900">JavaScript SDK</h3>
                <Badge>v2.1.0</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                TypeScript-first SDK for Node.js and browser applications.
              </p>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  npm install
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  GitHub
                </Button>
              </div>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-900">Python SDK</h3>
                <Badge>v1.8.2</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Full-featured Python library with async support and type hints.
              </p>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  pip install
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  PyPI
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rate Limits */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Rate Limits & Authentication</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-primary-600 mb-2">1,000</div>
              <div className="text-sm text-gray-600">Requests/hour</div>
              <div className="text-xs text-gray-500 mt-1">Free tier limit</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-success-600 mb-2">10,000</div>
              <div className="text-sm text-gray-600">Requests/hour</div>
              <div className="text-xs text-gray-500 mt-1">Pro tier limit</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-warning-600 mb-2">∞</div>
              <div className="text-sm text-gray-600">Custom limits</div>
              <div className="text-xs text-gray-500 mt-1">Enterprise tier</div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-surface-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Authentication</h4>
            <p className="text-sm text-gray-600 mb-3">
              Include your API key in the Authorization header of every request:
            </p>
            <code className="bg-gray-900 text-gray-100 px-3 py-2 rounded text-sm block">
              Authorization: Bearer your-api-key-here
            </code>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
