import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  TrendingUp, 
  Clock, 
  Zap, 
  Target, 
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Timer
} from 'lucide-react'

interface Opportunity {
  id: string
  sport: string
  match: string
  profit: number
  roi: number
  stake: number
  bookmakers: string[]
  expiry: string
  expiryMinutes: number
  riskLevel: 'low' | 'medium' | 'high'
  confidence: number
  odds1: number
  odds2: number
}

interface LiveOpportunitiesProps {
  className?: string
}

export function LiveOpportunities({ className = '' }: LiveOpportunitiesProps) {
  const [countdown, setCountdown] = useState<{[key: string]: number}>({})
  
  const opportunities: Opportunity[] = [
    {
      id: '1',
      sport: 'Football',
      match: 'Liverpool vs Arsenal',
      profit: 3.2,
      roi: 3.2,
      stake: 1000,
      bookmakers: ['Bet365', 'Pinnacle'],
      expiry: '2h 15m',
      expiryMinutes: 135,
      riskLevel: 'low',
      confidence: 94,
      odds1: 2.1,
      odds2: 2.05
    },
    {
      id: '2',
      sport: 'Basketball', 
      match: 'Lakers vs Warriors',
      profit: 2.8,
      roi: 3.5,
      stake: 800,
      bookmakers: ['Betfair', '1xBet'],
      expiry: '45m',
      expiryMinutes: 45,
      riskLevel: 'medium',
      confidence: 87,
      odds1: 1.95,
      odds2: 2.15
    },
    {
      id: '3',
      sport: 'Tennis',
      match: 'Djokovic vs Nadal',
      profit: 4.1,
      roi: 3.4,
      stake: 1200,
      bookmakers: ['William Hill', 'Unibet'],
      expiry: '1h 30m',
      expiryMinutes: 90,
      riskLevel: 'low',
      confidence: 96,
      odds1: 2.25,
      odds2: 1.98
    },
    {
      id: '4',
      sport: 'Hockey',
      match: 'Rangers vs Bruins',
      profit: 5.2,
      roi: 4.3,
      stake: 1200,
      bookmakers: ['Betway', 'Pinnacle'],
      expiry: '25m',
      expiryMinutes: 25,
      riskLevel: 'high',
      confidence: 78,
      odds1: 2.45,
      odds2: 1.85
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      const newCountdown: {[key: string]: number} = {}
      opportunities.forEach(opp => {
        newCountdown[opp.id] = Math.max(0, (countdown[opp.id] || opp.expiryMinutes * 60) - 1)
      })
      setCountdown(newCountdown)
    }, 1000)

    return () => clearInterval(timer)
  }, [countdown])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`
    } else {
      return `${secs}s`
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-400 border-green-500'
      case 'medium': return 'text-yellow-400 border-yellow-500'
      case 'high': return 'text-red-400 border-red-500'
      default: return 'text-gray-400 border-gray-500'
    }
  }

  const getUrgencyLevel = (minutes: number) => {
    if (minutes < 30) return 'urgent'
    if (minutes < 60) return 'medium'
    return 'normal'
  }

  return (
    <Card className={`bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm ${className}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#00d4aa]" />
            Live Arbitrage Opportunities
            <Badge className="bg-red-500 text-white animate-pulse">LIVE</Badge>
          </CardTitle>
          <div className="text-sm text-gray-400">
            Auto-refresh: 5s
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {opportunities.map((opp) => {
          const timeLeft = countdown[opp.id] || opp.expiryMinutes * 60
          const urgency = getUrgencyLevel(Math.floor(timeLeft / 60))
          
          return (
            <div 
              key={opp.id} 
              className={`p-4 bg-gray-900/50 rounded-lg border border-white/10 hover:border-[#00d4aa]/50 transition-all ${
                urgency === 'urgent' ? 'border-red-500/50 bg-red-500/5' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#00d4aa] rounded-full animate-pulse"></div>
                  <div>
                    <h3 className="font-medium text-white">{opp.match}</h3>
                    <p className="text-sm text-gray-400">{opp.sport}</p>
                  </div>
                  <Badge variant="outline" className={getRiskColor(opp.riskLevel)}>
                    {opp.riskLevel.toUpperCase()}
                  </Badge>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="h-4 w-4 text-[#00d4aa]" />
                    <span className="text-[#00d4aa] font-bold text-lg">€{opp.profit}</span>
                  </div>
                  <div className="text-sm text-gray-400">
                    ROI: {opp.roi}%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-4 text-sm">
                <div>
                  <span className="text-gray-400">Stake:</span>
                  <div className="text-white font-medium">€{opp.stake}</div>
                </div>
                <div>
                  <span className="text-gray-400">Bookmakers:</span>
                  <div className="text-white font-medium">{opp.bookmakers.join(' vs ')}</div>
                </div>
                <div>
                  <span className="text-gray-400">Confidence:</span>
                  <div className="flex items-center gap-2">
                    <Progress value={opp.confidence} className="h-1 flex-1" />
                    <span className="text-white text-xs">{opp.confidence}%</span>
                  </div>
                </div>
                <div>
                  <span className="text-gray-400">Time Left:</span>
                  <div className={`font-medium flex items-center gap-1 ${
                    urgency === 'urgent' ? 'text-red-400' : 
                    urgency === 'medium' ? 'text-yellow-400' : 'text-white'
                  }`}>
                    <Timer className="h-3 w-3" />
                    {formatTime(timeLeft)}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90 flex-1"
                  size="sm"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Execute Now
                </Button>
                <Button 
                  variant="outline" 
                  className="border-white/20 text-white"
                  size="sm"
                >
                  <Target className="h-4 w-4 mr-2" />
                  Calculate
                </Button>
                {urgency === 'urgent' && (
                  <Button 
                    variant="outline" 
                    className="border-red-500 text-red-400"
                    size="sm"
                  >
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Urgent
                  </Button>
                )}
              </div>
            </div>
          )
        })}

        <div className="text-center pt-4 border-t border-white/10">
          <Button variant="outline" className="border-white/20 text-white">
            View All Opportunities ({opportunities.length + 12} more)
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}