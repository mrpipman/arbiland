
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { apiRequest } from '@/lib/queryClient';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { 
  Gift, 
  TrendingUp, 
  Clock, 
  MapPin,
  ExternalLink,
  Star,
  DollarSign
} from 'lucide-react';

interface BonusOffer {
  id: string;
  bookmakerId: string;
  bookmakerName: string;
  title: string;
  description: string;
  value: number;
  currency: string;
  type: string;
  minDeposit?: number;
  maxBonus?: number;
  wagering: number;
  validUntil: string;
  affiliateUrl: string;
  isRecommended: boolean;
}

export default function BonusesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [claimedBonuses, setClaimedBonuses] = useState<Set<string>>(new Set());

  const { data: bonuses = [], isLoading } = useQuery({
    queryKey: ['/api/bonuses/available'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/bonuses/available');
      return response.data as BonusOffer[];
    },
    enabled: !!user,
  });

  const handleClaimBonus = async (bonus: BonusOffer) => {
    try {
      // Track the bonus claim
      await apiRequest('POST', '/api/bonuses/claim', {
        bonusId: bonus.id,
        bookmakerId: bonus.bookmakerId
      });

      setClaimedBonuses(prev => new Set([...prev, bonus.id]));
      
      // Open bookmaker in new tab with affiliate tracking
      window.open(bonus.affiliateUrl, '_blank');
      
      toast({
        title: "Bonus Tracked!",
        description: `${bonus.title} - Registrati ora per ottenere il bonus!`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to track bonus claim",
        variant: "destructive",
      });
    }
  };

  const getBonusTypeColor = (type: string) => {
    switch (type) {
      case 'welcome': return 'bg-green-100 text-green-800';
      case 'deposit_match': return 'bg-blue-100 text-blue-800';
      case 'free_bet': return 'bg-purple-100 text-purple-800';
      case 'cashback': return 'bg-orange-100 text-orange-800';
      case 'odds_boost': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B193D] p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="bg-white/5 border border-white/10 animate-pulse">
                <CardContent className="p-6">
                  <div className="h-48 bg-white/10 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <Gift className="w-8 h-8 text-[#00d4aa]" />
                  Bonus Bookmaker Disponibili
                </h1>
                <p className="text-gray-300 mt-2">
                  Ottieni i migliori bonus dai nostri {bonuses.length} partner bookmaker
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-[#00d4aa]">
                  {bonuses.length}
                </div>
                <div className="text-sm text-gray-300">Bonus Attivi</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommended Bonuses */}
        {bonuses.some(b => b.isRecommended) && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              Raccomandati per Te
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bonuses.filter(b => b.isRecommended).map((bonus) => (
                <Card key={bonus.id} className="bg-gradient-to-br from-[#00d4aa]/20 to-blue-600/20 border border-[#00d4aa]/30 rounded-xl backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white text-lg">{bonus.bookmakerName}</CardTitle>
                      <Badge className="bg-yellow-500 text-black">
                        <Star className="w-3 h-3 mr-1" />
                        Top
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-white mb-2">{bonus.title}</h3>
                      <p className="text-gray-300 text-sm">{bonus.description}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Valore Bonus:</span>
                        <span className="font-bold text-[#00d4aa]">
                          {formatCurrency(bonus.value, bonus.currency)}
                        </span>
                      </div>
                      
                      {bonus.minDeposit && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300 text-sm">Deposito Min:</span>
                          <span className="text-white">
                            {formatCurrency(bonus.minDeposit, bonus.currency)}
                          </span>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Requisito Scommessa:</span>
                        <span className="text-white">{bonus.wagering}x</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge className={getBonusTypeColor(bonus.type)}>
                        {bonus.type.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <div className="flex items-center text-gray-300 text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        Scade: {new Date(bonus.validUntil).toLocaleDateString()}
                      </div>
                    </div>

                    <Button
                      onClick={() => handleClaimBonus(bonus)}
                      disabled={claimedBonuses.has(bonus.id)}
                      className="w-full bg-[#00d4aa] hover:bg-[#00b89a] text-black font-semibold"
                    >
                      {claimedBonuses.has(bonus.id) ? (
                        'Bonus Trackedato'
                      ) : (
                        <>
                          Ottieni Bonus
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Bonuses */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Tutti i Bonus</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bonuses.filter(b => !b.isRecommended).map((bonus) => (
              <Card key={bonus.id} className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-colors">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-lg">{bonus.bookmakerName}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-white mb-2">{bonus.title}</h3>
                    <p className="text-gray-300 text-sm">{bonus.description}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 text-sm">Valore:</span>
                      <span className="font-bold text-[#00d4aa]">
                        {formatCurrency(bonus.value, bonus.currency)}
                      </span>
                    </div>
                    
                    {bonus.minDeposit && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Min Deposito:</span>
                        <span className="text-white">
                          {formatCurrency(bonus.minDeposit, bonus.currency)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge className={getBonusTypeColor(bonus.type)}>
                      {bonus.type.replace('_', ' ')}
                    </Badge>
                  </div>

                  <Button
                    onClick={() => handleClaimBonus(bonus)}
                    disabled={claimedBonuses.has(bonus.id)}
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10"
                  >
                    {claimedBonuses.has(bonus.id) ? 'Trackedato' : 'Ottieni Bonus'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
