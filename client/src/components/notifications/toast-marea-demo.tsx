import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Waves, Zap, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { animationConfig, ToastQueue } from "@/lib/animation-config";
import { createAnimatedSureBetToast } from "./animated-toast-notification";

const demoNotifications = [
  {
    title: "🏈 NFL SureBet",
    message: "New arbitrage opportunity",
    data: {
      eventName: "Patriots vs Chiefs",
      sport: "NFL",
      league: "American Football",
      profitMargin: "4.2",
      legs: [
        { bookmaker: "Bet365", selection: "Patriots +7.5", odds: "1.95" },
        { bookmaker: "DraftKings", selection: "Chiefs -7.5", odds: "2.10" }
      ]
    }
  },
  {
    title: "⚽ Premier League SureBet",
    message: "High profit opportunity detected",
    data: {
      eventName: "Arsenal vs Chelsea",
      sport: "Football",
      league: "Premier League",
      profitMargin: "6.8",
      legs: [
        { bookmaker: "William Hill", selection: "Arsenal Win", odds: "2.25" },
        { bookmaker: "Pinnacle", selection: "Draw/Chelsea", odds: "1.85" }
      ]
    }
  },
  {
    title: "🏀 NBA SureBet", 
    message: "Quick arbitrage window",
    data: {
      eventName: "Lakers vs Warriors",
      sport: "Basketball",
      league: "NBA",
      profitMargin: "3.1",
      legs: [
        { bookmaker: "FanDuel", selection: "Over 225.5", odds: "1.90" },
        { bookmaker: "Caesars", selection: "Under 225.5", odds: "2.05" }
      ]
    }
  },
  {
    title: "🎾 Tennis SureBet",
    message: "Live match opportunity",
    data: {
      eventName: "Djokovic vs Nadal",
      sport: "Tennis", 
      league: "ATP Finals",
      profitMargin: "5.4",
      legs: [
        { bookmaker: "Bet365", selection: "Djokovic Win", odds: "1.75" },
        { bookmaker: "Pinnacle", selection: "Nadal Win", odds: "2.30" }
      ]
    }
  },
  {
    title: "🏒 NHL SureBet",
    message: "Ice hockey arbitrage",
    data: {
      eventName: "Rangers vs Bruins",
      sport: "Hockey",
      league: "NHL", 
      profitMargin: "2.9",
      legs: [
        { bookmaker: "DraftKings", selection: "Rangers ML", odds: "2.40" },
        { bookmaker: "FanDuel", selection: "Bruins ML", odds: "1.65" }
      ]
    }
  }
];

export default function ToastMareaDemo() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [demonstrationMode, setDemonstrationMode] = useState<'single' | 'wave' | 'tsunami'>('single');
  const { toast } = useToast();

  const generateSingleToast = () => {
    const randomNotification = demoNotifications[Math.floor(Math.random() * demoNotifications.length)];
    createAnimatedSureBetToast(randomNotification);
  };

  const generateWaveEffect = async () => {
    setIsGenerating(true);
    
    // Generate 3 notifications with "marea" staggering
    const notifications = demoNotifications.slice(0, 3);
    
    notifications.forEach((notification, index) => {
      setTimeout(() => {
        createAnimatedSureBetToast(notification);
      }, index * 400); // 400ms stagger for wave effect
    });
    
    setTimeout(() => setIsGenerating(false), 2000);
  };

  const generateTsunamiEffect = async () => {
    setIsGenerating(true);
    
    // Generate all 5 notifications rapidly for tsunami effect
    demoNotifications.forEach((notification, index) => {
      setTimeout(() => {
        createAnimatedSureBetToast(notification);
      }, index * 200); // 200ms rapid stagger
    });
    
    setTimeout(() => setIsGenerating(false), 3000);
  };

  const handleGenerate = () => {
    switch (demonstrationMode) {
      case 'single':
        generateSingleToast();
        break;
      case 'wave':
        generateWaveEffect();
        break;
      case 'tsunami':
        generateTsunamiEffect();
        break;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: animationConfig.duration.slow,
        ease: animationConfig.easing.easeOut
      }}
    >
      <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: animationConfig.easing.easeInOut
              }}
            >
              <Waves className="w-5 h-5 text-blue-600" />
            </motion.div>
            Effetto "Marea" delle Notifiche
            <Badge variant="secondary" className="ml-auto">Demo</Badge>
          </CardTitle>
          <CardDescription>
            Dimostra l'effetto sequenziale delle notifiche toast con animazioni calibrate
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Mode Selection */}
          <div className="space-y-3">
            <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300">
              Modalità di Dimostrazione:
            </h4>
            
            <div className="grid grid-cols-3 gap-2">
              {[
                { mode: 'single', icon: Clock, label: 'Singola', desc: 'Una notifica' },
                { mode: 'wave', icon: Waves, label: 'Onda', desc: '3 notifiche (400ms)' },
                { mode: 'tsunami', icon: Zap, label: 'Tsunami', desc: '5 notifiche (200ms)' }
              ].map(({ mode, icon: Icon, label, desc }) => (
                <motion.button
                  key={mode}
                  onClick={() => setDemonstrationMode(mode as any)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    demonstrationMode === mode
                      ? 'border-blue-500 bg-blue-100 dark:bg-blue-900/30'
                      : 'border-gray-200 hover:border-blue-300 dark:border-gray-700'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", ...animationConfig.spring.snappy }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <Icon className="w-4 h-4" />
                    <span className="text-xs font-medium">{label}</span>
                    <span className="text-xs text-gray-500">{desc}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
            >
              <motion.div
                animate={isGenerating ? { rotate: 360 } : { rotate: 0 }}
                transition={{
                  duration: 1,
                  repeat: isGenerating ? Infinity : 0,
                  ease: "linear"
                }}
              >
                <Waves className="w-4 h-4" />
              </motion.div>
              {isGenerating ? 'Generando...' : `Genera ${
                demonstrationMode === 'single' ? 'Notifica' :
                demonstrationMode === 'wave' ? 'Onda' : 'Tsunami'
              }`}
            </Button>
          </motion.div>

          {/* Technical Details */}
          <div className="mt-4 p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2 text-sm">
              Parametri di Animazione Calibrati:
            </h4>
            <ul className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
              <li>• <strong>Spring Physics:</strong> stiffness: 300, damping: 25 per uniformità</li>
              <li>• <strong>Durata Toast:</strong> {animationConfig.duration.slow}s per entrata fluida</li>
              <li>• <strong>Stagger Marea:</strong> {animationConfig.stagger.toasts}s tra notifiche sequenziali</li>
              <li>• <strong>Easing:</strong> easeOut per transizioni naturali</li>
            </ul>
          </div>

          {/* Current Settings Display */}
          <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
            <span>Modalità Attiva:</span>
            <Badge variant="outline" className="capitalize">
              {demonstrationMode === 'single' ? 'Singola' :
               demonstrationMode === 'wave' ? 'Onda (3 notifiche)' : 'Tsunami (5 notifiche)'}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}