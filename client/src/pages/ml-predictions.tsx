import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Brain, TrendingUp, Target, Zap } from 'lucide-react'

const mockPredictions = [
  {
    id: 1,
    match: 'Liverpool vs Arsenal',
    sport: 'Football',
    prediction: 'Liverpool Win',
    confidence: 87.5,
    probability: 0.652,
    expectedValue: '+12.3%',
    model: 'Advanced Neural Network'
  },
  {
    id: 2,
    match: 'Lakers vs Warriors',
    sport: 'Basketball',
    prediction: 'Over 225.5 Points',
    confidence: 73.2,
    probability: 0.584,
    expectedValue: '+8.7%',
    model: 'Ensemble Predictor'
  }
]

export default function MLPredictions() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <Brain className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Intelligence Center
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    AI-powered value betting and predictive analytics
                  </p>
                </div>
                <Badge className="bg-[#00d4aa] text-black px-3 py-1">
                  <Zap className="h-4 w-4 mr-1" />
                  AI Powered
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Model Performance */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Target className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Model Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-[#00d4aa] mb-2">91.7%</div>
                <Progress value={91.7} className="mb-2" />
                <p className="text-sm text-gray-400">Last 30 days</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <TrendingUp className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Expected Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-[#00d4aa] mb-2">+18.4%</div>
                <p className="text-sm text-gray-400">Average EV per bet</p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-white flex items-center">
                  <Brain className="h-5 w-5 text-[#00d4aa] mr-2" />
                  Active Models
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white mb-2">7</div>
                <p className="text-sm text-gray-400">Neural networks running</p>
              </CardContent>
            </Card>
          </div>

          {/* Predictions */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white">AI Predictions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPredictions.map((prediction) => (
                  <div key={prediction.id} className="p-4 bg-black/20 rounded-lg border border-gray-700">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline" className="border-[#00d4aa] text-[#00d4aa]">
                            {prediction.sport}
                          </Badge>
                          <h3 className="font-semibold text-white">{prediction.match}</h3>
                        </div>
                        <p className="text-sm text-gray-400 mt-1">Model: {prediction.model}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#00d4aa]">
                          {prediction.expectedValue}
                        </div>
                        <div className="text-sm text-gray-400">Expected Value</div>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-gray-400">Prediction</p>
                        <p className="font-semibold text-white">{prediction.prediction}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Confidence</p>
                        <div className="flex items-center space-x-2">
                          <Progress value={prediction.confidence} className="flex-1 h-2" />
                          <span className="text-white text-sm">{prediction.confidence}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">True Probability</p>
                        <p className="font-semibold text-white">{(prediction.probability * 100).toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}