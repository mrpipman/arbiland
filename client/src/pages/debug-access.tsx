import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { usePaidAccess, useAdminAccess } from '@/hooks/usePaidAccess';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Shield, User, Crown, Star, TrendingUp, CheckCircle, XCircle } from 'lucide-react';

export default function DebugAccess() {
  const { user, isAuthenticated } = useAuth();
  const { isAdmin, requireAdmin } = useAdminAccess();
  
  // Simula la sessione per il debug
  const session = { user };
  
  // Se non autenticato, mostra messaggio
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0B193D] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Accesso Richiesto</h1>
          <p>Devi essere autenticato per accedere a questa pagina.</p>
        </div>
      </div>
    );
  }
  
  // Test all access levels
  const basicsAccess = usePaidAccess('basics');
  const standardAccess = usePaidAccess('standard');
  const premiumAccess = usePaidAccess('premium');

  const planIcons = {
    admin: Crown,
    premium: Shield,
    standard: Star,
    basics: TrendingUp,
    trial: User,
  };

  const planColors = {
    admin: 'bg-purple-600',
    premium: 'bg-yellow-600',
    standard: 'bg-blue-600',
    basics: 'bg-green-600',
    trial: 'bg-gray-600',
  };

  const testAdminFunction = () => {
    try {
      requireAdmin();
      return { success: true, message: 'Admin access granted!' };
    } catch (error) {
      return { success: false, message: (error as Error).message };
    }
  };

  const adminTest = testAdminFunction();

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">🔍 Sistema di Accesso - Test Debug</h1>
          <p className="text-gray-300">Verifica completa dei 4 livelli di autorizzazione</p>
        </div>

        {/* Current User Status */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Stato Utente Corrente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-400">Email</label>
                <p className="text-white">{user?.email || 'Non autenticato'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-400">Ruolo</label>
                <p className="text-white">{user?.role || 'nessuno'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-400">Piano</label>
                <p className="text-white">{user?.plan || 'trial'}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge className={isAdmin ? 'bg-purple-600' : 'bg-gray-600'}>
                {isAdmin ? 'ADMIN VERIFICATO' : 'UTENTE NORMALE'}
              </Badge>
              {isAdmin && <Crown className="w-4 h-4 text-yellow-400" />}
            </div>
          </CardContent>
        </Card>

        {/* Admin Test */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Test Funzione Admin
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              {adminTest.success ? (
                <CheckCircle className="w-6 h-6 text-green-400" />
              ) : (
                <XCircle className="w-6 h-6 text-red-400" />
              )}
              <span className={adminTest.success ? 'text-green-400' : 'text-red-400'}>
                {adminTest.message}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Access Level Tests */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Basics Access */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Basics (€99/mese)
              </CardTitle>
              <CardDescription>Piano base con funzionalità essenziali</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Ha Accesso:</span>
                <Badge className={basicsAccess.hasAccess ? 'bg-green-600' : 'bg-red-600'}>
                  {basicsAccess.hasAccess ? 'SÌ' : 'NO'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Piano Corrente:</span>
                <span className="text-sm">{basicsAccess.currentPlan}</span>
              </div>
              <Separator className="bg-gray-600" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Surebet/giorno:</span>
                  <span>{basicsAccess.planLimits.surebetsPerDay === -1 ? '∞' : basicsAccess.planLimits.surebetsPerDay}</span>
                </div>
                <div className="flex justify-between">
                  <span>Bookmaker:</span>
                  <span>{basicsAccess.planLimits.bookmakerAccess === -1 ? '∞' : basicsAccess.planLimits.bookmakerAccess}</span>
                </div>
                <div className="flex justify-between">
                  <span>ML Predictions:</span>
                  <Badge className={basicsAccess.planLimits.mlPredictions ? 'bg-green-600' : 'bg-red-600'}>
                    {basicsAccess.planLimits.mlPredictions ? 'SÌ' : 'NO'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Standard Access */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-blue-400" />
                Standard (€299/mese)
              </CardTitle>
              <CardDescription>Piano intermedio con ML e API</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Ha Accesso:</span>
                <Badge className={standardAccess.hasAccess ? 'bg-green-600' : 'bg-red-600'}>
                  {standardAccess.hasAccess ? 'SÌ' : 'NO'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Piano Corrente:</span>
                <span className="text-sm">{standardAccess.currentPlan}</span>
              </div>
              <Separator className="bg-gray-600" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>ML Predictions:</span>
                  <Badge className={standardAccess.planLimits.mlPredictions ? 'bg-green-600' : 'bg-red-600'}>
                    {standardAccess.planLimits.mlPredictions ? 'SÌ' : 'NO'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>API Access:</span>
                  <Badge className={standardAccess.planLimits.apiAccess ? 'bg-green-600' : 'bg-red-600'}>
                    {standardAccess.planLimits.apiAccess ? 'SÌ' : 'NO'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Filtri Avanzati:</span>
                  <Badge className={standardAccess.planLimits.advancedFilters ? 'bg-green-600' : 'bg-red-600'}>
                    {standardAccess.planLimits.advancedFilters ? 'SÌ' : 'NO'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Premium Access */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-yellow-400" />
                Premium (€599/mese)
              </CardTitle>
              <CardDescription>Piano completo con tutte le funzionalità</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Ha Accesso:</span>
                <Badge className={premiumAccess.hasAccess ? 'bg-green-600' : 'bg-red-600'}>
                  {premiumAccess.hasAccess ? 'SÌ' : 'NO'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Piano Corrente:</span>
                <span className="text-sm">{premiumAccess.currentPlan}</span>
              </div>
              <Separator className="bg-gray-600" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Bet Executor:</span>
                  <Badge className={(premiumAccess.planLimits as any).betExecutor ? 'bg-green-600' : 'bg-red-600'}>
                    {(premiumAccess.planLimits as any).betExecutor ? 'SÌ' : 'NO'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Strategic Dashboard:</span>
                  <Badge className={(premiumAccess.planLimits as any).strategicDashboard ? 'bg-green-600' : 'bg-red-600'}>
                    {(premiumAccess.planLimits as any).strategicDashboard ? 'SÌ' : 'NO'}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>White Label:</span>
                  <Badge className={(premiumAccess.planLimits as any).whiteLabel ? 'bg-green-600' : 'bg-red-600'}>
                    {(premiumAccess.planLimits as any).whiteLabel ? 'SÌ' : 'NO'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Plan Hierarchy Visualization */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle>Gerarchia dei Piani</CardTitle>
            <CardDescription>Visualizzazione dei livelli di accesso (da basso ad alto)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { name: 'Trial', level: 0, icon: User, description: '5 surebet/giorno' },
                { name: 'Basics', level: 1, icon: TrendingUp, description: '€99 - 50 surebet/giorno' },
                { name: 'Standard', level: 2, icon: Star, description: '€299 - ML + API' },
                { name: 'Premium', level: 3, icon: Shield, description: '€599 - Tutto incluso' },
              ].map((plan) => {
                const Icon = plan.icon;
                const currentLevel = basicsAccess.currentPlan === 'admin' ? 999 :
                  basicsAccess.currentPlan === 'premium' ? 3 :
                  basicsAccess.currentPlan === 'standard' ? 2 :
                  basicsAccess.currentPlan === 'basics' ? 1 : 0;
                
                const isCurrentOrBelow = currentLevel >= plan.level;
                
                return (
                  <div key={plan.name} className={`p-4 rounded-lg border ${isCurrentOrBelow ? 'border-green-500 bg-green-900/20' : 'border-gray-600'}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className={`w-5 h-5 ${isCurrentOrBelow ? 'text-green-400' : 'text-gray-400'}`} />
                      <span className={`font-medium ${isCurrentOrBelow ? 'text-green-400' : 'text-gray-400'}`}>
                        {plan.name}
                      </span>
                      <Badge className="text-xs">Lv.{plan.level}</Badge>
                    </div>
                    <p className="text-xs text-gray-400">{plan.description}</p>
                  </div>
                );
              })}
            </div>
            
            {/* Admin Level */}
            <Separator className="my-4 bg-gray-600" />
            <div className={`p-4 rounded-lg border ${isAdmin ? 'border-purple-500 bg-purple-900/20' : 'border-gray-600'}`}>
              <div className="flex items-center gap-2 mb-2">
                <Crown className={`w-5 h-5 ${isAdmin ? 'text-purple-400' : 'text-gray-400'}`} />
                <span className={`font-medium ${isAdmin ? 'text-purple-400' : 'text-gray-400'}`}>
                  Admin
                </span>
                <Badge className="text-xs bg-purple-600">Lv.999</Badge>
              </div>
              <p className="text-xs text-gray-400">Accesso completo a tutte le funzionalità</p>
            </div>
          </CardContent>
        </Card>

        {/* Feature Matrix */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle>Matrice delle Funzionalità</CardTitle>
            <CardDescription>Comparazione completa delle funzionalità per piano</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="text-left p-2">Funzionalità</th>
                    <th className="text-center p-2">Trial</th>
                    <th className="text-center p-2">Basics</th>
                    <th className="text-center p-2">Standard</th>
                    <th className="text-center p-2">Premium</th>
                    <th className="text-center p-2">Admin</th>
                  </tr>
                </thead>
                <tbody className="space-y-1">
                  {[
                    { name: 'Surebet/giorno', trial: '5', basics: '50', standard: '∞', premium: '∞', admin: '∞' },
                    { name: 'Live Streaming', trial: '✗', basics: '✓', standard: '✓', premium: '✓', admin: '✓' },
                    { name: 'ML Predictions', trial: '✗', basics: '✗', standard: '✓', premium: '✓', admin: '✓' },
                    { name: 'API Access', trial: '✗', basics: '✗', standard: '✓', premium: '✓', admin: '✓' },
                    { name: 'Bet Executor', trial: '✗', basics: '✗', standard: '✗', premium: '✓', admin: '✓' },
                    { name: 'Strategic Dashboard', trial: '✗', basics: '✗', standard: '✗', premium: '✓', admin: '✓' },
                    { name: 'White Label', trial: '✗', basics: '✗', standard: '✗', premium: '✓', admin: '✓' },
                  ].map((feature, index) => (
                    <tr key={feature.name} className="border-b border-gray-700/50">
                      <td className="p-2 font-medium">{feature.name}</td>
                      <td className="p-2 text-center">{feature.trial}</td>
                      <td className="p-2 text-center">{feature.basics}</td>
                      <td className="p-2 text-center">{feature.standard}</td>
                      <td className="p-2 text-center">{feature.premium}</td>
                      <td className="p-2 text-center text-purple-400">{feature.admin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* JSON Debug */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle>Debug JSON</CardTitle>
            <CardDescription>Dati raw per debug tecnico</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="text-xs bg-gray-900 p-4 rounded overflow-x-auto">
              {JSON.stringify({
                user: user,
                isAuthenticated: isAuthenticated,
                isAdmin: isAdmin,
                basicsAccess: {
                  hasAccess: basicsAccess.hasAccess,
                  currentPlan: basicsAccess.currentPlan,
                  planLimits: basicsAccess.planLimits,
                },
                standardAccess: {
                  hasAccess: standardAccess.hasAccess,
                  currentPlan: standardAccess.currentPlan,
                },
                premiumAccess: {
                  hasAccess: premiumAccess.hasAccess,
                  currentPlan: premiumAccess.currentPlan,
                },
                adminTest: adminTest,
              }, null, 2)}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}