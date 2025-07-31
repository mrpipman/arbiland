import { useState, useEffect } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Radar, 
  Play, 
  Pause,
  Settings,
  Filter,
  TrendingUp,
  Clock,
  Target,
  Zap,
  Brain,
  Activity,
  BarChart3,
  Bot,
  Eye,
  AlertTriangle,
  CheckCircle,
  Cpu,
  Shield,
  Calculator
} from 'lucide-react'

export default function Scanner() {
  const [isScanning, setIsScanning] = useState(true)
  const [aiMode, setAiMode] = useState(true)
  const [autoExecution, setAutoExecution] = useState(false)
  const [scanInterval, setScanInterval] = useState(0.3) // Quantum speed
  const [selectedSport, setSelectedSport] = useState('all')
  const [minProfit, setMinProfit] = useState('2.0')
  const [neuralFilterActive, setNeuralFilterActive] = useState(true)
  const [selectedOpportunity, setSelectedOpportunity] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('neural')

  // Neural Intelligence Live Data
  const neuralOpportunities = [
    {
      id: 1,
      sport: 'Football',
      match: 'Manchester City vs Arsenal',
      league: 'Premier League',
      type: 'Live',
      profit: 4.8,
      predictedProfit: 5.2,
      stake: 1200,
      bookmaker1: 'Bet365',
      odds1: 2.10,
      bookmaker2: 'Pinnacle', 
      odds2: 1.95,
      timeLeft: 127, // seconds
      confidence: 96,
      aiRisk: 'low',
      neuralScore: 94,
      volatility: 12,
      competitorActivity: 3,
      liquidityDepth: 'high',
      marketPressure: 'stable',
      executionOptimal: true
    },
    {
      id: 2,
      sport: 'Basketball',
      match: 'Boston Celtics vs Lakers',
      league: 'NBA',
      type: 'Live',
      profit: 6.2,
      predictedProfit: 5.8,
      stake: 1800,
      bookmaker1: 'FanDuel',
      odds1: 1.88,
      bookmaker2: 'DraftKings',
      odds2: 2.25,
      timeLeft: 43, // seconds - very urgent
      confidence: 89,
      aiRisk: 'medium',
      neuralScore: 87,
      volatility: 24,
      competitorActivity: 7,
      liquidityDepth: 'medium',
      marketPressure: 'volatile',
      executionOptimal: true
    },
    {
      id: 3,
      sport: 'Tennis', 
      match: 'Djokovic vs Alcaraz',
      league: 'ATP Masters',
      type: 'Pre-match',
      profit: 3.4,
      predictedProfit: 4.1,
      stake: 950,
      bookmaker1: 'William Hill',
      odds1: 2.30,
      bookmaker2: 'Unibet',
      odds2: 1.82,
      timeLeft: 285, // seconds
      confidence: 98,
      aiRisk: 'low',
      neuralScore: 95,
      volatility: 8,
      competitorActivity: 2,
      liquidityDepth: 'high',
      marketPressure: 'stable',
      executionOptimal: false
    },
    {
      id: 4,
      sport: 'Hockey',
      match: 'Toronto Maple Leafs vs Boston Bruins',
      league: 'NHL',
      type: 'Live',
      profit: 7.3,
      predictedProfit: 6.9,
      stake: 2200,
      bookmaker1: 'BetMGM',
      odds1: 1.92,
      bookmaker2: 'Caesars',
      odds2: 2.18,
      timeLeft: 18, // seconds - critical
      confidence: 82,
      aiRisk: 'high',
      neuralScore: 78,
      volatility: 31,
      competitorActivity: 12,
      liquidityDepth: 'low',
      marketPressure: 'high_pressure',
      executionOptimal: true
    },
    {
      id: 5,
      sport: 'Football',
      match: 'Bayern Munich vs PSG',
      league: 'Champions League',
      type: 'Pre-match',
      profit: 2.7,
      predictedProfit: 3.2,
      stake: 750,
      bookmaker1: 'Betway',
      odds1: 2.05,
      bookmaker2: '1xBet',
      odds2: 2.08,
      timeLeft: 156,
      confidence: 91,
      aiRisk: 'low',
      neuralScore: 88,
      volatility: 15,
      competitorActivity: 4,
      liquidityDepth: 'high',
      marketPressure: 'stable',
      executionOptimal: false
    }
  ]

  // Neural Analytics
  const scanningStats = {
    opportunitiesFound: neuralOpportunities.length,
    marketsScanned: 2847,
    scanSpeed: 0.3,
    aiAccuracy: 94.2,
    avgProfit: neuralOpportunities.reduce((sum, opp) => sum + opp.profit, 0) / neuralOpportunities.length,
    totalProfitAvailable: neuralOpportunities.reduce((sum, opp) => sum + (opp.stake * opp.profit / 100), 0),
    urgentOpportunities: neuralOpportunities.filter(opp => opp.timeLeft < 60).length,
    highConfidenceOpps: neuralOpportunities.filter(opp => opp.confidence > 90).length
  }

  // Event Handlers
  const handleStartScanning = () => {
    setIsScanning(true)
    alert('Neural scanning activated! Quantum-speed market analysis initiated.')
  }

  const handleStopScanning = () => {
    setIsScanning(false)
    alert('Scanning paused. All active opportunities preserved.')
  }

  const handleToggleAI = () => {
    setAiMode(!aiMode)
    alert(`AI Neural Engine ${!aiMode ? 'ACTIVATED' : 'DEACTIVATED'}. Prediction accuracy ${!aiMode ? 'enhanced' : 'reduced'}.`)
  }

  const handleAutoExecution = () => {
    setAutoExecution(!autoExecution)
    alert(`Auto-execution ${!autoExecution ? 'ENABLED' : 'DISABLED'}. ${!autoExecution ? 'Quantum execution system ready.' : 'Manual execution mode.'}`)
  }

  const handleExecuteOpportunity = (opportunity: any) => {
    setSelectedOpportunity(opportunity)
    alert(`Executing ${opportunity.match} - Profit: €${(opportunity.stake * opportunity.profit / 100).toFixed(2)} - Neural Score: ${opportunity.neuralScore}`)
  }

  const handleNeuralFilter = () => {
    setNeuralFilterActive(!neuralFilterActive)
    alert(`Neural filters ${!neuralFilterActive ? 'ACTIVATED' : 'DEACTIVATED'}. AI learning ${!neuralFilterActive ? 'enhanced' : 'disabled'}.`)
  }

  const handleOptimizeSettings = () => {
    alert('AI optimizing scanner settings based on your profit history and market patterns...')
  }

  const formatTimeLeft = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  const getUrgencyColor = (seconds: number) => {
    if (seconds < 30) return 'text-red-400'
    if (seconds < 120) return 'text-yellow-400'
    return 'text-[#00d4aa]'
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
          {/* Neural Command Center Header */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Brain className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Quantum Scanner 2.0
                    <Badge className="bg-[#00d4aa] text-black ml-3">NEURAL AI</Badge>
                    <Badge className={`ml-2 ${isScanning ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                      {isScanning ? 'LIVE' : 'PAUSED'}
                    </Badge>
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Neural Intelligence Platform • Quantum-speed scanning • 400+ bookmakers • AI prediction engine
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00d4aa]">{scanningStats.opportunitiesFound}</div>
                    <div className="text-sm text-gray-400">Neural Opportunities</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{scanningStats.marketsScanned.toLocaleString()}</div>
                    <div className="text-sm text-gray-400">Markets Scanned</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{scanningStats.scanSpeed}s</div>
                    <div className="text-sm text-gray-400">Scan Speed</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full animate-pulse ${isScanning ? 'bg-[#00d4aa]' : 'bg-red-500'}`}></div>
                    <span className={`text-sm font-medium ${isScanning ? 'text-[#00d4aa]' : 'text-red-400'}`}>
                      {isScanning ? 'QUANTUM ACTIVE' : 'SCANNER PAUSED'}
                    </span>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Neural Control Panel */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-3">
                    {isScanning ? (
                      <Button onClick={handleStopScanning} className="bg-red-600 hover:bg-red-700 text-white">
                        <Pause className="h-4 w-4 mr-2" />
                        Pause Scanning
                      </Button>
                    ) : (
                      <Button onClick={handleStartScanning} className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                        <Play className="h-4 w-4 mr-2" />
                        Start Neural Scan
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-blue-400" />
                    <span className="text-sm text-gray-400">AI Neural Engine</span>
                    <Switch 
                      checked={aiMode} 
                      onCheckedChange={handleToggleAI}
                      className="data-[state=checked]:bg-[#00d4aa]"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-400" />
                    <span className="text-sm text-gray-400">Auto-Execute</span>
                    <Switch 
                      checked={autoExecution} 
                      onCheckedChange={handleAutoExecution}
                      className="data-[state=checked]:bg-yellow-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Filter className="h-5 w-5 text-purple-400" />
                    <span className="text-sm text-gray-400">Neural Filters</span>
                    <Switch 
                      checked={neuralFilterActive} 
                      onCheckedChange={handleNeuralFilter}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <Button 
                    onClick={handleOptimizeSettings}
                    variant="outline" 
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <Cpu className="h-4 w-4 mr-2" />
                    AI Optimize
                  </Button>
                  
                  <div className="text-sm text-gray-400">
                    Last Update: <span className="text-[#00d4aa]">0.3s ago</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Neural Intelligence Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-white/10">
              <TabsTrigger 
                value="neural" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
                onClick={() => setActiveTab('neural')}
              >
                <Brain className="h-4 w-4 mr-2" />
                Neural Scanner
              </TabsTrigger>
              <TabsTrigger 
                value="execution" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
                onClick={() => setActiveTab('execution')}
              >
                <Zap className="h-4 w-4 mr-2" />
                Auto-Execution
              </TabsTrigger>
              <TabsTrigger 
                value="intelligence" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
                onClick={() => setActiveTab('intelligence')}
              >
                <Brain className="h-4 w-4 mr-2" />
                Personal Intelligence
              </TabsTrigger>
              <TabsTrigger 
                value="analytics" 
                className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black"
                onClick={() => setActiveTab('analytics')}
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Neural Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="neural" className="space-y-6">
              {/* Neural Live Opportunities Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Live Opportunities (2/3 width) */}
                <div className="lg:col-span-2 space-y-4">
                  {neuralOpportunities.map((opp) => (
                    <Card key={opp.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:border-[#00d4aa]/60 transition-all cursor-pointer" onClick={() => setSelectedOpportunity(opp)}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-3">
                              <Badge className={`${getRiskColor(opp.aiRisk)} font-medium`}>
                                {opp.aiRisk.toUpperCase()}
                              </Badge>
                              <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                                {opp.sport}
                              </Badge>
                              <Badge variant="outline" className="border-blue-400 text-blue-400">
                                {opp.type}
                              </Badge>
                              <div className={`flex items-center ${getUrgencyColor(opp.timeLeft)} font-mono font-bold`}>
                                <Clock className="h-4 w-4 mr-1" />
                                {formatTimeLeft(opp.timeLeft)}
                              </div>
                              {opp.executionOptimal && (
                                <Badge className="bg-green-600 text-white animate-pulse">
                                  OPTIMAL
                                </Badge>
                              )}
                            </div>
                            
                            <h3 className="text-lg font-semibold text-white mb-1">{opp.match}</h3>
                            <p className="text-gray-400 text-sm mb-3">{opp.league}</p>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between bg-blue-500/20 px-3 py-2 rounded">
                                  <span className="text-blue-300">{opp.bookmaker1}:</span>
                                  <span className="text-white font-mono font-bold">{opp.odds1}</span>
                                </div>
                                <div className="flex items-center justify-between bg-orange-500/20 px-3 py-2 rounded">
                                  <span className="text-orange-300">{opp.bookmaker2}:</span>
                                  <span className="text-white font-mono font-bold">{opp.odds2}</span>
                                </div>
                              </div>
                              
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-400">Neural Score:</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[#00d4aa] font-bold">{opp.neuralScore}/100</span>
                                    <Progress value={opp.neuralScore} className="w-16 h-2" />
                                  </div>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-400">Confidence:</span>
                                  <span className="text-white">{opp.confidence}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-400">Volatility:</span>
                                  <span className={`${opp.volatility > 25 ? 'text-red-400' : opp.volatility > 15 ? 'text-yellow-400' : 'text-[#00d4aa]'}`}>
                                    {opp.volatility}%
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-400">Competitors:</span>
                                  <span className={`${opp.competitorActivity > 8 ? 'text-red-400' : opp.competitorActivity > 4 ? 'text-yellow-400' : 'text-[#00d4aa]'}`}>
                                    {opp.competitorActivity}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="text-center mx-6">
                            <div className="text-3xl font-bold text-[#00d4aa] mb-1">
                              +{opp.profit}%
                            </div>
                            <div className="text-sm text-gray-400 mb-2">Current</div>
                            <div className="text-xl font-bold text-blue-400">
                              +{opp.predictedProfit}%
                            </div>
                            <div className="text-sm text-gray-400">AI Predicted</div>
                            <div className="text-lg font-bold text-white mt-2">
                              €{(opp.stake * opp.profit / 100).toFixed(0)}
                            </div>
                            <div className="text-sm text-gray-400">Expected Profit</div>
                          </div>

                          <div className="text-right">
                            <Button 
                              className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 font-medium mb-3"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleExecuteOpportunity(opp)
                              }}
                            >
                              <Target className="h-4 w-4 mr-2" />
                              Neural Execute
                            </Button>
                            
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-400">Liquidity:</span>
                                <span className={`font-medium capitalize ${opp.liquidityDepth === 'high' ? 'text-[#00d4aa]' : opp.liquidityDepth === 'medium' ? 'text-yellow-400' : 'text-red-400'}`}>
                                  {opp.liquidityDepth}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-400">Market:</span>
                                <span className={`text-xs ${opp.marketPressure === 'stable' ? 'text-[#00d4aa]' : opp.marketPressure === 'volatile' ? 'text-yellow-400' : 'text-red-400'}`}>
                                  {opp.marketPressure}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Right Column - Neural Calculator & Analytics */}
                <div className="space-y-6">
                  {/* Neural Opportunity Calculator */}
                  <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Calculator className="h-5 w-5 text-[#00d4aa]" />
                        Neural Calculator
                        {selectedOpportunity && (
                          <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa] ml-2">
                            {selectedOpportunity.sport}
                          </Badge>
                        )}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedOpportunity ? (
                        <div className="space-y-4">
                          <div className="bg-[#00d4aa]/20 p-3 rounded-lg border border-[#00d4aa]/30">
                            <div className="text-[#00d4aa] font-medium text-center text-sm">{selectedOpportunity.match}</div>
                            <div className="text-[#00d4aa]/80 text-xs text-center mt-1">{selectedOpportunity.league}</div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="text-sm text-gray-400">Neural Score</label>
                              <div className="bg-blue-500 px-3 py-2 rounded text-white font-medium">
                                {selectedOpportunity.neuralScore}/100
                              </div>
                            </div>
                            <div>
                              <label className="text-sm text-gray-400">AI Prediction</label>
                              <div className="text-blue-400 font-bold text-lg">
                                +{selectedOpportunity.predictedProfit}%
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm bg-blue-500/20 p-2 rounded">
                              <span className="text-blue-300">{selectedOpportunity.bookmaker1}:</span>
                              <span className="text-white">€{(selectedOpportunity.stake * 0.6).toFixed(2)} @ {selectedOpportunity.odds1}</span>
                            </div>
                            <div className="flex justify-between text-sm bg-orange-500/20 p-2 rounded">
                              <span className="text-orange-300">{selectedOpportunity.bookmaker2}:</span>
                              <span className="text-white">€{(selectedOpportunity.stake * 0.4).toFixed(2)} @ {selectedOpportunity.odds2}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Current Profit:</span>
                              <span className="text-[#00d4aa] font-bold">€{(selectedOpportunity.stake * selectedOpportunity.profit / 100).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">AI Predicted:</span>
                              <span className="text-blue-400 font-bold">€{(selectedOpportunity.stake * selectedOpportunity.predictedProfit / 100).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Risk Level:</span>
                              <span className={`font-bold ${selectedOpportunity.aiRisk === 'low' ? 'text-[#00d4aa]' : selectedOpportunity.aiRisk === 'medium' ? 'text-yellow-400' : 'text-red-400'}`}>
                                {selectedOpportunity.aiRisk.toUpperCase()}
                              </span>
                            </div>
                          </div>

                          <Button 
                            className="w-full bg-gradient-to-r from-[#00d4aa] to-blue-500 text-black hover:from-[#00d4aa]/90 hover:to-blue-600"
                            onClick={() => handleExecuteOpportunity(selectedOpportunity)}
                          >
                            <Zap className="h-4 w-4 mr-2" />
                            Execute with AI
                          </Button>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Brain className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                          <p className="text-gray-400 text-sm">Select a neural opportunity for AI analysis</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Neural Performance Stats */}
                  <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Activity className="h-5 w-5 text-[#00d4aa]" />
                        Neural Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div className="bg-[#00d4aa]/20 p-3 rounded-lg">
                            <div className="text-2xl font-bold text-[#00d4aa]">{scanningStats.urgentOpportunities}</div>
                            <div className="text-xs text-gray-400">Urgent</div>
                          </div>
                          <div className="bg-blue-500/20 p-3 rounded-lg">
                            <div className="text-2xl font-bold text-blue-400">{scanningStats.highConfidenceOpps}</div>
                            <div className="text-xs text-gray-400">High Confidence</div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">AI Accuracy:</span>
                            <span className="text-[#00d4aa] font-bold">{scanningStats.aiAccuracy}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">Avg Neural Profit:</span>
                            <span className="text-white">{scanningStats.avgProfit.toFixed(1)}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">Quantum Speed:</span>
                            <span className="text-blue-400">{scanningStats.scanSpeed}s</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400 text-sm">Total Available:</span>
                            <span className="text-[#00d4aa]">€{scanningStats.totalProfitAvailable.toFixed(0)}</span>
                          </div>
                        </div>
                        
                        <div className="bg-gradient-to-r from-blue-500/20 to-[#00d4aa]/20 p-3 rounded-lg">
                          <div className="text-white font-medium text-sm mb-1">Neural Health</div>
                          <Progress value={94} className="mb-1" />
                          <div className="text-xs text-gray-400">AI systems optimal</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="execution" className="space-y-6">
              <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-400" />
                    Auto-Execution Queue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Bot className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">Quantum Execution System</h3>
                    <p className="text-gray-400 mb-4">AI-powered automatic bet execution with risk management</p>
                    <Button 
                      onClick={handleAutoExecution}
                      className="bg-yellow-500 text-black hover:bg-yellow-600"
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      {autoExecution ? 'Disable' : 'Enable'} Auto-Execution
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="intelligence" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Personal Trading Analytics */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Brain className="h-5 w-5 text-purple-400" />
                      Personal Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-purple-500/20 p-3 rounded-lg text-center">
                          <div className="text-2xl font-bold text-purple-400">127</div>
                          <div className="text-xs text-gray-400">Successful Bets</div>
                        </div>
                        <div className="bg-[#00d4aa]/20 p-3 rounded-lg text-center">
                          <div className="text-2xl font-bold text-[#00d4aa]">€2,347</div>
                          <div className="text-xs text-gray-400">Total Profit</div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Win Rate:</span>
                          <span className="text-[#00d4aa] font-bold">94.5%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Avg Profit per Bet:</span>
                          <span className="text-white">€18.47</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Best Sport:</span>
                          <span className="text-blue-400">Football</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Risk Assessment */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Shield className="h-5 w-5 text-orange-400" />
                      Risk Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-[#00d4aa]/20 to-blue-500/20 p-3 rounded-lg">
                        <div className="text-white font-medium text-sm mb-1">Risk Level: LOW</div>
                        <Progress value={25} className="mb-1" />
                        <div className="text-xs text-gray-400">Conservative betting pattern</div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Max Stake:</span>
                          <span className="text-white">€500</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Daily Limit:</span>
                          <span className="text-yellow-400">€2,000</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Safety Score:</span>
                          <span className="text-[#00d4aa]">8.7/10</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Insights */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-400" />
                      AI Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="bg-blue-500/20 p-3 rounded-lg">
                        <div className="text-blue-300 font-medium text-sm mb-1">✓ Optimal Timing</div>
                        <div className="text-xs text-gray-400">You perform best during 2-4 PM</div>
                      </div>
                      <div className="bg-[#00d4aa]/20 p-3 rounded-lg">
                        <div className="text-[#00d4aa] font-medium text-sm mb-1">✓ Sport Preference</div>
                        <div className="text-xs text-gray-400">Focus on Football for +15% profit</div>
                      </div>
                      <div className="bg-purple-500/20 p-3 rounded-lg">
                        <div className="text-purple-300 font-medium text-sm mb-1">⚡ Quick Tip</div>
                        <div className="text-xs text-gray-400">Increase stake by 10% for live bets</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Learning Progress */}
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-[#00d4aa]" />
                      Learning Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-[#00d4aa] mb-1">Level 7</div>
                        <div className="text-sm text-gray-400">Advanced Trader</div>
                        <Progress value={68} className="mt-2" />
                        <div className="text-xs text-gray-400 mt-1">680/1000 XP to Level 8</div>
                      </div>
                      
                      <div className="space-y-2">
                        <Button 
                          onClick={() => alert('Opening personalized learning path based on your trading patterns...')}
                          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90"
                        >
                          <Brain className="h-4 w-4 mr-2" />
                          Personalized Learning
                        </Button>
                        <Button 
                          onClick={() => alert('Analyzing your optimal betting strategy recommendations...')}
                          variant="outline"
                          className="w-full border-[#00d4aa] text-[#00d4aa] hover:bg-[#00d4aa]/10"
                        >
                          <Calculator className="h-4 w-4 mr-2" />
                          Strategy Optimization
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-white">Neural Score Avg</CardTitle>
                    <Brain className="h-4 w-4 text-[#00d4aa]" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-[#00d4aa]">88.4</div>
                    <p className="text-xs text-gray-300">+5.2 from yesterday</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-white">Quantum Speed</CardTitle>
                    <Zap className="h-4 w-4 text-blue-400" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-400">0.3s</div>
                    <p className="text-xs text-gray-300">10x faster than competitors</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-white">AI Accuracy</CardTitle>
                    <CheckCircle className="h-4 w-4 text-[#00d4aa]" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-[#00d4aa]">{scanningStats.aiAccuracy}%</div>
                    <p className="text-xs text-gray-300">Neural predictions</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-white">Risk Alerts</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-yellow-400" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-400">2</div>
                    <p className="text-xs text-gray-300">High volatility detected</p>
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