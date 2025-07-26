import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Play, Filter, Search, Bell, Settings, BarChart3, Calculator, TrendingUp, Zap, Crown, Globe, Clock } from 'lucide-react';
import { Link } from 'wouter';

// OddsJam Color Scheme
const oddsjamColors = {
  // Primary dark navy background
  background: '#0a0e27',
  // Secondary surface color (cards, panels)
  surface: '#1a1f3a',
  // Accent bright green/cyan
  accent: '#00d4aa',
  // Text colors
  textPrimary: '#ffffff',
  textSecondary: '#a8b2d1',
  textMuted: '#6b7280',
  // Status colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  // Card borders
  border: '#2d3748'
};

export default function OddsJamPreview() {
  const [activeTab, setActiveTab] = useState('arbitrage');

  return (
    <div 
      className="min-h-screen text-white"
      style={{ backgroundColor: oddsjamColors.background }}
    >
      {/* Header */}
      <header 
        className="border-b p-4"
        style={{ backgroundColor: oddsjamColors.surface, borderColor: oddsjamColors.border }}
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-white hover:bg-gray-700">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Torna alla piattaforma
              </Button>
            </Link>
            <div className="flex items-center space-x-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: oddsjamColors.accent }}
              >
                <TrendingUp className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">ArbiBoard</h1>
                <p className="text-sm" style={{ color: oddsjamColors.textSecondary }}>
                  OddsJam Design Preview
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" style={{ borderColor: oddsjamColors.accent, color: oddsjamColors.accent }}>
              Login
            </Button>
            <Button size="sm" style={{ backgroundColor: oddsjamColors.accent }} className="text-black font-semibold">
              Free Trial
            </Button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <div className="flex">
        <aside 
          className="w-64 h-screen border-r p-4"
          style={{ backgroundColor: oddsjamColors.surface, borderColor: oddsjamColors.border }}
        >
          <nav className="space-y-2">
            {[
              { name: 'Dashboard', icon: BarChart3, active: false },
              { name: 'Arbitrage Bets', icon: TrendingUp, active: true, badge: '47' },
              { name: 'Positive EV', icon: Zap, active: false },
              { name: 'Middle Bets', icon: Calculator, active: false },
              { name: 'Low Hold', icon: Settings, active: false },
              { name: 'Parlay Builder', icon: Crown, active: false },
              { name: 'Promo Finder', icon: Globe, active: false, badge: 'NEW' },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                  item.active ? 'text-white' : 'hover:bg-gray-700'
                }`}
                style={{ 
                  backgroundColor: item.active ? oddsjamColors.accent : 'transparent',
                  color: item.active ? '#000' : oddsjamColors.textPrimary
                }}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </div>
                {item.badge && (
                  <Badge 
                    variant="secondary" 
                    className="text-xs"
                    style={{ 
                      backgroundColor: item.active ? '#000' : oddsjamColors.accent,
                      color: item.active ? oddsjamColors.accent : '#000'
                    }}
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Arbitrage Bets</h1>
                <p style={{ color: oddsjamColors.textSecondary }}>
                  Risk-free betting opportunities with guaranteed profit
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <Button size="sm" style={{ backgroundColor: oddsjamColors.accent }} className="text-black">
                  <Play className="w-4 h-4 mr-2" />
                  Play
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Live Opportunities', value: '47', change: '+12%', color: oddsjamColors.success },
                { label: 'Avg ROI', value: '2.8%', change: '+0.3%', color: oddsjamColors.accent },
                { label: 'Today Profit', value: '€1,247', change: '+€89', color: oddsjamColors.success },
                { label: 'Active Books', value: '23', change: '+2', color: oddsjamColors.warning }
              ].map((stat, index) => (
                <Card key={index} style={{ backgroundColor: oddsjamColors.surface, borderColor: oddsjamColors.border }}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm" style={{ color: oddsjamColors.textSecondary }}>{stat.label}</p>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                      </div>
                      <Badge style={{ backgroundColor: stat.color, color: '#000' }}>
                        {stat.change}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Betting Tables */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4" style={{ backgroundColor: oddsjamColors.surface }}>
                <TabsTrigger value="arbitrage" className="data-[state=active]:bg-accent">Pre-match</TabsTrigger>
                <TabsTrigger value="live" className="data-[state=active]:bg-accent">Live (in-play)</TabsTrigger>
                <TabsTrigger value="hidden" className="data-[state=active]:bg-accent">Hidden Bets</TabsTrigger>
              </TabsList>

              <TabsContent value="arbitrage">
                <Card style={{ backgroundColor: oddsjamColors.surface, borderColor: oddsjamColors.border }}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Arbitrage Opportunities</CardTitle>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Search className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Bell className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        {
                          percent: '2.8%',
                          event: 'Chicago Cubs vs New York Mets',
                          market: 'Run Line',
                          books: ['PrizePicks', 'BetMGM'],
                          odds: ['+122', '-119'],
                          profit: '$1.03'
                        },
                        {
                          percent: '2.1%',
                          event: 'Philadelphia Phillies vs Los Angeles Angels',
                          market: '1st Inning Total Runs',
                          books: ['FanDuel', 'DraftKings'],
                          odds: ['+100', '-118'],
                          profit: '$0.58'
                        },
                        {
                          percent: '1.9%',
                          event: 'Tampa Bay Rays vs Milwaukee Brewers',
                          market: 'Player Hits',
                          books: ['Caesars', 'bet365'],
                          odds: ['+195', '-142'],
                          profit: '$0.43'
                        }
                      ].map((bet, index) => (
                        <div 
                          key={index}
                          className="flex items-center justify-between p-4 rounded-lg border"
                          style={{ backgroundColor: oddsjamColors.background, borderColor: oddsjamColors.border }}
                        >
                          <div className="flex items-center space-x-4">
                            <div 
                              className="px-3 py-1 rounded font-bold text-sm"
                              style={{ backgroundColor: oddsjamColors.success, color: '#000' }}
                            >
                              {bet.percent}
                            </div>
                            <div>
                              <p className="font-semibold text-white">{bet.event}</p>
                              <p className="text-sm" style={{ color: oddsjamColors.textSecondary }}>
                                {bet.market}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <div className="flex space-x-2">
                                {bet.books.map((book, i) => (
                                  <Badge key={i} variant="outline" className="text-xs">
                                    {book}
                                  </Badge>
                                ))}
                              </div>
                              <div className="flex space-x-2 mt-1">
                                {bet.odds.map((odd, i) => (
                                  <span key={i} className="font-mono text-sm text-white">
                                    {odd}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-white">{bet.profit}</p>
                              <Button 
                                size="sm"
                                style={{ backgroundColor: oddsjamColors.accent }}
                                className="text-black font-semibold mt-1"
                              >
                                BET
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Pricing Preview Section */}
            <Card style={{ backgroundColor: oddsjamColors.surface, borderColor: oddsjamColors.border }}>
              <CardHeader>
                <CardTitle className="text-center text-white text-3xl">
                  ArbiBoard turns bettors into investors.
                </CardTitle>
                <CardDescription className="text-center text-xl" style={{ color: oddsjamColors.accent }}>
                  Unlock the power of data-driven betting.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                  {[
                    {
                      name: 'BASICS',
                      price: '€99',
                      description: 'Learn the ropes of data-driven betting',
                      features: ['Arbitrage opportunities', 'Basic analytics', 'Email support', '7-day free trial']
                    },
                    {
                      name: 'STANDARD',
                      price: '€299',
                      popular: true,
                      description: 'Save time and profit more with advanced tools',
                      features: ['Everything in Basics', 'ML Predictions', 'Real-time alerts', 'Priority support', 'API access']
                    },
                    {
                      name: 'PREMIUM',
                      price: '€599',
                      description: 'Professional tools for serious traders',
                      features: ['Everything in Standard', 'White-label solution', 'Custom integrations', 'Dedicated manager', 'Advanced analytics']
                    }
                  ].map((plan, index) => (
                    <Card 
                      key={index}
                      className={`relative ${plan.popular ? 'ring-2' : ''}`}
                      style={{ 
                        backgroundColor: oddsjamColors.background,
                        borderColor: plan.popular ? oddsjamColors.accent : oddsjamColors.border
                      }}
                    >
                      {plan.popular && (
                        <Badge 
                          className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                          style={{ backgroundColor: oddsjamColors.accent, color: '#000' }}
                        >
                          MOST POPULAR
                        </Badge>
                      )}
                      <CardHeader>
                        <CardTitle className="text-white">{plan.name}</CardTitle>
                        <div className="text-3xl font-bold text-white">
                          {plan.price}<span className="text-lg font-normal" style={{ color: oddsjamColors.textSecondary }}>/month</span>
                        </div>
                        <CardDescription style={{ color: oddsjamColors.textSecondary }}>
                          {plan.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <Button 
                          className="w-full mb-4 font-semibold"
                          style={{ backgroundColor: oddsjamColors.accent, color: '#000' }}
                        >
                          Start your 7 day FREE trial
                        </Button>
                        <ul className="space-y-2">
                          {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-center text-sm text-white">
                              <div 
                                className="w-2 h-2 rounded-full mr-3"
                                style={{ backgroundColor: oddsjamColors.success }}
                              />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>
        </main>
      </div>
    </div>
  );
}