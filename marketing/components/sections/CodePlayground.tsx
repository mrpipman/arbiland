'use client';

import { useState } from 'react';

export function CodePlayground() {
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/v1/surebets');
  const [apiKey, setApiKey] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const endpoints = [
    {
      path: '/api/v1/surebets',
      method: 'GET',
      description: 'Get arbitrage opportunities',
      params: { sport: 'football', minProfit: 2.5 }
    },
    {
      path: '/api/v1/odds',
      method: 'GET', 
      description: 'Get live odds',
      params: { bookmaker: 'bet365', market: '1x2' }
    },
    {
      path: '/api/v1/calculations',
      method: 'POST',
      description: 'Calculate stakes',
      params: { bankroll: 1000, opportunities: [] }
    }
  ];

  const handleTest = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockResponse = {
        success: true,
        data: [
          {
            id: 1,
            match: "Manchester United vs Liverpool",
            sport: "football",
            profit: 3.2,
            bookmakers: ["Bet365", "William Hill", "Pinnacle"]
          }
        ],
        meta: {
          count: 1,
          processing_time: "45ms"
        }
      };
      
      setResponse(JSON.stringify(mockResponse, null, 2));
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Interactive <span className="text-yellow-400">Code Playground</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Test ArbiBoard APIs directly in your browser. No installation required. 
            Perfect for exploring endpoints and understanding response formats.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Request Panel */}
            <div className="bg-slate-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-yellow-400">API Request</h3>
              
              {/* Endpoint Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Endpoint</label>
                <select 
                  value={selectedEndpoint}
                  onChange={(e) => setSelectedEndpoint(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white"
                >
                  {endpoints.map((endpoint) => (
                    <option key={endpoint.path} value={endpoint.path}>
                      {endpoint.method} {endpoint.path} - {endpoint.description}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* API Key */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">API Key</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter your API key"
                  className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400"
                />
                <p className="text-xs text-slate-400 mt-1">
                  Don't have an API key? <a href="/developers/signup" className="text-yellow-400 hover:underline">Sign up for free</a>
                </p>
              </div>
              
              {/* Parameters */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Parameters</label>
                <div className="bg-slate-900 rounded p-4">
                  <pre className="text-sm text-green-400">
                    {JSON.stringify(endpoints.find(e => e.path === selectedEndpoint)?.params || {}, null, 2)}
                  </pre>
                </div>
              </div>
              
              {/* Test Button */}
              <button
                onClick={handleTest}
                disabled={loading || !apiKey}
                className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-slate-600 text-black font-medium py-3 rounded transition-colors"
              >
                {loading ? 'Testing...' : 'Test API Call'}
              </button>
              
              {/* cURL Example */}
              <div className="mt-6">
                <label className="block text-sm font-medium mb-2">cURL Example</label>
                <div className="bg-slate-950 rounded p-4 text-xs">
                  <pre className="text-green-400">
{`curl -X GET \\
  'https://api.arbiboard.com${selectedEndpoint}' \\
  -H 'Authorization: Bearer your-api-key' \\
  -H 'Content-Type: application/json'`}
                  </pre>
                </div>
              </div>
            </div>
            
            {/* Response Panel */}
            <div className="bg-slate-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-green-400">API Response</h3>
              
              <div className="bg-slate-950 rounded p-4 h-96 overflow-y-auto">
                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full"></div>
                  </div>
                ) : response ? (
                  <pre className="text-sm text-green-400 whitespace-pre-wrap">
                    {response}
                  </pre>
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-400">
                    Click "Test API Call" to see response
                  </div>
                )}
              </div>
              
              {response && (
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => navigator.clipboard.writeText(response)}
                    className="text-sm px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded transition-colors"
                  >
                    Copy Response
                  </button>
                  <button
                    onClick={() => setResponse('')}
                    className="text-sm px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded transition-colors"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Integration Examples */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center mb-8">Integration Examples</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-800 rounded-lg p-6">
                <h4 className="font-bold mb-3 text-blue-400">React Integration</h4>
                <div className="bg-slate-950 rounded p-3 text-xs">
                  <pre className="text-green-400">
{`const { data, loading } = useQuery({
  queryKey: ['surebets'],
  queryFn: () => arbiboard.surebets.list()
});`}
                  </pre>
                </div>
                <a href="/developers/examples/react" className="text-blue-400 text-sm hover:underline mt-2 inline-block">
                  View Full Example →
                </a>
              </div>
              
              <div className="bg-slate-800 rounded-lg p-6">
                <h4 className="font-bold mb-3 text-purple-400">Node.js Backend</h4>
                <div className="bg-slate-950 rounded p-3 text-xs">
                  <pre className="text-green-400">
{`app.get('/surebets', async (req, res) => {
  const data = await arbiboard.surebets.list();
  res.json(data);
});`}
                  </pre>
                </div>
                <a href="/developers/examples/nodejs" className="text-purple-400 text-sm hover:underline mt-2 inline-block">
                  View Full Example →
                </a>
              </div>
              
              <div className="bg-slate-800 rounded-lg p-6">
                <h4 className="font-bold mb-3 text-yellow-400">Python Script</h4>
                <div className="bg-slate-950 rounded p-3 text-xs">
                  <pre className="text-green-400">
{`for bet in client.surebets.list():
    if bet.profit > 3.0:
        print(f"Alert: {bet.match}")`}
                  </pre>
                </div>
                <a href="/developers/examples/python" className="text-yellow-400 text-sm hover:underline mt-2 inline-block">
                  View Full Example →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
