import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Smartphone, Wifi, WifiOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useInstallPrompt, useNetworkStatus, usePWA } from '@/hooks/use-pwa';
import { getAnimationConfig } from '@/lib/animation-config';

export function PWAInstallPrompt() {
  const { isInstallable, isInstalled } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(false);
  const [installing, setInstalling] = useState(false);
  const { showInstallPrompt } = usePWA();
  
  const config = getAnimationConfig();
  
  const handleInstall = async () => {
    setInstalling(true);
    
    try {
      const result = await showInstallPrompt();
      console.log('[PWA Install] Result:', result);
      
      if (result === 'accepted') {
        setDismissed(true);
      }
    } catch (error) {
      console.error('[PWA Install] Error:', error);
    } finally {
      setInstalling(false);
    }
  };
  
  const handleDismiss = () => {
    setDismissed(true);
  };
  
  if (!isInstallable || isInstalled || dismissed) {
    return null;
  }
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -50, scale: 0.95 }}
        transition={{
          type: "spring",
          ...config.spring.normal,
          duration: config.duration.normal
        }}
        className="fixed bottom-4 right-4 z-50 max-w-sm"
      >
        <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: config.easing.easeInOut
                  }}
                >
                  <Smartphone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </motion.div>
                <CardTitle className="text-sm font-semibold text-blue-900 dark:text-blue-100">
                  Install TaskFlow
                </CardTitle>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDismiss}
                className="h-6 w-6 p-0 text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-900"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <CardDescription className="text-xs text-blue-700 dark:text-blue-300">
              Get the native app experience with offline access
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-0">
            <div className="space-y-3">
              {/* Features */}
              <div className="flex flex-wrap gap-1">
                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                  <Wifi className="h-3 w-3 mr-1" />
                  Offline Access
                </Badge>
                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                  📱 Native Feel
                </Badge>
                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                  🔔 Push Alerts
                </Badge>
              </div>
              
              {/* Install Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={handleInstall}
                  disabled={installing}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2"
                >
                  {installing ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <Download className="h-4 w-4" />
                    </motion.div>
                  ) : (
                    <Download className="h-4 w-4 mr-2" />
                  )}
                  {installing ? 'Installing...' : 'Install App'}
                </Button>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}

export function NetworkStatusIndicator() {
  const isOnline = useNetworkStatus();
  const [showIndicator, setShowIndicator] = useState(false);
  
  const config = getAnimationConfig();
  
  // Show indicator when going offline, auto-hide when back online
  useEffect(() => {
    if (!isOnline) {
      setShowIndicator(true);
    } else {
      const timer = setTimeout(() => setShowIndicator(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isOnline]);
  
  if (!showIndicator) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{
          type: "spring",
          ...config.spring.snappy,
          duration: config.duration.fast
        }}
        className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50"
      >
        <Card className={`shadow-lg ${
          isOnline 
            ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950' 
            : 'border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950'
        }`}>
          <CardContent className="flex items-center gap-2 px-4 py-2">
            <motion.div
              animate={isOnline ? {} : { scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              {isOnline ? (
                <Wifi className="h-4 w-4 text-green-600 dark:text-green-400" />
              ) : (
                <WifiOff className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              )}
            </motion.div>
            
            <span className={`text-sm font-medium ${
              isOnline 
                ? 'text-green-800 dark:text-green-200' 
                : 'text-orange-800 dark:text-orange-200'
            }`}>
              {isOnline ? 'Back Online' : 'You\'re Offline'}
            </span>
            
            {!isOnline && (
              <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
                Cached Data Available
              </Badge>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}

export function PWACacheStatus() {
  const { cacheStatus, clearAllCaches, preloadCriticalResources } = usePWA();
  const [loading, setLoading] = useState(false);
  
  const handleClearCache = async () => {
    setLoading(true);
    await clearAllCaches();
    setLoading(false);
  };
  
  const handlePreload = async () => {
    setLoading(true);
    await preloadCriticalResources();
    setLoading(false);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">PWA Cache Status</CardTitle>
        <CardDescription>
          Manage cached data for offline access
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Cache Statistics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Static Assets</span>
              <Badge variant="outline">{cacheStatus.static}</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">API Responses</span>
              <Badge variant="outline">{cacheStatus.api}</Badge>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Offline Data</span>
              <Badge variant="outline">{cacheStatus.offline}</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Total Cached</span>
              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                {cacheStatus.total}
              </Badge>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePreload}
            disabled={loading}
            className="flex-1"
          >
            <Download className="h-4 w-4 mr-2" />
            Preload Data
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearCache}
            disabled={loading}
            className="flex-1"
          >
            <X className="h-4 w-4 mr-2" />
            Clear Cache
          </Button>
        </div>
        
        {cacheStatus.total > 0 && (
          <div className="text-xs text-muted-foreground">
            Cached data enables offline access to SureBets and notifications
          </div>
        )}
      </CardContent>
    </Card>
  );
}