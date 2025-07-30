import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Building2, Search, Filter } from 'lucide-react'

const mockBookmakers = [
  { id: 1, name: 'Bet365', status: 'active', coverage: 95, odds: 'excellent' },
  { id: 2, name: 'Pinnacle', status: 'active', coverage: 88, odds: 'excellent' },
  { id: 3, name: 'Betfair', status: 'active', coverage: 82, odds: 'good' },
  { id: 4, name: '1xBet', status: 'maintenance', coverage: 76, odds: 'good' },
  { id: 5, name: 'William Hill', status: 'active', coverage: 71, odds: 'average' }
]

export default function Bookmakers() {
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
                    <Building2 className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Bookmaker Management
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Monitor 400+ bookmakers and their coverage
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Input placeholder="Search bookmakers..." className="w-64" />
                  <Button variant="outline" className="border-gray-600">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 gap-4">
            {mockBookmakers.map((bookmaker) => (
              <Card key={bookmaker.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-[#00d4aa]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{bookmaker.name}</h3>
                        <div className="flex items-center space-x-4 mt-1">
                          <Badge 
                            variant={bookmaker.status === 'active' ? 'default' : 'destructive'}
                            className={bookmaker.status === 'active' ? 'bg-[#00d4aa] text-black' : ''}
                          >
                            {bookmaker.status}
                          </Badge>
                          <span className="text-sm text-gray-400">
                            Coverage: {bookmaker.coverage}%
                          </span>
                          <span className="text-sm text-gray-400">
                            Odds: {bookmaker.odds}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" className="border-gray-600">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}