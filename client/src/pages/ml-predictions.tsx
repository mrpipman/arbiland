import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BettingTypeTabs } from '@/components/BettingTypeTabs';
import { 
  Brain, 
  Target, 
  TrendingUp, 
  BarChart3, 
  Clock,
  Zap,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

// Inline format functions
const formatCurrency = (amount: number) => `€${amount.toLocaleString()}`;
const formatPercentage = (decimal: number) => `${(decimal * 100).toFixed(1)}%`;

interface MLPrediction {
  id: string;
  sport: string;
  event: string;
  market: string;
  prediction: 'home' | 'away' | 'draw';
  confidence: number;
  aiProb: number;
  bookmakerOdds: number;
  impliedProb: number;
  valuePercentage: number;
  modelAccuracy: number;
  timeToEvent: number;
  keyFactors: string[];
}

export default function MLPredictions() {
  const [selectedModel, setSelectedModel] = useState('ensemble');
  const [minConfidence, setMinConfidence] = useState(75);
  const [sportFilter, setSportFilter] = useState('all');

  // Fetch ML predictions
  const { data: predictions = [], isLoading } = useQuery({
    queryKey: ['/api/ml-predictions', selectedModel, minConfidence, sportFilter],
    refetchInterval: 30000, // 30 second refresh for predictions
  });

  // Enhanced mock predictions data
  const mockPredictions: MLPrediction[] = [
    {
      id: '1',
      sport: 'Football',
      event: 'Manchester City vs Liverpool',
      market: 'Match Winner',
      prediction: 'home',
      confidence: 89.2,
      aiProb: 0.547,
      bookmakerOdds: 2.10,
      impliedProb: 0.476,
      valuePercentage: 14.9,
      modelAccuracy: 76.8,
      timeToEvent: 14400, // 4 hours
      keyFactors: ['Home advantage', 'Recent form', 'Injury updates', 'Head-to-head']
    },
    {
      id: '2',
      sport: 'Tennis',
      event: 'Djokovic vs Alcaraz - French Open',
      market: 'Match Winner',
      prediction: 'away',
      confidence: 92.7,
      aiProb: 0.618,
      bookmakerOdds: 1.95,
      impliedProb: 0.513,
      valuePercentage: 20.5,
      modelAccuracy: 82.1,
      timeToEvent: 3600, // 1 hour
      keyFactors: ['Surface preference', 'Fitness levels', 'Previous encounters', 'Tournament pressure']
    },
    {
      id: '3',
      sport: 'Basketball',
      event: 'Lakers vs Warriors',
      market: 'Total Points Over/Under',
      prediction: 'home',
      confidence: 78.4,
      aiProb: 0.524,
      bookmakerOdds: 1.87,
      impliedProb: 0.535,
      valuePercentage: -2.1,
      modelAccuracy: 71.3,
      timeToEvent: 7200, // 2 hours
      keyFactors: ['Pace of play', 'Defensive metrics', 'Key player status', 'Rest days']
    },
    {
      id: '4',
      sport: 'Ice Hockey',
      event: 'Rangers vs Bruins',
      market: 'Total Goals Over 5.5',
      prediction: 'away',
      confidence: 85.6,
      aiProb: 0.592,
      bookmakerOdds: 2.25,
      impliedProb: 0.444,
      valuePercentage: 33.3,
      modelAccuracy: 74.9,
      timeToEvent: 10800, // 3 hours
      keyFactors: ['Goalie performance', 'Power play efficiency', 'Recent scoring trends', 'Venue factors']
    }
  ];

  const formatTimeToEvent = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'text-green-400';
    if (confidence >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getValueColor = (value: number) => {
    if (value > 10) return 'text-green-400';
    if (value > 0) return 'text-blue-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Brain className="w-8 h-8 text-[#00d4aa]" />
                <div>
                  <CardTitle className="text-2xl font-bold text-white">Intelligence Center</CardTitle>
                  <p className="text-gray-300">AI-powered predictions • Machine learning models • Value betting intelligence</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="border-purple-400 text-purple-400">
                  <Brain className="w-3 h-3 mr-1" />
                  ML ACTIVE
                </Badge>
                <Badge variant="outline" className="border-green-400 text-green-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                  LIVE ANALYSIS
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Betting Type Tabs */}
        <BettingTypeTabs currentPage="hidden" />

        {/* Model Selection & Filters */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div>
                  <label className="text-white text-sm font-medium">Model Selection:</label>
                  <select 
                    value={selectedModel} 
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="ml-2 bg-white/5 border border-white/10 text-white rounded px-3 py-1"
                  >
                    <option value="ensemble">🧠 Ensemble AI (Recommended)</option>
                    <option value="neural">🔗 Neural Network</option>
                    <option value="random-forest">🌳 Random Forest</option>
                    <option value="xgboost">⚡ XGBoost</option>
                  </select>
                </div>
                
                <div>
                  <label className="text-white text-sm font-medium">Min Confidence:</label>
                  <select 
                    value={minConfidence} 
                    onChange={(e) => setMinConfidence(parseInt(e.target.value))}
                    className="ml-2 bg-white/5 border border-white/10 text-white rounded px-3 py-1"
                  >
                    <option value={60}>60%</option>
                    <option value={70}>70%</option>
                    <option value={75}>75%</option>
                    <option value={80}>80%</option>
                    <option value={85}>85%</option>
                  </select>
                </div>

                <div>
                  <label className="text-white text-sm font-medium">Sport:</label>
                  <select 
                    value={sportFilter} 
                    onChange={(e) => setSportFilter(e.target.value)}
                    className="ml-2 bg-white/5 border border-white/10 text-white rounded px-3 py-1"
                  >
                    <option value="all">All Sports</option>
                    <option value="football">⚽ Football</option>
                    <option value="tennis">🎾 Tennis</option>
                    <option value="basketball">🏀 Basketball</option>
                    <option value="hockey">🏒 Ice Hockey</option>
                  </select>
                </div>
              </div>
              
              <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white">
                <Target className="w-4 h-4 mr-2" />
                Update Models
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* AI Predictions Grid */}
        <div className="grid grid-cols-1 gap-4">
          {mockPredictions.map((prediction) => (
            <Card key={prediction.id} className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm hover:bg-white/10 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline" className="border-blue-400 text-blue-400">
                      {prediction.sport}
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={`border-${prediction.confidence >= 85 ? 'green' : prediction.confidence >= 70 ? 'yellow' : 'red'}-400 text-${prediction.confidence >= 85 ? 'green' : prediction.confidence >= 70 ? 'yellow' : 'red'}-400`}
                    >
                      {prediction.confidence}% CONFIDENCE
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={`${getValueColor(prediction.valuePercentage)} ${prediction.valuePercentage > 0 ? 'border-green-400' : 'border-red-400'}`}
                    >
                      {prediction.valuePercentage > 0 ? '+' : ''}{prediction.valuePercentage}% VALUE
                    </Badge>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-gray-400 text-sm">Time to Event</div>
                    <div className="text-white font-medium">{formatTimeToEvent(prediction.timeToEvent)}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-white mb-1">{prediction.event}</h3>
                  <p className="text-gray-300">{prediction.market}</p>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-[#00d4aa] text-sm font-medium">AI Probability</div>
                    <div className="text-white text-xl font-bold">{formatPercentage(prediction.aiProb)}</div>
                    <Progress value={prediction.aiProb * 100} className="mt-2" />
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-blue-400 text-sm font-medium">Bookmaker Odds</div>
                    <div className="text-white text-xl font-bold">{prediction.bookmakerOdds}</div>
                    <div className="text-gray-400 text-sm mt-1">Implied: {formatPercentage(prediction.impliedProb)}</div>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-yellow-400 text-sm font-medium">Model Accuracy</div>
                    <div className="text-white text-xl font-bold">{prediction.modelAccuracy}%</div>
                    <div className="text-gray-400 text-sm mt-1">Historical</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-white text-sm font-medium mb-2">Key Factors Analysis:</div>
                  <div className="flex flex-wrap gap-2">
                    {prediction.keyFactors.map((factor, index) => (
                      <Badge key={index} variant="outline" className="border-gray-400 text-gray-300 text-xs">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`text-sm ${getConfidenceColor(prediction.confidence)}`}>
                      <Target className="w-4 h-4 inline mr-1" />
                      {prediction.confidence >= 85 ? 'HIGH CONFIDENCE' : prediction.confidence >= 70 ? 'MEDIUM CONFIDENCE' : 'LOW CONFIDENCE'}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                      <BarChart3 className="w-4 h-4 mr-1" />
                      Details
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-[#00d4aa] hover:bg-[#00c199] text-white"
                      disabled={prediction.valuePercentage <= 0}
                    >
                      {prediction.valuePercentage > 0 ? (
                        <>
                          <Zap className="w-4 h-4 mr-1" />
                          Place Bet
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-4 h-4 mr-1" />
                          No Value
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Model Performance Stats */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Model Performance Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">89.2%</div>
                <div className="text-gray-300">Overall Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">147</div>
                <div className="text-gray-300">Predictions Today</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">+€2,847</div>
                <div className="text-gray-300">Value Generated</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">76.4%</div>
                <div className="text-gray-300">Hit Rate (7 days)</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}