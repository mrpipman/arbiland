
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle, Clock, DollarSign, Users, Zap } from 'lucide-react';

export default function RealisticBonusGuide() {
  return (
    <div className="min-h-screen bg-[#0B193D] p-6 space-y-6">
      {/* Header */}
      <Card className="bg-white/5 border border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl text-white flex items-center">
            <Zap className="w-6 h-6 mr-2 text-[#00d4aa]" />
            🎯 Guida Realistica: Bonus Affiliate 2025
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300">
            Strategia step-by-step per massimizzare i bonus reali ottenibili dai 262 bookmaker nella piattaforma.
          </p>
        </CardContent>
      </Card>

      {/* Realistic Expectations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-red-500/10 border border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <div>
                <div className="text-lg font-bold text-white">❌ Impossibile</div>
                <div className="text-xs text-gray-300">262 bonus dallo stesso utente</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-500/10 border border-yellow-500/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-yellow-400" />
              <div>
                <div className="text-lg font-bold text-white">⚠️ Realistico</div>
                <div className="text-xs text-gray-300">25-40 bonus diversi</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-500/10 border border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-lg font-bold text-white">✅ Possibile</div>
                <div className="text-xs text-gray-300">€5,000-15,000 totali</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Strategy Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Bonuses */}
        <Card className="bg-white/5 border border-white/10">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="w-5 h-5 mr-2 text-[#00d4aa]" />
              👤 Bonus Personali (Tu)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Badge className="bg-green-500/20 text-green-400">
                ✅ Tier 1: Bookmaker Premium (15-20 bonus)
              </Badge>
              <ul className="text-sm text-gray-300 space-y-1 ml-4">
                <li>• Bet365, William Hill, Betfair, Ladbrokes</li>
                <li>• Bonus: €100-300 ciascuno</li>
                <li>• Totale stimato: €3,000-5,000</li>
              </ul>

              <Badge className="bg-blue-500/20 text-blue-400">
                ✅ Tier 2: Bookmaker Regionali (10-15 bonus)
              </Badge>
              <ul className="text-sm text-gray-300 space-y-1 ml-4">
                <li>• Bookmaker locali (Italia, Germania, Spagna)</li>
                <li>• Bonus: €50-150 ciascuno</li>
                <li>• Totale stimato: €1,000-2,000</li>
              </ul>

              <Badge className="bg-orange-500/20 text-orange-400">
                ⚠️ Limitazioni KYC
              </Badge>
              <ul className="text-sm text-gray-300 space-y-1 ml-4">
                <li>• 1 account per persona per bookmaker</li>
                <li>• Verifica identità obbligatoria</li>
                <li>• Requisiti wagering da rispettare</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Platform Revenue */}
        <Card className="bg-white/5 border border-white/10">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-[#00d4aa]" />
              💰 Revenue Piattaforma
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Badge className="bg-purple-500/20 text-purple-400">
                🎯 Strategia Scalabile
              </Badge>
              <ul className="text-sm text-gray-300 space-y-1 ml-4">
                <li>• Setup 262 programmi affiliate</li>
                <li>• Traffico multi-utente sulla piattaforma</li>
                <li>• Commissioni del 20-35% su ogni deposito</li>
              </ul>

              <Badge className="bg-yellow-500/20 text-yellow-400">
                📈 Revenue Potenziale Mensile
              </Badge>
              <ul className="text-sm text-gray-300 space-y-1 ml-4">
                <li>• 100 utenti attivi: €2,000-5,000/mese</li>
                <li>• 1,000 utenti attivi: €20,000-50,000/mese</li>
                <li>• 10,000 utenti attivi: €200,000-500,000/mese</li>
              </ul>

              <Badge className="bg-red-500/20 text-red-400">
                ⚠️ Setup Richiesto
              </Badge>
              <ul className="text-sm text-gray-300 space-y-1 ml-4">
                <li>• Registrazione manuale ai 262 programmi</li>
                <li>• Configurazione IDs affiliate nel codice</li>
                <li>• Compliance legale (licenze, GDPR)</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Plan */}
      <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20">
        <CardHeader>
          <CardTitle className="text-white">🎯 Piano d'Azione Immediato</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-white mb-2">👤 Per Te (Bonus Personali):</h4>
              <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
                <li>Vai su <a href="/bonuses" className="text-[#00d4aa] underline">/bonuses</a></li>
                <li>Inizia dai Tier 1 (Bet365, William Hill, etc.)</li>
                <li>Clicca "Claim €XXX" per ogni bookmaker</li>
                <li>Completa registrazione + verifica KYC</li>
                <li>Rispetta requisiti wagering per sbloccare bonus</li>
              </ol>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">💰 Per la Piattaforma (Revenue):</h4>
              <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
                <li>Leggi <code className="text-[#00d4aa]">docs/AFFILIATE_SETUP_GUIDE.md</code></li>
                <li>Registrati ai top 50 programmi affiliate</li>
                <li>Configura IDs nel codice (server/routes/affiliate.ts)</li>
                <li>Marketing per acquisire utenti sulla piattaforma</li>
                <li>Monitor revenue tramite <a href="/affiliate-revenue-dashboard" className="text-[#00d4aa] underline">/affiliate-revenue-dashboard</a></li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
