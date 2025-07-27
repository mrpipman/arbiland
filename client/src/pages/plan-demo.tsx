import React from 'react';
import { usePlanSimulation } from '@/hooks/usePlanSimulation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Crown, 
  TrendingUp, 
  Shield, 
  Target,
  BarChart3,
  Lock,
  Check,
  X
} from 'lucide-react';

export default function PlanDemo() {
  const { 
    effectivePlan, 
    features, 
    isSimulating, 
    getPlanDisplayName, 
    getPlanPrice,
    hasAccess,
    exitSimulation
  } = usePlanSimulation();

  const featureTests = [
    {
      name: 'Live Betting Opportunities',
      key: 'hasLiveBetting' as const,
      description: 'Access to real-time betting opportunities',
      icon: Target,
    },
    {
      name: 'ML Predictions',
      key: 'hasMLPredictions' as const,
      description: 'AI-powered betting predictions',
      icon: TrendingUp,
    },
    {
      name: 'Advanced Analytics',
      key: 'hasAdvancedAnalytics' as const,
      description: 'Professional trading analytics',
      icon: BarChart3,
    },
    {
      name: 'API Access',
      key: 'hasAPIAccess' as const,
      description: 'Programmatic access to data',
      icon: Shield,
    },
    {
      name: 'Admin Dashboard',
      key: 'hasAdminAccess' as const,
      description: 'Full administrative controls',
      icon: Crown,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Piano Corrente: {getPlanDisplayName()}</h1>
              <p className="text-xl text-gray-300">{getPlanPrice()}</p>
            </div>
            
            {isSimulating && (
              <Button 
                onClick={exitSimulation}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                Esci dalla Simulazione
              </Button>
            )}
          </div>

          {isSimulating && (
            <div className="bg-blue-600/20 border border-blue-500/30 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-blue-400" />
                <span className="text-blue-400 font-medium">
                  Stai visualizzando l'esperienza del piano {getPlanDisplayName()}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="grid gap-6">
          {/* Plan Overview */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Crown className="w-5 h-5 text-[#00d4aa]" />
                <span>Panoramica del Piano</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Piano Effettivo:</span>
                  <span className="ml-2 text-white font-medium">{effectivePlan}</span>
                </div>
                <div>
                  <span className="text-gray-400">Simulazione Attiva:</span>
                  <span className={`ml-2 ${isSimulating ? 'text-green-400' : 'text-gray-400'}`}>
                    {isSimulating ? 'SÌ' : 'NO'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400">Opportunità Max:</span>
                  <span className="ml-2 text-[#00d4aa]">
                    {features.maxOpportunities === 'unlimited' ? 'Illimitate' : features.maxOpportunities}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400">Livello Accesso:</span>
                  <Badge variant="outline" className="ml-2 border-[#00d4aa] text-[#00d4aa]">
                    {effectivePlan.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature Access Matrix */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Matrice di Accesso alle Funzionalità</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {featureTests.map((feature) => {
                  const hasFeatureAccess = hasAccess(feature.key);
                  const IconComponent = feature.icon;
                  
                  return (
                    <div 
                      key={feature.key}
                      className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <IconComponent className="w-5 h-5 text-[#00d4aa]" />
                        <div>
                          <h3 className="text-white font-medium">{feature.name}</h3>
                          <p className="text-sm text-gray-400">{feature.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {hasFeatureAccess ? (
                          <>
                            <Check className="w-5 h-5 text-green-400" />
                            <Badge variant="outline" className="border-green-400 text-green-400">
                              ATTIVO
                            </Badge>
                          </>
                        ) : (
                          <>
                            <X className="w-5 h-5 text-red-400" />
                            <Badge variant="outline" className="border-red-400 text-red-400">
                              BLOCCATO
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Raw Feature Data */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Dati Debug - Configurazione Funzionalità</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-xs bg-gray-900/50 p-4 rounded-lg overflow-auto text-gray-300">
                {JSON.stringify({
                  effectivePlan,
                  features,
                  isSimulating,
                  planDisplay: getPlanDisplayName(),
                  planPrice: getPlanPrice()
                }, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}