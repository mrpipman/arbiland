import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { animationConfig } from "@/lib/animation-config";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Bell, Settings, TestTube, Zap, TrendingUp, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSocket } from "@/hooks/use-socket";

interface NotificationPreferences {
  enabled: boolean;
  minProfitThreshold: number;
}

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: animationConfig.duration.slow,
      ease: animationConfig.easing.easeOut,
      staggerChildren: animationConfig.stagger.items
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { 
      duration: animationConfig.duration.normal, 
      ease: animationConfig.easing.easeOut 
    }
  }
};

const pulseVariants = {
  idle: { scale: 1 },
  active: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: animationConfig.easing.easeInOut
    }
  }
};

const bounceVariants = {
  hover: {
    y: [-2, 0, -2],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: animationConfig.easing.easeInOut
    }
  }
};

const slideInVariants = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring",
      ...animationConfig.spring.gentle
    }
  }
};

export default function AnimatedNotificationPreferences() {
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    enabled: true,
    minProfitThreshold: 2.0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [tempThreshold, setTempThreshold] = useState(2.0);
  const { toast } = useToast();
  const { simulateNotification, isConnected } = useSocket();

  // Load current preferences
  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const response = await fetch('/api/notifications/preferences');
      if (response.ok) {
        const data = await response.json();
        setPreferences(data);
        setTempThreshold(data.minProfitThreshold);
      }
    } catch (error) {
      console.error('Error loading notification preferences:', error);
      toast({
        title: "Error",
        description: "Failed to load notification preferences",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const savePreferences = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/notifications/preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(preferences)
      });

      if (response.ok) {
        const result = await response.json();
        setPreferences(result.preferences);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
        
        toast({
          title: "Settings Saved",
          description: "Your notification preferences have been updated",
        });
      } else {
        throw new Error('Failed to save preferences');
      }
    } catch (error) {
      console.error('Error saving notification preferences:', error);
      toast({
        title: "Error",
        description: "Failed to save notification preferences",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleEnabled = (enabled: boolean) => {
    setPreferences(prev => ({ ...prev, enabled }));
  };

  const handleThresholdChange = (value: number) => {
    setTempThreshold(value);
    setPreferences(prev => ({ ...prev, minProfitThreshold: value }));
  };

  const handleTestNotification = async () => {
    try {
      await simulateNotification();
      toast({
        title: "Test Notification Sent",
        description: "Check if you received the test SureBet notification",
      });
    } catch (error) {
      console.error('Error sending test notification:', error);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Settings className="w-5 h-5" />
            </motion.div>
            Loading Preferences...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="h-4 bg-gray-200 dark:bg-gray-700 rounded"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <Card className="overflow-hidden">
        <CardHeader className="relative">
          <motion.div variants={itemVariants}>
            <CardTitle className="flex items-center gap-2">
              <motion.div
                variants={pulseVariants}
                animate={preferences.enabled ? "active" : "idle"}
              >
                <Bell className={`w-5 h-5 ${preferences.enabled ? 'text-green-500' : 'text-gray-400'}`} />
              </motion.div>
              Notification Preferences
              
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </motion.div>
                )}
              </AnimatePresence>
            </CardTitle>
            
            <CardDescription>
              Configure when you receive real-time SureBet notifications with style
            </CardDescription>
          </motion.div>

          {/* Connection Status Indicator */}
          <motion.div 
            variants={slideInVariants}
            className="absolute top-4 right-4"
          >
            <motion.div
              whileHover="hover"
              variants={bounceVariants}
            >
              <Badge 
                variant={isConnected ? "default" : "destructive"}
                className="flex items-center gap-1"
              >
                <motion.div
                  className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}
                  animate={{
                    scale: isConnected ? [1, 1.2, 1] : 1,
                    opacity: isConnected ? [1, 0.7, 1] : 0.7
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: isConnected ? Infinity : 0,
                    ease: "easeInOut"
                  }}
                />
                {isConnected ? 'Connected' : 'Disconnected'}
              </Badge>
            </motion.div>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Enable/Disable Toggle */}
          <motion.div variants={itemVariants} className="space-y-4">
            <motion.div 
              className="flex items-center justify-between p-4 rounded-lg border-2 border-dashed border-gray-200 dark:border-gray-700 transition-all duration-300"
              whileHover={{ 
                borderColor: preferences.enabled ? "#10b981" : "#6b7280",
                backgroundColor: preferences.enabled ? "#f0fdf4" : "#f9fafb"
              }}
              animate={{
                borderColor: preferences.enabled ? "#10b981" : "#6b7280",
                backgroundColor: preferences.enabled ? "#f0fdf4" : "#f9fafb"
              }}
            >
              <div className="space-y-1">
                <Label htmlFor="notifications-enabled" className="text-base font-medium">
                  Enable Notifications
                </Label>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Receive real-time alerts for new SureBet opportunities
                </p>
              </div>
              
              <motion.div
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", ...animationConfig.spring.snappy }}
              >
                <Switch
                  id="notifications-enabled"
                  checked={preferences.enabled}
                  onCheckedChange={handleToggleEnabled}
                  className="data-[state=checked]:bg-green-500"
                />
              </motion.div>
            </motion.div>

            {/* Status Message */}
            <AnimatePresence mode="wait">
              <motion.div
                key={preferences.enabled ? 'enabled' : 'disabled'}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className={`flex items-center gap-2 text-sm font-medium ${
                  preferences.enabled ? 'text-green-600' : 'text-gray-500'
                }`}
              >
                {preferences.enabled ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Notifications are active and ready!
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4" />
                    Notifications are currently disabled
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <Separator />

          {/* Profit Threshold Selector */}
          <AnimatePresence>
            {preferences.enabled && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ 
                  duration: animationConfig.duration.normal, 
                  ease: animationConfig.easing.easeInOut 
                }}
                variants={itemVariants}
                className="space-y-4"
              >
                <div className="space-y-3">
                  <Label htmlFor="profit-threshold" className="text-base font-medium">
                    Minimum Profit Threshold
                  </Label>
                  
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-green-500/20"
                      animate={{
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    
                    <div className="relative flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg border">
                      <div className="flex-1">
                        <Input
                          id="profit-threshold"
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          value={tempThreshold}
                          onChange={(e) => handleThresholdChange(parseFloat(e.target.value) || 0)}
                          className="text-lg font-medium"
                        />
                      </div>
                      
                      <motion.div
                        className="flex items-center gap-1 text-lg font-bold text-green-600"
                        animate={{ scale: tempThreshold !== preferences.minProfitThreshold ? 1.1 : 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <TrendingUp className="w-5 h-5" />
                        {tempThreshold.toFixed(1)}%
                      </motion.div>
                    </div>
                  </div>

                  <motion.p 
                    className="text-sm text-gray-600 dark:text-gray-400"
                    animate={{ 
                      color: tempThreshold > 5 ? "#dc2626" : tempThreshold > 2 ? "#f59e0b" : "#10b981" 
                    }}
                  >
                    {tempThreshold > 5 
                      ? "🔥 High threshold - You'll receive fewer, but more profitable notifications"
                      : tempThreshold > 2 
                      ? "⚡ Moderate threshold - Balanced notification frequency"
                      : "🚀 Low threshold - You'll receive more frequent notifications"
                    }
                  </motion.p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Separator />

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                onClick={savePreferences} 
                disabled={isSaving}
                className="flex items-center gap-2 relative overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  {isSaving ? (
                    <motion.div
                      key="saving"
                      initial={{ rotate: 0 }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Settings className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="save"
                      whileHover={{ rotate: 15 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Settings className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
                {isSaving ? 'Saving...' : 'Save Settings'}
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                variant="outline" 
                onClick={handleTestNotification}
                disabled={!isConnected || !preferences.enabled}
                className="flex items-center gap-2"
              >
                <motion.div
                  whileHover={{ 
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  <TestTube className="w-4 h-4" />
                </motion.div>
                Test Notification
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Help Section */}
          <motion.div 
            variants={itemVariants}
            className="relative overflow-hidden rounded-lg"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-green-500/10"
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <div className="relative p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2 flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Zap className="w-4 h-4" />
                </motion.div>
                How Real-time Notifications Work
              </h4>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>• Notifications appear instantly when new SureBets are detected</li>
                <li>• Toast alerts show event name, sport, and profit percentage</li>
                <li>• The header notification badge tracks unread notifications</li>
                <li>• Notifications are filtered by your minimum profit threshold</li>
              </ul>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}