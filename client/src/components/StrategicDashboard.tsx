import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { formatCurrency, formatPercentage } from '@/utils/format';
import { 
  TrendingUp, 
  TrendingDown, 
  Shield, 
  Target, 
  AlertTriangle,
  Crown,
  Zap,
  Brain,
  BarChart3,
  PieChart
} from 'lucide-react';

// Portfolio Intelligence Component
export function PortfolioIntelligence() {
  const portfolioData = {
    totalBalance: 47850,
    totalProfit: 12340,
    monthlyROI: 18.7,
    riskScore: 32,
    diversificationScore: 87,
    activePositions: 156,
    dailyProfit: 1247,
    weeklyTrend: 5.3
  };

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Crown className="w-5 h-5 mr-3 text-oddsjam-accent" />
          Portfolio Intelligence
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-oddsjam-accent">
              {formatCurrency(portfolioData.totalBalance)}
            </div>
            <div className="text-gray-300 text-sm">Total Balance</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              +{formatCurrency(portfolioData.totalProfit)}
            </div>
            <div className="text-gray-300 text-sm">Total Profit</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">
              {formatPercentage(portfolioData.monthlyROI / 100)}
            </div>
            <div className="text-gray-300 text-sm">Monthly ROI</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">
              {portfolioData.activePositions}
            </div>
            <div className="text-gray-300 text-sm">Active Positions</div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300">Risk Exposure</span>
              <span className="text-white font-semibold">{portfolioData.riskScore}%</span>
            </div>
            <Progress value={portfolioData.riskScore} className="h-2" />
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300">Diversification Score</span>
              <span className="text-white font-semibold">{portfolioData.diversificationScore}%</span>
            </div>
            <Progress value={portfolioData.diversificationScore} className="h-2" />
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-gray-300 text-sm">Weekly trend: +{portfolioData.weeklyTrend}%</span>
          </div>
          <Button size="sm" className="oddsjam-button">
            <BarChart3 className="w-4 h-4 mr-1" />
            Deep Analysis
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Strategic Insights Component
export function StrategicInsights() {
  const insights = [
    {
      type: 'opportunity',
      title: 'Tennis Markets Undervalued',
      description: 'ATP tournaments showing 23% higher EV than football',
      action: 'Increase tennis allocation',
      confidence: 87,
      icon: Target
    },
    {
      type: 'risk',
      title: 'Basketball Exposure High',
      description: '43% of portfolio concentrated in NBA markets',
      action: 'Consider diversification',
      confidence: 92,
      icon: AlertTriangle
    },
    {
      type: 'performance',
      title: 'Live Betting Outperforming',
      description: 'In-play opportunities showing 31% higher ROI',
      action: 'Optimize for speed execution',
      confidence: 76,
      icon: Zap
    }
  ];

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <Brain className="w-5 h-5 mr-3 text-oddsjam-accent" />
          Strategic AI Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight, index) => {
            const IconComponent = insight.icon;
            return (
              <div key={index} className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      insight.type === 'opportunity' ? 'bg-green-400/10' :
                      insight.type === 'risk' ? 'bg-red-400/10' : 'bg-blue-400/10'
                    }`}>
                      <IconComponent className={`w-4 h-4 ${
                        insight.type === 'opportunity' ? 'text-green-400' :
                        insight.type === 'risk' ? 'text-red-400' : 'text-blue-400'
                      }`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{insight.title}</h4>
                      <p className="text-white text-sm">{insight.description}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-gray-400 text-white bg-gray-700/50 flex items-center justify-center">
                    <span className="text-white">{insight.confidence}% conf.</span>
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-oddsjam-accent text-sm font-medium">{insight.action}</span>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-white/20 text-white hover:bg-white/10"
                    onClick={() => {
                      console.log(`Applied action: ${insight.action} for ${insight.title}`);
                      // Implementa la logica specifica per ogni insight
                      if (insight.type === 'opportunity') {
                        window.location.href = '/matcher?sport=tennis';
                      } else if (insight.type === 'risk') {
                        window.location.href = '/analytics?view=portfolio';
                      } else {
                        window.location.href = '/opportunities?filter=live';
                      }
                    }}
                  >
                    Apply
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

// Quick Access Dashboard
export function QuickAccessDashboard() {
  const quickActions = [
    { title: 'Speed Trading', subtitle: 'Live opportunities', icon: Zap, route: '/opportunities', color: 'red' },
    { title: 'AI Predictions', subtitle: 'Value betting', icon: Brain, route: '/predictions', color: 'purple' },
    { title: 'Dutch Matcher', subtitle: 'Stake calculator', icon: Target, route: '/matcher', color: 'green' },
    { title: 'Analytics', subtitle: 'Performance data', icon: BarChart3, route: '/analytics', color: 'blue' }
  ];

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center text-white">
          <PieChart className="w-5 h-5 mr-3 text-oddsjam-accent" />
          Quick Access
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <Button
                key={index}
                variant="outline"
                className="h-auto p-4 border-white/20 hover:bg-white/10 flex-col items-start text-left"
                onClick={() => window.location.href = action.route}
              >
                <div className="flex items-center space-x-2 mb-2">
                  <IconComponent className={`w-4 h-4 text-${action.color}-400`} />
                  <span className="text-white font-semibold">{action.title}</span>
                </div>
                <span className="text-gray-300 text-xs">{action.subtitle}</span>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}