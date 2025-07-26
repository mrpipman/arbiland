import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  Brain, 
  Target, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Activity,
  Zap,
  Award
} from 'lucide-react';
import { formatPercentage } from '@/utils/format';

interface AnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  prediction: {
    id: string;
    event: string;
    market: string;
    sport: string;
    expectedValue: number;
    confidence: number;
    trueProb: number;
    bookmakerOdds: number;
    impliedProb: number;
    modelVersion: string;
  };
}

export function AnalysisModal({ isOpen, onClose, prediction }: AnalysisModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Calculate additional analysis metrics
  const valueGrade = prediction.expectedValue > 15 ? 'A+' : 
                    prediction.expectedValue > 10 ? 'A' :
                    prediction.expectedValue > 5 ? 'B+' : 'B';

  const confidenceLevel = prediction.confidence > 85 ? 'Very High' :
                         prediction.confidence > 70 ? 'High' :
                         prediction.confidence > 55 ? 'Medium' : 'Low';

  const riskScore = 100 - prediction.confidence;
  const recommendedStake = prediction.expectedValue > 10 && prediction.confidence > 75 ? 'High' :
                          prediction.expectedValue > 5 && prediction.confidence > 60 ? 'Medium' : 'Low';

  // Mock historical performance data
  const modelPerformance = {
    accuracy: 78.5,
    totalPredictions: 1247,
    profitablePredictions: 979,
    avgROI: 12.3,
    winRate: 78.5,
    sharpeRatio: 1.42
  };

  const factors = [
    { name: 'Team Form', impact: 85, positive: true },
    { name: 'Head-to-Head', impact: 72, positive: true },
    { name: 'Home Advantage', impact: 68, positive: false },
    { name: 'Injury Reports', impact: 90, positive: false },
    { name: 'Weather Conditions', impact: 45, positive: true },
    { name: 'Market Sentiment', impact: 62, positive: true }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl bg-[#0B193D] border border-white/10 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-white text-xl">
            <Brain className="w-6 h-6 mr-3 text-[#00d4aa]" />
            ML Analysis - {prediction.event}
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 bg-white/5">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="factors" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Key Factors
            </TabsTrigger>
            <TabsTrigger value="model" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Model Data
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              Recommendations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Prediction Summary */}
              <Card className="bg-white/5 border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Target className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Prediction Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-[#00d4aa]">
                        +{formatPercentage(prediction.expectedValue / 100)}
                      </div>
                      <div className="text-gray-300 text-sm">Expected Value</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-white">
                        {prediction.confidence}%
                      </div>
                      <div className="text-gray-300 text-sm">Confidence</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Value Grade:</span>
                      <Badge 
                        variant="outline" 
                        className={`${valueGrade.includes('A') ? 'border-green-400 text-green-400' : 'border-yellow-400 text-yellow-400'}`}
                      >
                        {valueGrade}
                      </Badge>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Confidence Level:</span>
                      <span className={`font-semibold ${
                        confidenceLevel === 'Very High' ? 'text-green-400' :
                        confidenceLevel === 'High' ? 'text-blue-400' :
                        confidenceLevel === 'Medium' ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {confidenceLevel}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Risk Score:</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={riskScore} className="w-20 h-2" />
                        <span className="text-white font-semibold">{riskScore}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Probability Comparison */}
              <Card className="bg-white/5 border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Probability Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-300">True Probability</span>
                        <span className="text-[#00d4aa] font-bold">
                          {formatPercentage(prediction.trueProb)}
                        </span>
                      </div>
                      <Progress value={prediction.trueProb * 100} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-gray-300">Implied Probability</span>
                        <span className="text-yellow-400 font-bold">
                          {formatPercentage(prediction.impliedProb)}
                        </span>
                      </div>
                      <Progress value={prediction.impliedProb * 100} className="h-3" />
                    </div>

                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300">Bookmaker Odds:</span>
                        <span className="text-white font-bold text-lg">{prediction.bookmakerOdds}</span>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-[#00d4aa]/10 to-green-600/10 rounded-lg p-3 border border-[#00d4aa]/20">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="w-4 h-4 text-[#00d4aa]" />
                        <span className="text-white font-semibold">
                          {prediction.trueProb > prediction.impliedProb ? 'Value Detected' : 'No Clear Value'}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="factors" className="space-y-4">
            <Card className="bg-white/5 border border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Key Factors Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {factors.map((factor, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-medium">{factor.name}</span>
                        <div className="flex items-center space-x-2">
                          <span className={`text-sm ${factor.positive ? 'text-green-400' : 'text-red-400'}`}>
                            {factor.positive ? 'Positive' : 'Negative'}
                          </span>
                          {factor.positive ? 
                            <CheckCircle className="w-4 h-4 text-green-400" /> : 
                            <AlertTriangle className="w-4 h-4 text-red-400" />
                          }
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Progress value={factor.impact} className="flex-1 h-2" />
                        <span className="text-white font-semibold">{factor.impact}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="model" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/5 border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Model Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#00d4aa]">
                        {modelPerformance.accuracy}%
                      </div>
                      <div className="text-gray-300 text-sm">Accuracy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">
                        {formatPercentage(modelPerformance.avgROI / 100)}
                      </div>
                      <div className="text-gray-300 text-sm">Avg ROI</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Total Predictions:</span>
                      <span className="text-white">{modelPerformance.totalPredictions.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Profitable:</span>
                      <span className="text-green-400">{modelPerformance.profitablePredictions.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Sharpe Ratio:</span>
                      <span className="text-white">{modelPerformance.sharpeRatio}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-[#00d4aa]" />
                    Model Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Model Version:</span>
                      <Badge variant="outline" className="border-purple-400 text-purple-400">
                        {prediction.modelVersion}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Sport:</span>
                      <Badge variant="outline" className="border-blue-400 text-blue-400">
                        {prediction.sport}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Market Type:</span>
                      <span className="text-white">{prediction.market}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Training Data:</span>
                      <span className="text-white">50K+ matches</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Last Updated:</span>
                      <span className="text-white">2 hours ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="recommendations" className="space-y-4">
            <Card className="bg-white/5 border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Award className="w-5 h-5 mr-2 text-[#00d4aa]" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gradient-to-r from-[#00d4aa]/10 to-green-600/10 rounded-lg p-4 border border-[#00d4aa]/20">
                  <h4 className="font-semibold text-white mb-2">Recommended Action</h4>
                  <p className="text-gray-300 mb-3">
                    Based on our analysis, this bet shows <strong className="text-[#00d4aa]">
                    {prediction.expectedValue > 10 ? 'excellent' : 'good'} value potential
                    </strong> with {confidenceLevel.toLowerCase()} confidence.
                  </p>
                  <div className="flex items-center space-x-4">
                    <div>
                      <span className="text-gray-300">Recommended Stake:</span>
                      <span className={`ml-2 font-semibold ${
                        recommendedStake === 'High' ? 'text-green-400' :
                        recommendedStake === 'Medium' ? 'text-yellow-400' : 'text-orange-400'
                      }`}>
                        {recommendedStake}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <h5 className="font-semibold text-white mb-2 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                      Positives
                    </h5>
                    <ul className="space-y-1 text-sm text-gray-300">
                      <li>• High expected value (+{formatPercentage(prediction.expectedValue / 100)})</li>
                      <li>• Strong model confidence ({prediction.confidence}%)</li>
                      <li>• Proven model performance</li>
                      <li>• Favorable market conditions</li>
                    </ul>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <h5 className="font-semibold text-white mb-2 flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-2 text-yellow-400" />
                      Considerations
                    </h5>
                    <ul className="space-y-1 text-sm text-gray-300">
                      <li>• Standard betting variance applies</li>
                      <li>• Monitor line movements</li>
                      <li>• Consider bankroll management</li>
                      <li>• Verify injury reports</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex space-x-2">
              <Button 
                className="flex-1 bg-[#00d4aa] text-white hover:bg-[#00d4aa]/90"
                onClick={() => {
                  console.log('Placing bet based on analysis:', prediction);
                }}
              >
                <Target className="w-4 h-4 mr-2" />
                Place Recommended Bet
              </Button>
              <Button 
                variant="outline" 
                onClick={onClose}
                className="border-white/20 text-white hover:bg-white/10"
              >
                Close Analysis
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}