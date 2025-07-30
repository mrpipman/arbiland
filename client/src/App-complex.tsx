import { useState, useEffect } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Router, Route, Switch } from 'wouter'

// Simple auth hook
function useAuth() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setUser({
        id: '1',
        email: 'demo@arbiboard.com',
        plan: 'premium',
        role: 'user'
      })
      setLoading(false)
    }, 100)
  }, [])

  return { user, loading, login: () => {}, logout: () => setUser(null) }
}

// Landing Page Component
function Landing() {
  const { user } = useAuth()
  
  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-8">
            ArbiBoard
          </h1>
          <p className="text-xl mb-12 text-gray-300">
            Professional Sports Betting Arbitrage Platform
          </p>
          
          <div className="bg-[#0a0e27] p-8 rounded-lg shadow-xl mb-12">
            <h2 className="text-3xl font-bold mb-6">Choose Your Plan</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Basics Plan */}
              <div className="bg-[#0B193D] border border-[#00d4aa] rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-4">Basics</h3>
                <div className="text-4xl font-bold mb-4 text-[#00d4aa]">€99<span className="text-lg">/month</span></div>
                <ul className="text-left space-y-2 mb-6">
                  <li>✓ Basic arbitrage opportunities</li>
                  <li>✓ Up to 100 bookmakers</li>
                  <li>✓ Real-time odds monitoring</li>
                  <li>✓ Basic analytics</li>
                </ul>
                <button className="w-full bg-[#00d4aa] text-black py-3 rounded font-bold hover:bg-green-400">
                  Start 7-Day Free Trial
                </button>
              </div>

              {/* Standard Plan */}
              <div className="bg-[#0B193D] border-2 border-[#00d4aa] rounded-lg p-6 transform scale-105">
                <div className="bg-[#00d4aa] text-black px-3 py-1 rounded text-sm font-bold mb-4 inline-block">
                  MOST POPULAR
                </div>
                <h3 className="text-2xl font-bold mb-4">Standard</h3>
                <div className="text-4xl font-bold mb-4 text-[#00d4aa]">€299<span className="text-lg">/month</span></div>
                <ul className="text-left space-y-2 mb-6">
                  <li>✓ Advanced arbitrage detection</li>
                  <li>✓ All 400+ bookmakers</li>
                  <li>✓ ML prediction models</li>
                  <li>✓ Advanced analytics & reports</li>
                  <li>✓ Portfolio management</li>
                </ul>
                <button className="w-full bg-[#00d4aa] text-black py-3 rounded font-bold hover:bg-green-400">
                  Start 7-Day Free Trial
                </button>
              </div>

              {/* Premium Plan */}
              <div className="bg-[#0B193D] border border-[#00d4aa] rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-4">Premium</h3>
                <div className="text-4xl font-bold mb-4 text-[#00d4aa]">€599<span className="text-lg">/month</span></div>
                <ul className="text-left space-y-2 mb-6">
                  <li>✓ Everything in Standard</li>
                  <li>✓ Automated bet execution</li>
                  <li>✓ White-label solutions</li>
                  <li>✓ Custom integrations</li>
                  <li>✓ Priority support</li>
                </ul>
                <button className="w-full bg-[#00d4aa] text-black py-3 rounded font-bold hover:bg-green-400">
                  Start 7-Day Free Trial
                </button>
              </div>
            </div>
          </div>

          {user && (
            <div className="bg-[#0a0e27] p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Welcome back, {user.email}!</h3>
              <a href="/dashboard" className="bg-[#00d4aa] text-black px-6 py-3 rounded font-bold hover:bg-green-400">
                Go to Dashboard
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Dashboard Component 
function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8">Strategic Command Center</h1>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#0a0e27] p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Total Profit</h3>
            <div className="text-3xl font-bold text-[#00d4aa]">€12,750</div>
            <div className="text-sm text-gray-400">+15.2% this month</div>
          </div>
          
          <div className="bg-[#0a0e27] p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Active Opportunities</h3>
            <div className="text-3xl font-bold text-[#00d4aa]">47</div>
            <div className="text-sm text-gray-400">Live across 12 sports</div>
          </div>
          
          <div className="bg-[#0a0e27] p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Success Rate</h3>
            <div className="text-3xl font-bold text-[#00d4aa]">94.8%</div>
            <div className="text-sm text-gray-400">Last 30 days</div>
          </div>
        </div>

        <div className="bg-[#0a0e27] p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Recent Opportunities</h2>
          <div className="space-y-4">
            <div className="border border-gray-700 p-4 rounded">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold">Manchester United vs Liverpool</h4>
                  <p className="text-sm text-gray-400">Premier League • Football</p>
                </div>
                <div className="text-right">
                  <div className="text-[#00d4aa] font-bold">2.3% ROI</div>
                  <div className="text-sm">€100 stake</div>
                </div>
              </div>
            </div>
            
            <div className="border border-gray-700 p-4 rounded">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold">Lakers vs Warriors</h4>
                  <p className="text-sm text-gray-400">NBA • Basketball</p>
                </div>
                <div className="text-right">
                  <div className="text-[#00d4aa] font-bold">1.8% ROI</div>
                  <div className="text-sm">€150 stake</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Simple Error Boundary
function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
})

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <Switch>
            <Route path="/" component={Landing} />
            <Route path="/dashboard" component={Dashboard} />
            <Route>
              <div className="min-h-screen bg-[#0B193D] text-white flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
                  <a href="/" className="text-[#00d4aa] hover:underline">Return to Home</a>
                </div>
              </div>
            </Route>
          </Switch>
        </Router>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}