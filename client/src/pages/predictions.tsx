import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { 
  TrendingUp, 
  Brain, 
  Target, 
  BarChart3,
  Zap,
  Activity,
  Clock,
  Star,
  ArrowUp,
  ArrowDown
} from 'lucide-react'

export default function Predictions() {
  const [activeTab, setActiveTab] = useState('predictions')

  const mockPredictions = [
    {
      id: 1,
      sport: 'Football',
      match: 'Liverpool vs Arsenal',
      league: 'Premier League',
      prediction: 'Liverpool Win',
      confidence: 87.5,
      trueProbability: 68.2,
      bookmakerOdds: 1.85,
      expectedValue: 12.4,
      status: 'active',
      model: 'Neural Network v3.2'
    },
    {
      id: 2,
      sport: 'Basketball',
      match: 'Lakers vs Warriors',
      league: 'NBA',
      prediction: 'Over 220.5 Points',
      confidence: 92.1,
      trueProbability: 72.8,
      bookmakerOdds: 1.90,
      expectedValue: 15.7,
      status: 'hot',
      model: 'Deep Learning v2.1'
    },
    {
      id: 3,
      sport: 'Tennis',
      match: 'Djokovic vs Nadal',
      league: 'French Open',
      prediction: 'Djokovic Win',
      confidence: 78.9,
      trueProbability: 64.5,
      bookmakerOdds: 2.10,
      expectedValue: 8.3,
      status: 'active',
      model: 'Ensemble Model v1.8'
    }
  ]

  const modelPerformance = [
    { model: 'Neural Network v3.2', accuracy: 87.5, predictions: 1247, profit: 4250 },
    { model: 'Deep Learning v2.1', accuracy: 84.2, predictions: 892, profit: 3180 },
    { model: 'Ensemble Model v1.8', accuracy: 89.1, predictions: 654, profit: 2890 },
    { model: 'Random Forest v2.0', accuracy: 82.7, predictions: 445, profit: 1640 }
  ]

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-500'
    if (confidence >= 80) return 'text-[#00d4aa]'
    if (confidence >= 70) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'hot': return 'bg-red-600 text-white'
      case 'active': return 'bg-[#00d4aa] text-black'
      case 'expired': return 'bg-gray-600 text-white'
      default: return 'bg-blue-600 text-white'
    }
  }

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Header Card */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Brain className="h-8 w-8 text-[#00d4aa] mr-3" />
                    ML Predictions Center
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    AI-powered predictions with confidence scoring and value betting opportunities
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">87.5%</p>
                    <p className="text-sm text-gray-400">Avg Accuracy</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">€12,750</p>
                    <p className="text-sm text-gray-400">Total Profit</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Tabs Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="predictions" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Brain className="h-4 w-4 mr-2" />
                AI Predictions
              </TabsTrigger>
              <TabsTrigger value="models" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <BarChart3 className="h-4 w-4 mr-2" />
                Model Performance
              </TabsTrigger>
              <TabsTrigger value="research" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Target className="h-4 w-4 mr-2" />
                Research Lab
              </TabsTrigger>
            </TabsList>

            <TabsContent value="predictions" className="mt-6">
              <div className="space-y-6">
                {mockPredictions.map((pred) => (
                  <Card key={pred.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-[#00d4aa]/50 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Badge className={getStatusBadge(pred.status)}>
                              {pred.status.toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className="border-gray-600 text-gray-300">
                              {pred.sport}
                            </Badge>
                            <Badge variant="outline" className="border-gray-600 text-gray-300">
                              {pred.model}
                            </Badge>
                          </div>
                          
                          <h3 className="text-lg font-semibold text-white mb-1">{pred.match}</h3>
                          <p className="text-gray-400 text-sm mb-2">{pred.league}</p>
                          
                          <div className="bg-gray-800/50 p-3 rounded-lg mb-3">
                            <p className="text-[#00d4aa] font-semibold">Prediction: {pred.prediction}</p>
                            <p className="text-sm text-gray-400">Bookmaker Odds: {pred.bookmakerOdds}</p>
                          </div>
                        </div>

                        <div className="text-center mx-6">
                          <div className="mb-4">
                            <div className={`text-2xl font-bold ${getConfidenceColor(pred.confidence)}`}>
                              {pred.confidence}%
                            </div>
                            <div className="text-sm text-gray-400">Confidence</div>
                            <Progress value={pred.confidence} className="mt-2 w-24" />
                          </div>
                          
                          <div>
                            <div className="text-lg font-semibold text-white">{pred.trueProbability}%</div>
                            <div className="text-sm text-gray-400">True Probability</div>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="mb-4">
                            <div className="text-2xl font-bold text-[#00d4aa]">+{pred.expectedValue}%</div>
                            <div className="text-sm text-gray-400">Expected Value</div>
                          </div>
                          
                          <div className="space-y-2">
                            <Button className="w-full bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                              Place Bet
                            </Button>
                            <Button variant="outline" className="w-full border-gray-600 text-gray-300">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="models" className="mt-6">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Model Performance Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {modelPerformance.map((model, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="bg-[#00d4aa] p-2 rounded-lg">
                            <Brain className="h-5 w-5 text-black" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white">{model.model}</h3>
                            <p className="text-sm text-gray-400">{model.predictions} predictions made</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-8">
                          <div className="text-center">
                            <p className="text-lg font-bold text-[#00d4aa]">{model.accuracy}%</p>
                            <p className="text-xs text-gray-400">Accuracy</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-bold text-white">€{model.profit}</p>
                            <p className="text-xs text-gray-400">Total Profit</p>
                          </div>
                          <div className="w-32">
                            <Progress value={model.accuracy} className="h-2" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="research" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Model Training</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <Activity className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-white mb-2">Training in Progress</h3>
                      <p className="text-gray-400">Neural Network v3.3 training on latest data</p>
                      <Progress value={67} className="mt-4" />
                      <p className="text-sm text-gray-400 mt-2">67% Complete - ETA: 2h 15m</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-white">Research Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-gray-800/50 rounded-lg">
                        <h4 className="font-semibold text-white">Latest Research</h4>
                        <p className="text-sm text-gray-400">Ensemble models showing 12% improvement in tennis predictions</p>
                      </div>
                      <div className="p-3 bg-gray-800/50 rounded-lg">
                        <h4 className="font-semibold text-white">Data Update</h4>
                        <p className="text-sm text-gray-400">New features: player fatigue metrics, weather conditions</p>
                      </div>
                      <div className="p-3 bg-gray-800/50 rounded-lg">
                        <h4 className="font-semibold text-white">Model Enhancement</h4>
                        <p className="text-sm text-gray-400">Implementing transformer architecture for sequence prediction</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Brain className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">4</div>
                <div className="text-sm text-gray-400">Active Models</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">87.5%</div>
                <div className="text-sm text-gray-400">Average Accuracy</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">3,238</div>
                <div className="text-sm text-gray-400">Total Predictions</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardContent className="p-6 text-center">
                <Zap className="h-8 w-8 text-[#00d4aa] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">12.4%</div>
                <div className="text-sm text-gray-400">Avg Expected Value</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}