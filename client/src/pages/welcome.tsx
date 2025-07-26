import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowRight, Users, Calculator, TrendingUp } from "lucide-react";

export default function Welcome() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Benvenuto in TaskFlow Sports Betting
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            La piattaforma completa per arbitraggi sportivi e scommesse intelligenti
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Calculator className="h-12 w-12 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-center">SureBet Scanner</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Scanner in tempo reale per opportunità di arbitraggio con calcolo automatico delle puntate
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-2" />
              <CardTitle className="text-center">Kelly Criterion</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Ottimizzazione matematica delle puntate per massimizzare i profitti a lungo termine
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="h-12 w-12 text-purple-600 mx-auto mb-2" />
              <CardTitle className="text-center">Community</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 text-center">
                Sistema di gamificazione con classifiche, badge e ricompense per la community
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => setLocation("/register")}
              className="flex items-center gap-2"
            >
              Crea Account
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => setLocation("/login")}
            >
              Accedi
            </Button>
          </div>
          
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p>Per testare la piattaforma puoi:</p>
            <div className="mt-2 space-y-1">
              <p>• Creare un nuovo account con email e password</p>
              <p>• Oppure accedere con le credenziali esistenti</p>
              <p>• Esplorare tutte le funzionalità della piattaforma</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}