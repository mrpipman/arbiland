import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { formatCurrency, formatPercentage } from '@/utils/format';
import { 
  Brain, 
  TrendingUp, 
  Target, 
  Zap, 
  BarChart3,
  Activity,
  Lightbulb,
  ChartLine,
  Award,
  AlertCircle
} from 'lucide-react';
import { BettingTypeTabs } from '@/components/BettingTypeTabs';
import { AnalysisModal } from '@/components/AnalysisModal';

interface Prediction {
  id: string;
  event: string;
  sport: string;
  market: string;
  trueProb: number;
  bookmakerOdds: number;
  impliedProb: number;
  expectedValue: number;
  confidence: number;
  modelVersion: string;
  lastUpdated: string;
}

interface ModelPerformance {
  name: string;
  accuracy: number;
  roi: number;
  predictions: number;
  successRate: number;
}

export default function MLPredictions() {
  const [activeTab, setActiveTab] = useState('predictions');
  const [sport, setSport] = useState('all');
  const [minEV, setMinEV] = useState('');
  const [minConfidence, setMinConfidence] = useState('70');
  const [analysisModal, setAnalysisModal] = useState<{isOpen: boolean, prediction: Prediction | null}>({
    isOpen: false,
    prediction: null
  });

  // Enhanced ML predictions data for Intelligence Center
  const mockPredictions: Prediction[] = [
    {
      id: '1',
      event: 'Manchester City vs Arsenal',
      sport: 'Football',
      market: 'Match Winner - City',
      trueProb: 0.68,
      bookmakerOdds: 1.75,
      impliedProb: 0.57,
      expectedValue: 19.0,
      confidence: 87,
      modelVersion: 'Neural-v3.2',
      lastUpdated: '2 minutes ago'
    },
    {
      id: '2',
      event: 'Lakers vs Warriors',
      sport: 'Basketball', 
      market: 'Total Points Over 225.5',
      trueProb: 0.61,
      bookmakerOdds: 1.95,
      impliedProb: 0.51,
      expectedValue: 19.0,
      confidence: 76,
      modelVersion: 'XGBoost-v2.1',
      lastUpdated: '5 minutes ago'
    },
    {
      id: '3',
      event: 'Djokovic vs Alcaraz',
      sport: 'Tennis',
      market: 'Match Winner - Djokovic',
      trueProb: 0.45,
      bookmakerOdds: 2.60,
      impliedProb: 0.38,
      expectedValue: 17.0,
      confidence: 82,
      modelVersion: 'Ensemble-v1.8',
      lastUpdated: '1 minute ago'
    }
  ];

  const mockModels: ModelPerformance[] = [
    { name: 'Neural-v3.2', accuracy: 68.5, roi: 12.3, predictions: 1247, successRate: 71.2 },
    { name: 'XGBoost-v2.1', accuracy: 65.8, roi: 9.7, predictions: 890, successRate: 68.9 },
    { name: 'Ensemble-v1.8', accuracy: 71.2, roi: 15.1, predictions: 2156, successRate: 73.6 },
    { name: 'LSTM-Sports', accuracy: 63.4, roi: 8.2, predictions: 567, successRate: 66.1 }
  ];

  const getEVColor = (ev: number) => {
    if (ev > 15) return 'text-green-400';
    if (ev > 5) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence > 80) return 'bg-green-400';
    if (confidence > 60) return 'bg-yellow-400';
    return 'bg-red-400';
  };

  return (
    <div className="min-h-screen bg-oddsjam-navy p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Brain className="w-8 h-8 text-oddsjam-accent" />
              <div>
                <CardTitle className="text-2xl font-bold text-white">Intelligence Center</CardTitle>
                <p className="text-gray-300">AI-powered predictions • Advanced analytics • Research laboratory</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="border-purple-400 text-purple-400">
                <Activity className="w-3 h-3 mr-1" />
                4 Models Active
              </Badge>
              <Badge variant="outline" className="border-green-400 text-green-400">
                <ChartLine className="w-3 h-3 mr-1" />
                68% Accuracy
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        {/* Tabs Navigation - Seconda sezione */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-6">
          <CardContent className="p-6">
            <TabsList className="grid w-full grid-cols-4 bg-white/5">
              <TabsTrigger value="predictions" className="data-[state=active]:bg-oddsjam-accent data-[state=active]:text-white">
                <Target className="w-4 h-4 mr-2" />
                Value Predictions
              </TabsTrigger>
              <TabsTrigger value="models" className="data-[state=active]:bg-oddsjam-accent data-[state=active]:text-white">
                <Brain className="w-4 h-4 mr-2" />
                Model Performance
              </TabsTrigger>
              <TabsTrigger value="research" className="data-[state=active]:bg-oddsjam-accent data-[state=active]:text-white">
                <Lightbulb className="w-4 h-4 mr-2" />
                Research Lab
              </TabsTrigger>
              <TabsTrigger value="insights" className="data-[state=active]:bg-oddsjam-accent data-[state=active]:text-white">
                <Award className="w-4 h-4 mr-2" />
                AI Insights
              </TabsTrigger>
            </TabsList>
          </CardContent>
        </Card>

        {/* Betting Type Tabs - Terza sezione con spazio extra */}
        <div className="mb-8">
          <BettingTypeTabs currentPage="hidden" />
        </div>

        <TabsContent value="predictions">
          {/* Filters */}
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm mb-6">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <Select value={sport} onValueChange={setSport}>
                  <SelectTrigger className="w-48 bg-white/5 border-white/10">
                    <SelectValue placeholder="Select sport" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sports</SelectItem>
                    <SelectItem value="football">⚽ Football</SelectItem>
                    <SelectItem value="basketball">🏀 Basketball</SelectItem>
                    <SelectItem value="tennis">🎾 Tennis</SelectItem>
                  </SelectContent>
                </Select>
                
                <Input
                  placeholder="Min EV %"
                  value={minEV}
                  onChange={(e) => setMinEV(e.target.value)}
                  className="w-32 bg-white/5 border-white/10 text-white"
                />

                <Input
                  placeholder="Min Confidence"
                  value={minConfidence}
                  onChange={(e) => setMinConfidence(e.target.value)}
                  className="w-32 bg-white/5 border-white/10 text-white"
                />
                
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Brain className="w-4 h-4 mr-2" />
                  AI Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Predictions Grid */}
          <div className="grid grid-cols-1 gap-4">
            {mockPredictions.map((prediction) => (
              <Card key={prediction.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline" className="border-blue-400 text-blue-400">
                        {prediction.sport}
                      </Badge>
                      <Badge variant="outline" className="border-purple-400 text-purple-400">
                        {prediction.modelVersion}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${getEVColor(prediction.expectedValue)}`}>
                          +{formatPercentage(prediction.expectedValue / 100)}
                        </div>
                        <div className="text-gray-400 text-sm">Expected Value</div>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <Progress 
                            value={prediction.confidence} 
                            className="w-16 h-2"
                          />
                          <span className="text-white font-bold">{prediction.confidence}%</span>
                        </div>
                        <div className="text-gray-400 text-sm">Confidence</div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-white mb-1">{prediction.event}</h3>
                    <p className="text-gray-300">{prediction.market}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <div className="text-oddsjam-accent font-bold text-lg">
                        {formatPercentage(prediction.trueProb)}
                      </div>
                      <div className="text-gray-300 text-sm">True Probability</div>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <div className="text-white font-bold text-lg">
                        {prediction.bookmakerOdds}
                      </div>
                      <div className="text-gray-300 text-sm">Bookmaker Odds</div>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <div className="text-yellow-400 font-bold text-lg">
                        {formatPercentage(prediction.impliedProb)}
                      </div>
                      <div className="text-gray-300 text-sm">Implied Probability</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-400 text-sm">Updated {prediction.lastUpdated}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-white/20 text-white hover:bg-white/10"
                        onClick={() => {
                          setAnalysisModal({ isOpen: true, prediction });
                        }}
                      >
                        <BarChart3 className="w-4 h-4 mr-1" />
                        Analysis
                      </Button>
                      <Button size="sm" className="oddsjam-button">
                        <Target className="w-4 h-4 mr-1" />
                        Place Bet
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="models">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockModels.map((model) => (
              <Card key={model.name} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    {model.name}
                    <Badge variant="outline" className={`${model.accuracy > 70 ? 'border-green-400 text-green-400' : 'border-yellow-400 text-yellow-400'}`}>
                      {model.accuracy}% Accuracy
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-oddsjam-accent">
                        {formatPercentage(model.roi / 100)}
                      </div>
                      <div className="text-gray-300">ROI</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">
                        {model.predictions.toLocaleString()}
                      </div>
                      <div className="text-gray-300">Predictions</div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300">Success Rate</span>
                      <span className="text-white font-semibold">{model.successRate}%</span>
                    </div>
                    <Progress value={model.successRate} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="research">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">Research Lab - Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Lightbulb className="w-16 h-16 text-oddsjam-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Strategy Backtesting</h3>
                <p className="text-gray-300 max-w-md mx-auto">
                  Advanced backtesting engine for validating betting strategies with historical data.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white">AI Insights - Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Award className="w-16 h-16 text-oddsjam-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Personalized Recommendations</h3>
                <p className="text-gray-300 max-w-md mx-auto">
                  AI-driven betting suggestions based on your performance and preferences.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Analysis Modal */}
      {analysisModal.prediction && (
        <AnalysisModal
          isOpen={analysisModal.isOpen}
          onClose={() => setAnalysisModal({ isOpen: false, prediction: null })}
          prediction={analysisModal.prediction}
        />
      )}
      </div>
    </div>
  );
}