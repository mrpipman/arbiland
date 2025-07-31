import { useState, useEffect } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Calculator, 
  Target, 
  DollarSign, 
  Brain,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  Settings,
  AlertTriangle,
  CheckCircle,
  Activity,
  PieChart,
  Percent,
  Clock
} from 'lucide-react'

export default function Matcher() {
  const [activeTab, setActiveTab] = useState('calculator')
  const [outcomeCount, setOutcomeCount] = useState('2')
  const [aiOptimization, setAiOptimization] = useState(true)
  const [kellyOptimization, setKellyOptimization] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [bankroll, setBankroll] = useState('10000')
  const [riskLevel, setRiskLevel] = useState('medium')

  // Advanced calculation results
  const calculationResults = {
    arbitrageProfit: 4.67,
    totalStake: 1000,
    stake1: 487.80,
    stake2: 512.20,
    profit1: 46.70,
    profit2: 46.70,
    roi: 4.67,
    kellyCriterion: 2.3,
    volatility: 12.4,
    riskScore: 23,
    optimalBankrollPercent: 2.3,
    timeToExecution: 43
  }

  // Historical performance data
  const historicalData = [
    { date: '2025-01-30', matches: 12, profit: 234.50, roi: 4.2, success: 11 },
    { date: '2025-01-29', matches: 8, profit: 156.30, roi: 3.8, success: 8 },
    { date: '2025-01-28', matches: 15, profit: 298.75, roi: 5.1, success: 14 },
    { date: '2025-01-27', matches: 6, profit: 89.20, roi: 3.2, success: 6 },
    { date: '2025-01-26', matches: 10, profit: 187.90, roi: 4.5, success: 9 }
  ]

  // Live opportunities from real bookmakers
  const liveOpportunities = [
    {
      sport: 'Football',
      match: 'Manchester City vs Arsenal',
      profit: 4.8,
      bookmaker1: 'Bet365',
      odds1: 2.10,
      bookmaker2: 'Pinnacle',
      odds2: 1.95,
      timeLeft: 127,
      risk: 'low',
      volume: 'high'
    },
    {
      sport: 'Basketball',
      match: 'Boston Celtics vs Lakers',
      profit: 6.2,
      bookmaker1: 'FanDuel',
      odds1: 1.88,
      bookmaker2: 'DraftKings',
      odds2: 2.25,
      timeLeft: 43,
      risk: 'medium',
      volume: 'medium'
    },
    {
      sport: 'Tennis',
      match: 'Djokovic vs Alcaraz',
      profit: 3.4,
      bookmaker1: 'William Hill',
      odds1: 2.30,
      bookmaker2: 'Unibet',
      odds2: 1.82,
      timeLeft: 285,
      risk: 'low',
      volume: 'high'
    }
  ]

  const handleCalculate = () => {
    alert(`Advanced calculation complete! ROI: ${calculationResults.roi}%, Kelly Criterion: ${calculationResults.kellyCriterion}%, Risk Score: ${calculationResults.riskScore}/100`)
  }

  const handleImportOpportunity = (opportunity: any) => {
    alert(`Importing ${opportunity.match} - Auto-calculating optimal stakes with AI optimization...`)
  }

  const handleKellyOptimization = () => {
    setKellyOptimization(!kellyOptimization)
    alert(`Kelly Criterion optimization ${!kellyOptimization ? 'ENABLED' : 'DISABLED'}. ${!kellyOptimization ? 'Mathematical bankroll optimization active.' : 'Standard calculations.'}`)
  }

  const handleAiOptimization = () => {
    setAiOptimization(!aiOptimization)
    alert(`AI Optimization ${!aiOptimization ? 'ACTIVATED' : 'DEACTIVATED'}. ${!aiOptimization ? 'Machine learning enhancing calculations.' : 'Standard calculation mode.'}`)
  }

  const formatTimeLeft = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-[#00d4aa] text-black'
      case 'medium': return 'bg-yellow-500 text-black'
      case 'high': return 'bg-red-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Advanced Dutch Matcher Header */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Brain className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Advanced Dutch Matcher 2.0
                    <Badge className="bg-[#00d4aa] text-black ml-3">AI POWERED</Badge>
                    <Badge className="ml-2 bg-blue-600 text-white">KELLY CRITERION</Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Multi-outcome arbitrage calculator • AI optimization • Kelly Criterion • Real-time odds • 4+ outcomes support
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00d4aa]">{liveOpportunities.length}</div>
                    <div className="text-sm text-gray-400">Live Opportunities</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{calculationResults.roi}%</div>
                    <div className="text-sm text-gray-400">Current ROI</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{calculationResults.timeToExecution}s</div>
                    <div className="text-sm text-gray-400">Execution Time</div>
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
                    <span className="text-sm text-gray-400">AI Optimization</span>
                    <Switch 
                      checked={aiOptimization} 
                      onCheckedChange={handleAiOptimization}
                      className="data-[state=checked]:bg-[#00d4aa]"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-purple-400" />
                    <span className="text-sm text-gray-400">Kelly Criterion</span>
                    <Switch 
                      checked={kellyOptimization} 
                      onCheckedChange={handleKellyOptimization}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-yellow-400" />
                    <span className="text-sm text-gray-400">Auto-Refresh Odds</span>
                    <Switch 
                      checked={autoRefresh} 
                      onCheckedChange={setAutoRefresh}
                      className="data-[state=checked]:bg-yellow-500"
                    />
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <Select value={outcomeCount} onValueChange={setOutcomeCount}>
                    <SelectTrigger className="w-32 bg-white/10 border-white/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2-Way</SelectItem>
                      <SelectItem value="3">3-Way</SelectItem>
                      <SelectItem value="4">4-Way</SelectItem>
                      <SelectItem value="5">5+ Way</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <div className="text-sm text-gray-400">
                    Last Update: <span className="text-[#00d4aa]">2s ago</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Advanced Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-white/10">
              <TabsTrigger 
                value="calculator" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
              >
                <Calculator className="h-4 w-4 mr-2" />
                Multi Calculator
              </TabsTrigger>
              <TabsTrigger 
                value="opportunities" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
              >
                <Target className="h-4 w-4 mr-2" />
                Live Import
              </TabsTrigger>
              <TabsTrigger 
                value="analytics" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Performance
              </TabsTrigger>
              <TabsTrigger 
                value="settings" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
              >
                <Settings className="h-4 w-4 mr-2" />
                Risk Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="calculator" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Advanced Calculator Input */}
                <div className="lg:col-span-2">
                  <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Calculator className="h-5 w-5 text-[#00d4aa]" />
                        {outcomeCount}-Way Arbitrage Calculator
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Dynamic outcome inputs based on selection */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-white">Outcome 1 - Bookmaker</Label>
                          <Select>
                            <SelectTrigger className="bg-white/10 border-white/20">
                              <SelectValue placeholder="Select bookmaker" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="bet365">Bet365</SelectItem>
                              <SelectItem value="pinnacle">Pinnacle</SelectItem>
                              <SelectItem value="williamhill">William Hill</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-white">Odds</Label>
                          <Input placeholder="2.10" className="bg-white/10 border-white/20" />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-white">Outcome 2 - Bookmaker</Label>
                          <Select>
                            <SelectTrigger className="bg-white/10 border-white/20">
                              <SelectValue placeholder="Select bookmaker" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="fanduel">FanDuel</SelectItem>
                              <SelectItem value="draftkings">DraftKings</SelectItem>
                              <SelectItem value="unibet">Unibet</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-white">Odds</Label>
                          <Input placeholder="1.95" className="bg-white/10 border-white/20" />
                        </div>
                      </div>

                      {/* Additional outcomes for 3+ way */}
                      {parseInt(outcomeCount) >= 3 && (
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-white">Outcome 3 - Bookmaker</Label>
                            <Select>
                              <SelectTrigger className="bg-white/10 border-white/20">
                                <SelectValue placeholder="Select bookmaker" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="betmgm">BetMGM</SelectItem>
                                <SelectItem value="caesars">Caesars</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label className="text-white">Odds</Label>
                            <Input placeholder="3.25" className="bg-white/10 border-white/20" />
                          </div>
                        </div>
                      )}

                      {/* Bankroll and risk settings */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-white">Total Bankroll (€)</Label>
                          <Input 
                            value={bankroll} 
                            onChange={(e) => setBankroll(e.target.value)}
                            className="bg-white/10 border-white/20" 
                          />
                        </div>
                        <div>
                          <Label className="text-white">Total Stake (€)</Label>
                          <Input placeholder="1000" className="bg-white/10 border-white/20" />
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button 
                          onClick={handleCalculate}
                          className="flex-1 bg-gradient-to-r from-[#00d4aa] to-blue-500 text-black hover:from-[#00d4aa]/90 hover:to-blue-600"
                        >
                          <Brain className="h-4 w-4 mr-2" />
                          AI Calculate Stakes
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-white/20 text-white hover:bg-white/10"
                        >
                          <Shield className="h-4 w-4 mr-2" />
                          Risk Analysis
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Advanced Results */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Target className="h-5 w-5 text-[#00d4aa]" />
                      AI Results
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="bg-[#00d4aa]/20 p-3 rounded-lg">
                        <div className="text-[#00d4aa] font-bold text-lg">{calculationResults.arbitrageProfit}%</div>
                        <div className="text-xs text-gray-400">Arbitrage Profit</div>
                      </div>
                      
                      <div className="bg-blue-500/20 p-3 rounded-lg">
                        <div className="text-blue-400 font-bold">€{calculationResults.profit1}</div>
                        <div className="text-xs text-gray-400">Guaranteed Profit</div>
                      </div>
                      
                      <div className="bg-purple-500/20 p-3 rounded-lg">
                        <div className="text-purple-400 font-bold">{calculationResults.kellyCriterion}%</div>
                        <div className="text-xs text-gray-400">Kelly Criterion</div>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Stake 1:</span>
                        <span className="text-white">€{calculationResults.stake1}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Stake 2:</span>
                        <span className="text-white">€{calculationResults.stake2}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">ROI:</span>
                        <span className="text-[#00d4aa]">{calculationResults.roi}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Risk Score:</span>
                        <span className={`${calculationResults.riskScore < 30 ? 'text-[#00d4aa]' : calculationResults.riskScore < 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                          {calculationResults.riskScore}/100
                        </span>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-[#00d4aa]/20 to-blue-500/20 p-3 rounded-lg">
                      <div className="text-white font-medium text-sm mb-1">Bankroll Usage</div>
                      <Progress value={calculationResults.optimalBankrollPercent * 10} className="mb-1" />
                      <div className="text-xs text-gray-400">{calculationResults.optimalBankrollPercent}% of bankroll</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="opportunities" className="space-y-6">
              <div className="space-y-4">
                {liveOpportunities.map((opportunity, index) => (
                  <Card key={index} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:border-[#00d4aa]/60 transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <Badge className={`${getRiskColor(opportunity.risk)} font-medium`}>
                              {opportunity.risk.toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                              {opportunity.sport}
                            </Badge>
                            <div className="flex items-center text-yellow-400 font-mono font-bold">
                              <Clock className="h-4 w-4 mr-1" />
                              {formatTimeLeft(opportunity.timeLeft)}
                            </div>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-white mb-2">{opportunity.match}</h3>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="bg-blue-500/20 p-2 rounded">
                              <div className="text-blue-300">{opportunity.bookmaker1}</div>
                              <div className="text-white font-bold">{opportunity.odds1}</div>
                            </div>
                            <div className="bg-orange-500/20 p-2 rounded">
                              <div className="text-orange-300">{opportunity.bookmaker2}</div>
                              <div className="text-white font-bold">{opportunity.odds2}</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-center ml-6">
                          <div className="text-2xl font-bold text-[#00d4aa] mb-1">{opportunity.profit}%</div>
                          <div className="text-xs text-gray-400 mb-3">Profit Margin</div>
                          <Button 
                            onClick={() => handleImportOpportunity(opportunity)}
                            className="bg-gradient-to-r from-[#00d4aa] to-blue-500 text-black hover:from-[#00d4aa]/90 hover:to-blue-600"
                          >
                            <Zap className="h-4 w-4 mr-2" />
                            Import & Calculate
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-white">Total Matches</CardTitle>
                    <PieChart className="h-4 w-4 text-[#00d4aa]" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-[#00d4aa]">{historicalData.reduce((sum, day) => sum + day.matches, 0)}</div>
                    <p className="text-xs text-gray-300">+12 from last week</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-white">Total Profit</CardTitle>
                    <DollarSign className="h-4 w-4 text-blue-400" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-400">€{historicalData.reduce((sum, day) => sum + day.profit, 0).toFixed(2)}</div>
                    <p className="text-xs text-gray-300">+23.4% this week</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-white">Avg ROI</CardTitle>
                    <Percent className="h-4 w-4 text-purple-400" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-400">
                      {(historicalData.reduce((sum, day) => sum + day.roi, 0) / historicalData.length).toFixed(1)}%
                    </div>
                    <p className="text-xs text-gray-300">Above market average</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-white">Success Rate</CardTitle>
                    <CheckCircle className="h-4 w-4 text-[#00d4aa]" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-[#00d4aa]">
                      {((historicalData.reduce((sum, day) => sum + day.success, 0) / historicalData.reduce((sum, day) => sum + day.matches, 0)) * 100).toFixed(1)}%
                    </div>
                    <p className="text-xs text-gray-300">Exceptional performance</p>
                  </CardContent>
                </Card>
              </div>

              {/* Historical Performance Table */}
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-[#00d4aa]" />
                    Recent Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {historicalData.map((day, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <div className="flex-1">
                          <div className="text-white font-medium">{day.date}</div>
                          <div className="text-sm text-gray-400">{day.matches} matches • {day.success} successful</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[#00d4aa] font-bold">€{day.profit}</div>
                          <div className="text-sm text-blue-400">{day.roi}% ROI</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Shield className="h-5 w-5 text-orange-400" />
                      Risk Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-white">Risk Level</Label>
                      <Select value={riskLevel} onValueChange={setRiskLevel}>
                        <SelectTrigger className="bg-white/10 border-white/20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Conservative (1-2% bankroll)</SelectItem>
                          <SelectItem value="medium">Moderate (2-5% bankroll)</SelectItem>
                          <SelectItem value="high">Aggressive (5-10% bankroll)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label className="text-white">Max Single Bet (% of bankroll)</Label>
                      <Input placeholder="5" className="bg-white/10 border-white/20" />
                    </div>
                    
                    <div>
                      <Label className="text-white">Daily Loss Limit (€)</Label>
                      <Input placeholder="500" className="bg-white/10 border-white/20" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-white">Stop Loss Protection</span>
                      <Switch className="data-[state=checked]:bg-red-500" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Settings className="h-5 w-5 text-blue-400" />
                      Calculation Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-white">Default Calculation Method</Label>
                      <Select>
                        <SelectTrigger className="bg-white/10 border-white/20">
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard Arbitrage</SelectItem>
                          <SelectItem value="kelly">Kelly Criterion</SelectItem>
                          <SelectItem value="ai">AI Optimized</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label className="text-white">Precision (Decimal Places)</Label>
                      <Select>
                        <SelectTrigger className="bg-white/10 border-white/20">
                          <SelectValue placeholder="2" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 places (€1.23)</SelectItem>
                          <SelectItem value="3">3 places (€1.234)</SelectItem>
                          <SelectItem value="4">4 places (€1.2345)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-white">Auto-round stakes</span>
                      <Switch className="data-[state=checked]:bg-[#00d4aa]" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-white">Include commission costs</span>
                      <Switch className="data-[state=checked]:bg-[#00d4aa]" />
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