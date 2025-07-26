import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { animationConfig } from "@/lib/animation-config";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TestTube, Zap, Settings, Play, Square, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSocket } from "@/hooks/use-socket";

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: animationConfig.duration.slow,
      ease: animationConfig.easing.easeOut
    }
  }
};

const buttonVariants = {
  idle: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { duration: animationConfig.duration.fast }
  },
  tap: { 
    scale: 0.95,
    transition: { duration: animationConfig.duration.instant }
  },
  pulse: {
    scale: [1, 1.05, 1],
    boxShadow: [
      "0 0 0 0 rgba(34, 197, 94, 0.4)",
      "0 0 0 10px rgba(34, 197, 94, 0)",
      "0 0 0 0 rgba(34, 197, 94, 0)"
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: animationConfig.easing.easeInOut
    }
  }
};

const statusVariants = {
  connected: {
    backgroundColor: "#10B981",
    scale: [1, 1.1, 1],
    transition: {
      backgroundColor: { duration: 0.3 },
      scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
    }
  },
  disconnected: {
    backgroundColor: "#EF4444",
    scale: 1,
    transition: { duration: 0.3 }
  }
};

export default function AnimatedSimulatorControls() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [interval, setInterval] = useState(60);
  const [burstMode, setBurstMode] = useState(false);
  const { toast } = useToast();
  const { simulateNotification, isConnected } = useSocket();

  const handleStartSimulation = async () => {
    if (!isConnected) {
      toast({
        title: "Connection Required",
        description: "Please ensure Socket.io is connected before starting simulation",
        variant: "destructive"
      });
      return;
    }

    setIsSimulating(true);
    
    try {
      await simulateNotification();
      
      toast({
        title: "🚀 Simulation Started",
        description: `${burstMode ? 'Burst mode' : 'Development'} simulation started with ${interval}s interval`,
      });
    } catch (error) {
      console.error('Error starting simulation:', error);
      setIsSimulating(false);
      toast({
        title: "Simulation Error",
        description: "Failed to start notification simulation",
        variant: "destructive"
      });
    }
  };

  const handleStopSimulation = () => {
    setIsSimulating(false);
    toast({
      title: "⏹️ Simulation Stopped",
      description: "Notification simulation has been stopped",
    });
  };

  const handleSingleTest = async () => {
    try {
      await simulateNotification();
      toast({
        title: "🧪 Test Notification Sent",
        description: "Check if you received the test SureBet notification",
      });
    } catch (error) {
      console.error('Error sending test notification:', error);
      toast({
        title: "Test Failed",
        description: "Failed to send test notification",
        variant: "destructive"
      });
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
    >
      <Card className="overflow-hidden relative">
        {/* Animated background gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-green-500/5"
          animate={{
            background: [
              "linear-gradient(45deg, rgba(168, 85, 247, 0.05), rgba(59, 130, 246, 0.05), rgba(34, 197, 94, 0.05))",
              "linear-gradient(45deg, rgba(34, 197, 94, 0.05), rgba(168, 85, 247, 0.05), rgba(59, 130, 246, 0.05))",
              "linear-gradient(45deg, rgba(59, 130, 246, 0.05), rgba(34, 197, 94, 0.05), rgba(168, 85, 247, 0.05))"
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: isSimulating ? 360 : 0 }}
              transition={{
                duration: 2,
                repeat: isSimulating ? Infinity : 0,
                ease: "linear"
              }}
            >
              <TestTube className="w-5 h-5" />
            </motion.div>
            Notification Simulator
            
            <motion.div
              className="ml-auto"
              variants={statusVariants}
              animate={isConnected ? "connected" : "disconnected"}
            >
              <Badge 
                variant={isConnected ? "default" : "destructive"}
                className="flex items-center gap-1"
              >
                <motion.div
                  className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}
                />
                {isConnected ? 'Connected' : 'Disconnected'}
              </Badge>
            </motion.div>
          </CardTitle>
          
          <CardDescription>
            Test and configure real-time notification behavior with style
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 relative">
          {/* Control Panel */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              className="space-y-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Label htmlFor="interval" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Interval (seconds)
              </Label>
              <Input
                id="interval"
                type="number"
                min="5"
                max="300"
                value={interval}
                onChange={(e) => setInterval(parseInt(e.target.value) || 60)}
                disabled={isSimulating}
                className="transition-all duration-300 focus:scale-105"
              />
            </motion.div>

            <div className="space-y-2">
              <Label>Simulation Mode</Label>
              <div className="flex gap-2">
                <motion.div whileHover="hover" whileTap="tap" variants={buttonVariants}>
                  <Button
                    variant={!burstMode ? "default" : "outline"}
                    size="sm"
                    onClick={() => setBurstMode(false)}
                    disabled={isSimulating}
                    className="flex-1"
                  >
                    Normal
                  </Button>
                </motion.div>
                
                <motion.div whileHover="hover" whileTap="tap" variants={buttonVariants}>
                  <Button
                    variant={burstMode ? "default" : "outline"}
                    size="sm"
                    onClick={() => setBurstMode(true)}
                    disabled={isSimulating}
                    className="flex-1 flex items-center gap-1"
                  >
                    <Zap className="w-3 h-3" />
                    Burst
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Mode Description */}
          <motion.div
            className="p-3 rounded-lg border-2 border-dashed transition-all duration-500"
            animate={{
              borderColor: burstMode ? "#F59E0B" : "#10B981",
              backgroundColor: burstMode ? "#FEF3C7" : "#D1FAE5"
            }}
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={burstMode ? 'burst' : 'normal'}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="text-sm font-medium flex items-center gap-2"
              >
                {burstMode ? (
                  <>
                    <Zap className="w-4 h-4 text-orange-600" />
                    <span className="text-orange-800">
                      Burst mode: High-frequency notifications every {Math.min(interval, 5)} seconds for stress testing
                    </span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-green-600" />
                    <span className="text-green-800">
                      Normal mode: Notifications every {interval} seconds for development testing
                    </span>
                  </>
                )}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <Separator />

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <AnimatePresence mode="wait">
              {!isSimulating ? (
                <motion.div
                  key="start"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  whileHover="hover"
                  whileTap="tap"
                  variants={buttonVariants}
                >
                  <Button 
                    onClick={handleStartSimulation}
                    disabled={!isConnected}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
                  >
                    <Play className="w-4 h-4" />
                    Start Simulation
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="stop"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  whileHover="hover" 
                  whileTap="tap"
                  variants={buttonVariants}
                >
                  <Button 
                    onClick={handleStopSimulation}
                    variant="destructive"
                    className="flex items-center gap-2"
                  >
                    <Square className="w-4 h-4" />
                    Stop Simulation
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.div
              whileHover="hover"
              whileTap="tap"
              variants={buttonVariants}
              animate={isConnected && !isSimulating ? "pulse" : "idle"}
            >
              <Button 
                variant="outline" 
                onClick={handleSingleTest}
                disabled={!isConnected}
                className="flex items-center gap-2"
              >
                <TestTube className="w-4 h-4" />
                Single Test
              </Button>
            </motion.div>
          </div>

          {/* Status Indicator */}
          <AnimatePresence>
            {isSimulating && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center justify-center p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border-2 border-green-500 border-t-transparent rounded-full mr-3"
                />
                <span className="text-green-700 dark:text-green-300 font-medium">
                  Simulation running... Next notification in {interval}s
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}