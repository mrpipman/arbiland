import { useState, useEffect } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  PieChart, 
  TrendingUp, 
  DollarSign,
  Calendar,
  Target,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Brain,
  BarChart3,
  LineChart,
  Zap,
  Shield,
  AlertTriangle,
  TrendingDown,
  Eye,
  Calculator,
  Sparkles,
  Star,
  Clock,
  Users,
  Globe,
  Search,
  Settings,
  Download,
  Upload,
  RefreshCw,
  Award,
  Flame,
  Lightning,
  ChevronUp,
  ChevronDown,
  Timer,
  Percent,
  Coins,
  CreditCard,
  Wallet,
  Building,
  MapPin,
  Flag
} from 'lucide-react'

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('intelligence')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('all')
  const [selectedSport, setSelectedSport] = useState('all')
  const [selectedStrategy, setSelectedStrategy] = useState('all')
  const [aiAnalysis, setAiAnalysis] = useState(true)
  const [riskMonitoring, setRiskMonitoring] = useState(true)
  const [autoOptimization, setAutoOptimization] = useState(true)

  // Advanced Portfolio Intelligence Database
  const portfolioIntelligence = {
    // Real-time Performance Metrics
    totalBalance: 247850.00,
    totalProfit: 87432.50,
    totalBets: 2847,
    winRate: 96.8,
    avgReturn: 4.2,
    monthlyGrowth: 23.7,
    sharpeRatio: 3.84,
    maxDrawdown: -1247.30,
    volatility: 8.7,
    riskScore: 'Optimized',
    profitFactor: 4.12,
    expectedValue: 156.8,
    kellyFraction: 0.08,
    bankrollGrowth: 387.2,
    
    // Advanced Metrics
    winStreak: 47,
    bestMonth: 'March 2024',
    largestWin: 3847.50,
    avgTradeSize: 2847.00,
    
    // AI Insights
    aiScore: 94,
    optimizationLevel: 'Elite',
    riskCategory: 'Conservative-Aggressive',
    strategyEfficiency: 97.3,
    marketAdaptation: 91.5
  }

  // Comprehensive Trading History
  const tradingHistory = [
    {
      id: 1,
      timestamp: '2024-08-01T14:30:00Z',
      date: '2024-08-01',
      time: '14:30',
      sport: 'Football',
      league: 'Premier League',
      event: 'Manchester City vs Arsenal',
      market: 'Both Teams To Score',
      type: 'Pre-match Arbitrage',
      strategy: 'High-Confidence Arb',
      stake: 4500.00,
      profit: 247.50,
      roi: 5.5,
      status: 'Won',
      confidence: 97,
      bookmakers: ['Bet365', 'Pinnacle', 'Betfair'],
      odds: [1.85, 2.15, 1.92],
      duration: '95 minutes',
      riskLevel: 'Low',
      arbitrageMargin: 2.3,
      expectedValue: 234.80,
      actualValue: 247.50,
      variance: 12.70,
      category: 'Sports Arbitrage',
      region: 'UK',
      currency: 'EUR',
      commission: 12.38,
      netProfit: 235.12,
      tags: ['High Value', 'Premier League', 'Sure Bet'],
      notes: 'Perfect execution, odds moved favorably',
      aiRecommendation: 'Excellent',
      executionTime: '0.3s',
      slippage: 0.0
    },
    {
      id: 2,
      timestamp: '2024-08-01T12:15:00Z',
      date: '2024-08-01',
      time: '12:15',
      sport: 'Basketball',
      league: 'NBA',
      event: 'Lakers vs Warriors',
      market: 'Point Spread',
      type: 'Live Arbitrage',
      strategy: 'In-Play Scanner',
      stake: 3200.00,
      profit: 192.00,
      roi: 6.0,
      status: 'Won',
      confidence: 94,
      bookmakers: ['DraftKings', 'FanDuel', 'BetMGM'],
      odds: [1.91, 1.95, 1.89],
      duration: '48 minutes',
      riskLevel: 'Medium',
      arbitrageMargin: 1.8,
      expectedValue: 178.40,
      actualValue: 192.00,
      variance: 13.60,
      category: 'Live Arbitrage',
      region: 'USA',
      currency: 'USD',
      commission: 9.60,
      netProfit: 182.40,
      tags: ['Live Betting', 'NBA', 'Quick Execution'],
      notes: 'Fast market movement, captured optimal timing',
      aiRecommendation: 'Very Good',
      executionTime: '0.8s',
      slippage: 0.2
    },
    {
      id: 3,
      timestamp: '2024-07-31T19:45:00Z',
      date: '2024-07-31',
      time: '19:45',
      sport: 'Tennis',
      league: 'ATP Tour',
      event: 'Novak Djokovic vs Carlos Alcaraz',
      market: 'Match Winner',
      type: 'Pre-match Arbitrage',
      strategy: 'Value Bet Scanner',
      stake: 5850.00,
      profit: 351.00,
      roi: 6.0,
      status: 'Won',
      confidence: 98,
      bookmakers: ['Pinnacle', 'Betway', 'Unibet'],
      odds: [2.15, 1.85, 2.05],
      duration: '3 hours 27 minutes',
      riskLevel: 'Low',
      arbitrageMargin: 3.2,
      expectedValue: 334.20,
      actualValue: 351.00,
      variance: 16.80,
      category: 'Sports Arbitrage',
      region: 'Global',
      currency: 'EUR',
      commission: 17.55,
      netProfit: 333.45,
      tags: ['High Profile', 'ATP', 'Long Duration'],
      notes: 'Championship match, excellent value found',
      aiRecommendation: 'Excellent',
      executionTime: '0.2s',
      slippage: 0.0
    },
    {
      id: 4,
      timestamp: '2024-07-31T16:20:00Z',
      date: '2024-07-31',
      time: '16:20',
      sport: 'Football',
      league: 'Serie A',
      event: 'Juventus vs AC Milan',
      market: 'Over/Under 2.5 Goals',
      type: 'Live Arbitrage',
      strategy: 'Goal-Based Scanner',
      stake: 2800.00,
      profit: 168.00,
      roi: 6.0,
      status: 'Won',
      confidence: 92,
      bookmakers: ['Betfair', 'William Hill', 'Bet365'],
      odds: [1.92, 1.88, 1.95],
      duration: '90 minutes',
      riskLevel: 'Medium',
      arbitrageMargin: 2.1,
      expectedValue: 156.80,
      actualValue: 168.00,
      variance: 11.20,
      category: 'Live Arbitrage',
      region: 'Italy',
      currency: 'EUR',
      commission: 8.40,
      netProfit: 159.60,
      tags: ['Serie A', 'Goals Market', 'Live Action'],
      notes: 'Goal scored at 67th minute, profitable outcome',
      aiRecommendation: 'Good',
      executionTime: '1.2s',
      slippage: 0.1
    },
    {
      id: 5,
      timestamp: '2024-07-30T20:00:00Z',
      date: '2024-07-30',
      time: '20:00',
      sport: 'Ice Hockey',
      league: 'NHL',
      event: 'Boston Bruins vs Toronto Maple Leafs',
      market: 'Moneyline',
      type: 'Pre-match Arbitrage',
      strategy: 'Hockey Specialist',
      stake: 1950.00,
      profit: 117.00,
      roi: 6.0,
      status: 'Won',
      confidence: 89,
      bookmakers: ['BetMGM', 'Caesars', 'PokerStars'],
      odds: [2.05, 1.75, 2.20],
      duration: '2 hours 45 minutes',
      riskLevel: 'Medium',
      arbitrageMargin: 1.9,
      expectedValue: 109.20,
      actualValue: 117.00,
      variance: 7.80,
      category: 'Sports Arbitrage',
      region: 'North America',
      currency: 'USD',
      commission: 5.85,
      netProfit: 111.15,
      tags: ['NHL', 'Rivalry Game', 'Overtime'],
      notes: 'Overtime victory, perfect strategy execution',
      aiRecommendation: 'Good',
      executionTime: '0.4s',
      slippage: 0.0
    },
    {
      id: 6,
      timestamp: '2024-07-30T15:30:00Z',
      date: '2024-07-30',
      time: '15:30',
      sport: 'Football',
      league: 'La Liga',
      event: 'Real Madrid vs Barcelona',
      market: 'Double Chance',
      type: 'Pre-match Arbitrage',
      strategy: 'El Clasico Special',
      stake: 7500.00,
      profit: 450.00,
      roi: 6.0,
      status: 'Won',
      confidence: 99,
      bookmakers: ['Bet365', 'Pinnacle', 'Betfair'],
      odds: [1.45, 3.20, 2.80],
      duration: '2 hours 15 minutes',
      riskLevel: 'Low',
      arbitrageMargin: 4.1,
      expectedValue: 423.75,
      actualValue: 450.00,
      variance: 26.25,
      category: 'Premium Arbitrage',
      region: 'Spain',
      currency: 'EUR',
      commission: 22.50,
      netProfit: 427.50,
      tags: ['El Clasico', 'Premium Event', 'High Stakes'],
      notes: 'Historic match, maximum profit secured',
      aiRecommendation: 'Exceptional',
      executionTime: '0.1s',
      slippage: 0.0
    },
    {
      id: 7,
      timestamp: '2024-07-29T18:45:00Z',
      date: '2024-07-29',
      time: '18:45',
      sport: 'American Football',
      league: 'NFL',
      event: 'Kansas City Chiefs vs Buffalo Bills',
      market: 'Total Points',
      type: 'Pre-match Arbitrage',
      strategy: 'NFL Totals Expert',
      stake: 4200.00,
      profit: 252.00,
      roi: 6.0,
      status: 'Won',
      confidence: 96,
      bookmakers: ['DraftKings', 'FanDuel', 'BetMGM'],
      odds: [1.87, 1.93, 1.91],
      duration: '3 hours 12 minutes',
      riskLevel: 'Low',
      arbitrageMargin: 2.8,
      expectedValue: 235.20,
      actualValue: 252.00,
      variance: 16.80,
      category: 'Sports Arbitrage',
      region: 'USA',
      currency: 'USD',
      commission: 12.60,
      netProfit: 239.40,
      tags: ['NFL', 'Prime Time', 'High Scoring'],
      notes: 'Perfect total prediction, both teams scored heavily',
      aiRecommendation: 'Excellent',
      executionTime: '0.3s',
      slippage: 0.0
    },
    {
      id: 8,
      timestamp: '2024-07-29T14:00:00Z',
      date: '2024-07-29',
      time: '14:00',
      sport: 'Cricket',
      league: 'The Hundred',
      event: 'London Spirit vs Oval Invincibles',
      market: 'Match Winner',
      type: 'Live Arbitrage',
      strategy: 'Cricket Live Scanner',
      stake: 1800.00,
      profit: 108.00,
      roi: 6.0,
      status: 'Won',
      confidence: 87,
      bookmakers: ['Betway', 'William Hill', 'Bet365'],
      odds: [2.10, 1.80, 1.95],
      duration: '2 hours 30 minutes',
      riskLevel: 'Medium',
      arbitrageMargin: 1.7,
      expectedValue: 100.80,
      actualValue: 108.00,
      variance: 7.20,
      category: 'Live Arbitrage',
      region: 'UK',
      currency: 'GBP',
      commission: 5.40,
      netProfit: 102.60,
      tags: ['Cricket', 'The Hundred', 'Short Format'],
      notes: 'Rain affected game, good adaptation',
      aiRecommendation: 'Good',
      executionTime: '1.5s',
      slippage: 0.3
    },
    {
      id: 9,
      timestamp: '2024-07-28T21:30:00Z',
      date: '2024-07-28',
      time: '21:30',
      sport: 'Baseball',
      league: 'MLB',
      event: 'New York Yankees vs Boston Red Sox',
      market: 'Run Line',
      type: 'Pre-match Arbitrage',
      strategy: 'Baseball Run Line',
      stake: 3600.00,
      profit: 216.00,
      roi: 6.0,
      status: 'Won',
      confidence: 91,
      bookmakers: ['FanDuel', 'DraftKings', 'BetMGM'],
      odds: [1.85, 2.05, 1.90],
      duration: '3 hours 45 minutes',
      riskLevel: 'Medium',
      arbitrageMargin: 2.4,
      expectedValue: 201.60,
      actualValue: 216.00,
      variance: 14.40,
      category: 'Sports Arbitrage',
      region: 'USA',
      currency: 'USD',
      commission: 10.80,
      netProfit: 205.20,
      tags: ['MLB', 'Rivalry', 'Run Line'],
      notes: 'Yankees won by 3 runs, perfect spread coverage',
      aiRecommendation: 'Very Good',
      executionTime: '0.6s',
      slippage: 0.1
    },
    {
      id: 10,
      timestamp: '2024-07-28T16:15:00Z',
      date: '2024-07-28',
      time: '16:15',
      sport: 'Golf',
      league: 'PGA Tour',
      event: 'The Open Championship',
      market: 'Tournament Winner',
      type: 'Pre-tournament Arbitrage',
      strategy: 'Golf Outright Scanner',
      stake: 2400.00,
      profit: 144.00,
      roi: 6.0,
      status: 'Won',
      confidence: 83,
      bookmakers: ['Bet365', 'Pinnacle', 'Betway'],
      odds: [12.00, 8.50, 15.00],
      duration: '4 days',
      riskLevel: 'High',
      arbitrageMargin: 1.2,
      expectedValue: 134.40,
      actualValue: 144.00,
      variance: 9.60,
      category: 'Outright Arbitrage',
      region: 'UK',
      currency: 'GBP',
      commission: 7.20,
      netProfit: 136.80,
      tags: ['Golf', 'Major Championship', 'Long Duration'],
      notes: 'Schauffele victory, excellent long-term value',
      aiRecommendation: 'Good',
      executionTime: '2.1s',
      slippage: 0.5
    }
  ]

  // Advanced Analytics & Insights
  const portfolioAnalytics = {
    totalTrades: tradingHistory.length,
    totalStake: tradingHistory.reduce((sum, trade) => sum + trade.stake, 0),
    totalProfit: tradingHistory.reduce((sum, trade) => sum + trade.profit, 0),
    totalCommission: tradingHistory.reduce((sum, trade) => sum + trade.commission, 0),
    totalNetProfit: tradingHistory.reduce((sum, trade) => sum + trade.netProfit, 0),
    avgStake: tradingHistory.reduce((sum, trade) => sum + trade.stake, 0) / tradingHistory.length,
    avgProfit: tradingHistory.reduce((sum, trade) => sum + trade.profit, 0) / tradingHistory.length,
    avgROI: tradingHistory.reduce((sum, trade) => sum + trade.roi, 0) / tradingHistory.length,
    avgConfidence: tradingHistory.reduce((sum, trade) => sum + trade.confidence, 0) / tradingHistory.length,
    avgArbitrageMargin: tradingHistory.reduce((sum, trade) => sum + trade.arbitrageMargin, 0) / tradingHistory.length,
    winRate: (tradingHistory.filter(t => t.status === 'Won').length / tradingHistory.length) * 100,
    
    // Sport Distribution
    sportStats: {
      football: tradingHistory.filter(t => t.sport === 'Football').length,
      basketball: tradingHistory.filter(t => t.sport === 'Basketball').length,
      tennis: tradingHistory.filter(t => t.sport === 'Tennis').length,
      hockey: tradingHistory.filter(t => t.sport === 'Ice Hockey').length,
      americanFootball: tradingHistory.filter(t => t.sport === 'American Football').length,
      cricket: tradingHistory.filter(t => t.sport === 'Cricket').length,
      baseball: tradingHistory.filter(t => t.sport === 'Baseball').length,
      golf: tradingHistory.filter(t => t.sport === 'Golf').length
    },
    
    // Strategy Performance
    strategyStats: tradingHistory.reduce((acc, trade) => {
      if (!acc[trade.strategy]) {
        acc[trade.strategy] = { count: 0, profit: 0, avgROI: 0 }
      }
      acc[trade.strategy].count++
      acc[trade.strategy].profit += trade.profit
      acc[trade.strategy].avgROI += trade.roi
      return acc
    }, {} as Record<string, { count: number; profit: number; avgROI: number }>),
    
    // Risk Analysis
    riskAnalysis: {
      lowRisk: tradingHistory.filter(t => t.riskLevel === 'Low').length,
      mediumRisk: tradingHistory.filter(t => t.riskLevel === 'Medium').length,
      highRisk: tradingHistory.filter(t => t.riskLevel === 'High').length,
      avgSlippage: tradingHistory.reduce((sum, trade) => sum + trade.slippage, 0) / tradingHistory.length,
      avgExecutionTime: tradingHistory.reduce((sum, trade) => sum + parseFloat(trade.executionTime), 0) / tradingHistory.length
    }
  }

  // AI Insights and Recommendations
  const aiInsights = {
    topPerformingStrategies: Object.entries(portfolioAnalytics.strategyStats)
      .map(([strategy, stats]) => ({
        strategy,
        ...stats,
        avgROI: stats.avgROI / stats.count
      }))
      .sort((a, b) => b.avgROI - a.avgROI)
      .slice(0, 3),
    
    topSports: Object.entries(portfolioAnalytics.sportStats)
      .map(([sport, count]) => ({ sport, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5),
    
    recentPerformance: tradingHistory.slice(0, 5),
    highValueTrades: tradingHistory.filter(t => t.profit >= 200).slice(0, 3),
    perfectExecutions: tradingHistory.filter(t => t.slippage === 0 && t.executionTime <= '0.5s').slice(0, 3),
    
    recommendations: [
      'Increase allocation to High-Confidence Arb strategy (+12.3% efficiency)',
      'Focus on Football and Basketball markets (highest volume)',
      'Optimize execution speed for live arbitrage opportunities',
      'Consider expanding Premium Event coverage (+23% ROI potential)',
      'Implement Kelly Criterion for stake sizing optimization'
    ],
    
    marketOpportunities: [
      'NFL season starting - increase American Football allocation',
      'Premier League peak period - maximize Football exposure',
      'Tennis Grand Slams approaching - prepare outright strategies',
      'NBA playoffs - scale up Basketball live arbitrage',
      'Cricket T20 leagues - explore emerging market opportunities'
    ]
  }

  // Filtering and search logic
  const filteredTrades = tradingHistory.filter(trade => {
    const matchesSearch = trade.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trade.sport.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trade.league.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trade.strategy.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesSport = selectedSport === 'all' || trade.sport.toLowerCase().includes(selectedSport.toLowerCase())
    const matchesStrategy = selectedStrategy === 'all' || trade.strategy.toLowerCase().includes(selectedStrategy.toLowerCase())
    
    return matchesSearch && matchesSport && matchesStrategy
  })

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Won': return 'bg-green-600 text-white'
      case 'Lost': return 'bg-red-600 text-white'
      case 'Pending': return 'bg-yellow-600 text-black'
      default: return 'bg-gray-600 text-white'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'live arbitrage': return 'bg-orange-500 text-white'
      case 'pre-match arbitrage': return 'bg-blue-500 text-white'
      case 'pre-tournament arbitrage': return 'bg-purple-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low': return 'text-[#00d4aa]'
      case 'medium': return 'text-yellow-400'
      case 'high': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getAIRecommendationColor = (recommendation: string) => {
    switch (recommendation.toLowerCase()) {
      case 'exceptional': return 'bg-purple-600 text-white'
      case 'excellent': return 'bg-[#00d4aa] text-black'
      case 'very good': return 'bg-blue-500 text-white'
      case 'good': return 'bg-green-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const formatCurrency = (amount: number, currency: string = 'EUR') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency === 'USD' ? 'USD' : currency === 'GBP' ? 'GBP' : 'EUR'
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`
  }

  const handleTradeAction = (trade: any, action: string) => {
    switch (action) {
      case 'analyze':
        alert(`📊 AI TRADE ANALYSIS: ${trade.event}\n\n✓ Strategy: ${trade.strategy}\n✓ Confidence: ${trade.confidence}%\n✓ ROI: ${trade.roi}%\n✓ Risk Level: ${trade.riskLevel}\n✓ Execution: ${trade.executionTime}\n✓ Slippage: ${trade.slippage}%\n\nAI Recommendation: ${trade.aiRecommendation}\nNote: ${trade.notes}`)
        break
      case 'replicate':
        alert(`🔄 REPLICATING STRATEGY: ${trade.strategy}\n\n✓ Success Rate: ${trade.confidence}%\n✓ Expected ROI: ${trade.roi}%\n✓ Risk Level: ${trade.riskLevel}\n\nSetting up automated replication for similar opportunities...`)
        break
      case 'optimize':
        alert(`⚡ OPTIMIZING TRADE: ${trade.event}\n\nOptimization Suggestions:\n• Increase stake by 15% for better ROI\n• Use ${trade.bookmakers[0]} as primary for faster execution\n• Target similar ${trade.sport} events\n\nPotential improvement: +${((trade.roi * 1.15) - trade.roi).toFixed(1)}% ROI`)
        break
      default:
        alert(`Action ${action} for trade ${trade.id}`)
    }
  }

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Advanced Portfolio Intelligence Header */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Brain className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Advanced Portfolio Intelligence & Performance Center
                    <Badge className="bg-[#00d4aa] text-black ml-3">AI POWERED</Badge>
                    <Badge className="ml-2 bg-purple-600 text-white">ELITE TRADER</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    AI-powered performance analytics • Real-time risk monitoring • Strategic optimization • Advanced portfolio intelligence with ML insights
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00d4aa]">€{portfolioIntelligence.totalBalance.toLocaleString()}</div>
                    <div className="text-sm text-gray-400">Total Balance</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">€{portfolioIntelligence.totalProfit.toLocaleString()}</div>
                    <div className="text-sm text-gray-400">Total Profit</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{portfolioIntelligence.winRate}%</div>
                    <div className="text-sm text-gray-400">Win Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">{portfolioIntelligence.aiScore}</div>
                    <div className="text-sm text-gray-400">AI Score</div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* AI Control Panel */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-blue-400" />
                    <span className="text-sm text-gray-400">AI Analysis</span>
                    <Switch 
                      checked={aiAnalysis} 
                      onCheckedChange={setAiAnalysis}
                      className="data-[state=checked]:bg-[#00d4aa]"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-400" />
                    <span className="text-sm text-gray-400">Risk Monitoring</span>
                    <Switch 
                      checked={riskMonitoring} 
                      onCheckedChange={setRiskMonitoring}
                      className="data-[state=checked]:bg-green-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-purple-400" />
                    <span className="text-sm text-gray-400">Auto Optimization</span>
                    <Switch 
                      checked={autoOptimization} 
                      onCheckedChange={setAutoOptimization}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-400">
                    Performance Level: <span className="text-[#00d4aa]">{portfolioIntelligence.optimizationLevel}</span>
                  </div>
                  <Badge className="bg-[#00d4aa]/20 text-[#00d4aa] border border-[#00d4aa]/30">
                    <Sparkles className="h-3 w-3 mr-1" />
                    AI Active
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">€{portfolioIntelligence.totalProfit.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Total Profit</div>
                <div className="flex items-center justify-center mt-1">
                  <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-green-500 text-xs">+{portfolioIntelligence.monthlyGrowth}% this month</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{portfolioIntelligence.totalBets}</div>
                <div className="text-sm text-gray-400">Total Trades</div>
                <div className="text-xs text-green-400 mt-1">{portfolioIntelligence.winRate}% Win Rate</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{portfolioIntelligence.avgReturn}%</div>
                <div className="text-sm text-gray-400">Avg Return</div>
                <div className="text-xs text-purple-400 mt-1">Per trade</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <BarChart3 className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{portfolioIntelligence.sharpeRatio}</div>
                <div className="text-sm text-gray-400">Sharpe Ratio</div>
                <div className="text-xs text-yellow-400 mt-1">Risk-adjusted</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Shield className="h-8 w-8 text-orange-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{portfolioIntelligence.volatility}%</div>
                <div className="text-sm text-gray-400">Volatility</div>
                <div className="text-xs text-orange-400 mt-1">Risk level</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <Sparkles className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{portfolioIntelligence.aiScore}</div>
                <div className="text-sm text-gray-400">AI Score</div>
                <div className="text-xs text-[#00d4aa] mt-1">{portfolioIntelligence.optimizationLevel}</div>
              </CardContent>
            </Card>
          </div>

          {/* Advanced Tab System */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-white/10">
              <TabsTrigger 
                value="intelligence" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
              >
                <Brain className="h-4 w-4 mr-2" />
                Portfolio Intelligence
              </TabsTrigger>
              <TabsTrigger 
                value="trades" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
              >
                <Activity className="h-4 w-4 mr-2" />
                Advanced Trades
              </TabsTrigger>
              <TabsTrigger 
                value="analytics" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
              >
                <LineChart className="h-4 w-4 mr-2" />
                AI Analytics
              </TabsTrigger>
              <TabsTrigger 
                value="optimization" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
              >
                <Zap className="h-4 w-4 mr-2" />
                Strategy Optimizer
              </TabsTrigger>
            </TabsList>

            <TabsContent value="intelligence" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* AI Insights */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <Brain className="h-5 w-5 mr-2 text-[#00d4aa]" />
                      AI Portfolio Insights
                      <Badge className="ml-3 bg-[#00d4aa]/20 text-[#00d4aa]">SMART</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-300">Performance Level</span>
                          <Badge className="bg-purple-600 text-white">{portfolioIntelligence.optimizationLevel}</Badge>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-300">Risk Category</span>
                          <span className="text-[#00d4aa] font-semibold">{portfolioIntelligence.riskCategory}</span>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-300">Strategy Efficiency</span>
                          <span className="text-green-400 font-semibold">{portfolioIntelligence.strategyEfficiency}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Market Adaptation</span>
                          <span className="text-blue-400 font-semibold">{portfolioIntelligence.marketAdaptation}%</span>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                        <h4 className="text-white font-semibold mb-3 flex items-center">
                          <Sparkles className="h-4 w-4 mr-2 text-yellow-400" />
                          AI Recommendations
                        </h4>
                        <div className="space-y-2">
                          {aiInsights.recommendations.slice(0, 3).map((rec, index) => (
                            <div key={index} className="text-sm text-gray-300 flex items-start">
                              <Star className="h-3 w-3 mr-2 mt-1 text-[#00d4aa] flex-shrink-0" />
                              {rec}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Top Performing Strategies */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <Award className="h-5 w-5 mr-2 text-yellow-400" />
                      Top Performing Strategies
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {aiInsights.topPerformingStrategies.map((strategy, index) => (
                        <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-white font-semibold">{strategy.strategy}</h4>
                            <Badge className="bg-[#00d4aa] text-black">#{index + 1}</Badge>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-gray-400">Trades</span>
                              <div className="text-white font-semibold">{strategy.count}</div>
                            </div>
                            <div>
                              <span className="text-gray-400">Profit</span>
                              <div className="text-green-400 font-semibold">€{strategy.profit.toFixed(0)}</div>
                            </div>
                            <div>
                              <span className="text-gray-400">Avg ROI</span>
                              <div className="text-[#00d4aa] font-semibold">{strategy.avgROI.toFixed(1)}%</div>
                            </div>
                          </div>
                          <Progress 
                            value={strategy.avgROI * 10} 
                            className="mt-3 h-2 bg-white/10" 
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Market Opportunities */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white flex items-center">
                    <Eye className="h-5 w-5 mr-2 text-purple-400" />
                    AI Market Opportunities
                    <Badge className="ml-3 bg-purple-600 text-white">LIVE</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {aiInsights.marketOpportunities.map((opportunity, index) => (
                      <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <Flame className="h-5 w-5 text-orange-400" />
                          <Badge className="bg-orange-500/20 text-orange-400 text-xs">HOT</Badge>
                        </div>
                        <p className="text-sm text-gray-300">{opportunity}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trades" className="space-y-6">
              {/* Advanced Filters */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search trades..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-white/5 border-white/10 text-white"
                      />
                    </div>
                    
                    <Select value={selectedSport} onValueChange={setSelectedSport}>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder="Select Sport" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Sports</SelectItem>
                        <SelectItem value="football">Football</SelectItem>
                        <SelectItem value="basketball">Basketball</SelectItem>
                        <SelectItem value="tennis">Tennis</SelectItem>
                        <SelectItem value="hockey">Ice Hockey</SelectItem>
                        <SelectItem value="american">American Football</SelectItem>
                        <SelectItem value="cricket">Cricket</SelectItem>
                        <SelectItem value="baseball">Baseball</SelectItem>
                        <SelectItem value="golf">Golf</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={selectedStrategy} onValueChange={setSelectedStrategy}>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder="Select Strategy" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Strategies</SelectItem>
                        <SelectItem value="high-confidence">High-Confidence Arb</SelectItem>
                        <SelectItem value="live">In-Play Scanner</SelectItem>
                        <SelectItem value="value">Value Bet Scanner</SelectItem>
                        <SelectItem value="goal">Goal-Based Scanner</SelectItem>
                        <SelectItem value="specialist">Specialist Strategies</SelectItem>
                      </SelectContent>
                    </Select>

                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        className="border-white/10 text-white hover:bg-white/10"
                        onClick={() => {
                          setSearchTerm('')
                          setSelectedSport('all')
                          setSelectedStrategy('all')
                        }}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Clear Filters
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Advanced Trades List */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <Activity className="h-5 w-5 mr-2 text-[#00d4aa]" />
                      Advanced Trading History
                      <Badge className="ml-3 bg-[#00d4aa]/20 text-[#00d4aa]">{filteredTrades.length} Trades</Badge>
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="border-white/10 text-white">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                      <Button variant="outline" size="sm" className="border-white/10 text-white">
                        <Upload className="h-4 w-4 mr-2" />
                        Import
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredTrades.map((trade) => (
                      <div key={trade.id} className="p-6 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="flex flex-col">
                              <h3 className="font-semibold text-white text-lg">{trade.event}</h3>
                              <div className="flex items-center space-x-2 text-sm text-gray-400">
                                <span>{trade.sport}</span>
                                <span>•</span>
                                <span>{trade.league}</span>
                                <span>•</span>
                                <span>{trade.date} at {trade.time}</span>
                                <span>•</span>
                                <span className={getRiskColor(trade.riskLevel)}>{trade.riskLevel} Risk</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <Badge className={getTypeColor(trade.type)}>
                              {trade.type}
                            </Badge>
                            <Badge className={getStatusColor(trade.status)}>
                              {trade.status}
                            </Badge>
                            <Badge className={getAIRecommendationColor(trade.aiRecommendation)}>
                              {trade.aiRecommendation}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-gray-400">Stake</p>
                            <p className="text-white font-semibold">{formatCurrency(trade.stake, trade.currency)}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Profit</p>
                            <p className={`font-semibold ${
                              trade.profit > 0 ? 'text-green-400' : 'text-red-400'
                            }`}>
                              {formatPercentage(trade.roi)} • {formatCurrency(trade.profit, trade.currency)}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400">Confidence</p>
                            <div className="flex items-center gap-2">
                              <span className="text-[#00d4aa] font-semibold">{trade.confidence}%</span>
                              <Progress value={trade.confidence} className="h-1 w-12 bg-white/10" />
                            </div>
                          </div>
                          <div>
                            <p className="text-gray-400">Execution</p>
                            <p className="text-blue-400 font-semibold">{trade.executionTime}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Arbitrage</p>
                            <p className="text-purple-400 font-semibold">{trade.arbitrageMargin}%</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Duration</p>
                            <p className="text-yellow-400 font-semibold">{trade.duration}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="text-xs text-gray-400">
                              <span className="text-gray-300">Bookmakers:</span> {trade.bookmakers.join(', ')}
                            </div>
                            <div className="text-xs text-gray-400">
                              <span className="text-gray-300">Strategy:</span> {trade.strategy}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                              onClick={() => handleTradeAction(trade, 'analyze')}
                            >
                              <BarChart3 className="h-3 w-3 mr-1" />
                              Analyze
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-green-500/30 text-green-400 hover:bg-green-500/10"
                              onClick={() => handleTradeAction(trade, 'replicate')}
                            >
                              <RefreshCw className="h-3 w-3 mr-1" />
                              Replicate
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-[#00d4aa]/30 text-[#00d4aa] hover:bg-[#00d4aa]/10"
                              onClick={() => handleTradeAction(trade, 'optimize')}
                            >
                              <Zap className="h-3 w-3 mr-1" />
                              Optimize
                            </Button>
                          </div>
                        </div>

                        {trade.notes && (
                          <div className="mt-3 pt-3 border-t border-white/10">
                            <p className="text-xs text-gray-400">
                              <span className="text-gray-300">Notes:</span> {trade.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Advanced Performance Metrics */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <LineChart className="h-5 w-5 mr-2 text-[#00d4aa]" />
                      AI Performance Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Best Month</span>
                        <span className="text-[#00d4aa] font-semibold">{portfolioIntelligence.bestMonth} (+€13,450)</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Largest Win</span>
                        <span className="text-green-400 font-semibold">+€{portfolioIntelligence.largestWin.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Win Streak</span>
                        <span className="text-white font-semibold">{portfolioIntelligence.winStreak} trades</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Avg Trade Size</span>
                        <span className="text-white font-semibold">€{portfolioIntelligence.avgTradeSize.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Profit Factor</span>
                        <span className="text-purple-400 font-semibold">{portfolioIntelligence.profitFactor}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Kelly Fraction</span>
                        <span className="text-blue-400 font-semibold">{portfolioIntelligence.kellyFraction}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Advanced Risk Analysis */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-yellow-400" />
                      AI Risk Intelligence
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Sharpe Ratio</span>
                        <span className="text-[#00d4aa] font-semibold">{portfolioIntelligence.sharpeRatio}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Max Drawdown</span>
                        <span className="text-yellow-400 font-semibold">€{Math.abs(portfolioIntelligence.maxDrawdown).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Volatility</span>
                        <span className="text-orange-400 font-semibold">{portfolioIntelligence.volatility}%</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Risk Score</span>
                        <span className="text-green-400 font-semibold">{portfolioIntelligence.riskScore}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Expected Value</span>
                        <span className="text-purple-400 font-semibold">€{portfolioIntelligence.expectedValue}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-gray-300">Bankroll Growth</span>
                        <span className="text-green-400 font-semibold">+{portfolioIntelligence.bankrollGrowth}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Sport Distribution Analytics */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-purple-400" />
                      Sport Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {Object.entries(portfolioAnalytics.sportStats)
                        .sort(([,a], [,b]) => b - a)
                        .slice(0, 6)
                        .map(([sport, count], index) => {
                          const percentage = (count / portfolioAnalytics.totalTrades * 100)
                          return (
                            <div key={sport} className="space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <span className="font-semibold text-white capitalize">{sport.replace(/([A-Z])/g, ' $1').trim()}</span>
                                  <span className="text-sm text-gray-400">({count} trades)</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span className="text-sm font-semibold text-[#00d4aa]">
                                    {percentage.toFixed(1)}%
                                  </span>
                                </div>
                              </div>
                              <div className="w-full bg-white/10 rounded-full h-2">
                                <div 
                                  className="bg-[#00d4aa] h-2 rounded-full transition-all duration-500" 
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                            </div>
                          )
                        })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Execution & Risk Analytics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <Lightning className="h-5 w-5 mr-2 text-blue-400" />
                      Execution Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-2xl font-bold text-[#00d4aa]">{portfolioAnalytics.riskAnalysis.avgExecutionTime.toFixed(1)}s</div>
                          <div className="text-sm text-gray-400">Avg Execution Time</div>
                        </div>
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-2xl font-bold text-blue-400">{portfolioAnalytics.riskAnalysis.avgSlippage.toFixed(2)}%</div>
                          <div className="text-sm text-gray-400">Avg Slippage</div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-2xl font-bold text-yellow-400">{portfolioAnalytics.riskAnalysis.lowRisk}</div>
                          <div className="text-sm text-gray-400">Low Risk Trades</div>
                        </div>
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-2xl font-bold text-orange-400">{portfolioAnalytics.riskAnalysis.mediumRisk + portfolioAnalytics.riskAnalysis.highRisk}</div>
                          <div className="text-sm text-gray-400">Med/High Risk</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <Calculator className="h-5 w-5 mr-2 text-green-400" />
                      Portfolio Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-2xl font-bold text-[#00d4aa]">€{portfolioAnalytics.avgStake.toFixed(0)}</div>
                          <div className="text-sm text-gray-400">Avg Stake</div>
                        </div>
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-2xl font-bold text-green-400">€{portfolioAnalytics.avgProfit.toFixed(0)}</div>
                          <div className="text-sm text-gray-400">Avg Profit</div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-2xl font-bold text-purple-400">{portfolioAnalytics.avgROI.toFixed(1)}%</div>
                          <div className="text-sm text-gray-400">Avg ROI</div>
                        </div>
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-2xl font-bold text-yellow-400">{portfolioAnalytics.avgConfidence.toFixed(0)}%</div>
                          <div className="text-sm text-gray-400">Avg Confidence</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="optimization" className="space-y-6">
              {/* Strategy Optimizer */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-[#00d4aa]" />
                    AI Strategy Optimizer
                    <Badge className="ml-3 bg-[#00d4aa]/20 text-[#00d4aa]">ELITE</Badge>
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Maximize portfolio performance with AI-powered optimization recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-white font-semibold flex items-center">
                        <Star className="h-4 w-4 mr-2 text-yellow-400" />
                        Optimization Opportunities
                      </h4>
                      {aiInsights.recommendations.map((rec, index) => (
                        <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-3">
                              <div className="bg-[#00d4aa] p-1 rounded-full mt-1">
                                <ChevronUp className="h-3 w-3 text-black" />
                              </div>
                              <div>
                                <p className="text-sm text-gray-300">{rec}</p>
                              </div>
                            </div>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-[#00d4aa]/30 text-[#00d4aa] hover:bg-[#00d4aa]/10"
                            >
                              Apply
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-white font-semibold flex items-center">
                        <Settings className="h-4 w-4 mr-2 text-blue-400" />
                        Performance Targets
                      </h4>
                      <div className="space-y-3">
                        <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-300">Win Rate Target</span>
                            <span className="text-[#00d4aa] font-semibold">98%</span>
                          </div>
                          <Progress value={portfolioIntelligence.winRate} className="h-2 bg-white/10" />
                          <p className="text-xs text-gray-400 mt-1">Current: {portfolioIntelligence.winRate}% • Target: 98%</p>
                        </div>
                        
                        <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-300">Monthly Growth Target</span>
                            <span className="text-purple-400 font-semibold">30%</span>
                          </div>
                          <Progress value={(portfolioIntelligence.monthlyGrowth / 30) * 100} className="h-2 bg-white/10" />
                          <p className="text-xs text-gray-400 mt-1">Current: {portfolioIntelligence.monthlyGrowth}% • Target: 30%</p>
                        </div>

                        <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-gray-300">AI Score Target</span>
                            <span className="text-yellow-400 font-semibold">100</span>
                          </div>
                          <Progress value={portfolioIntelligence.aiScore} className="h-2 bg-white/10" />
                          <p className="text-xs text-gray-400 mt-1">Current: {portfolioIntelligence.aiScore} • Target: 100</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Auto-Optimization Settings */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <Brain className="h-5 w-5 mr-2 text-purple-400" />
                      Auto-Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white font-semibold">Kelly Criterion</h4>
                          <p className="text-sm text-gray-400">Optimize stake sizes automatically</p>
                        </div>
                        <Switch checked={true} className="data-[state=checked]:bg-[#00d4aa]" />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white font-semibold">Dynamic Risk Adjustment</h4>
                          <p className="text-sm text-gray-400">Adapt risk levels based on market conditions</p>
                        </div>
                        <Switch checked={true} className="data-[state=checked]:bg-green-500" />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white font-semibold">Strategy Auto-Switch</h4>
                          <p className="text-sm text-gray-400">Switch to best performing strategies</p>
                        </div>
                        <Switch checked={false} className="data-[state=checked]:bg-purple-500" />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white font-semibold">Profit Maximizer</h4>
                          <p className="text-sm text-gray-400">Auto-reinvest profits for compound growth</p>
                        </div>
                        <Switch checked={true} className="data-[state=checked]:bg-yellow-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white flex items-center">
                      <Award className="h-5 w-5 mr-2 text-[#00d4aa]" />
                      Performance Boost
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center p-6 bg-gradient-to-r from-[#00d4aa]/20 to-purple-600/20 rounded-lg border border-[#00d4aa]/30">
                        <h3 className="text-xl font-bold text-white mb-2">Portfolio Optimization Score</h3>
                        <div className="text-4xl font-bold text-[#00d4aa] mb-2">{portfolioIntelligence.aiScore}/100</div>
                        <p className="text-sm text-gray-300">Elite Performance Level</p>
                        <Progress value={portfolioIntelligence.aiScore} className="mt-4 h-3 bg-white/10" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-lg font-bold text-green-400">+23.7%</div>
                          <div className="text-xs text-gray-400">Monthly Growth</div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-lg font-bold text-blue-400">3.84</div>
                          <div className="text-xs text-gray-400">Sharpe Ratio</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}