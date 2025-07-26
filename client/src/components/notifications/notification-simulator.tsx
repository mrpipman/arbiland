import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TestTube, Zap, Settings, Play, Square } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSocket } from "@/hooks/use-socket";

export default function NotificationSimulator() {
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
      // Send initial test notification
      await simulateNotification();
      
      toast({
        title: "Simulation Started",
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
      title: "Simulation Stopped",
      description: "Notification simulation has been stopped",
    });
  };

  const handleSingleTest = async () => {
    try {
      await simulateNotification();
      toast({
        title: "Test Notification Sent",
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TestTube className="w-5 h-5" />
          Notification Simulator
          <Badge variant={isConnected ? "default" : "destructive"} className="ml-auto">
            {isConnected ? "Connected" : "Disconnected"}
          </Badge>
        </CardTitle>
        <CardDescription>
          Test and configure real-time notification behavior for development
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {/* Connection Status */}
        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-sm font-medium">
              Socket.io Status: {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          {process.env.NODE_ENV === 'development' && (
            <Badge variant="outline">Development Mode</Badge>
          )}
        </div>

        {/* Simulation Controls */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="interval">Interval (seconds)</Label>
              <Input
                id="interval"
                type="number"
                min="5"
                max="300"
                value={interval}
                onChange={(e) => setInterval(parseInt(e.target.value) || 60)}
                disabled={isSimulating}
              />
            </div>
            <div className="space-y-2">
              <Label>Simulation Mode</Label>
              <div className="flex gap-2">
                <Button
                  variant={!burstMode ? "default" : "outline"}
                  size="sm"
                  onClick={() => setBurstMode(false)}
                  disabled={isSimulating}
                >
                  Normal
                </Button>
                <Button
                  variant={burstMode ? "default" : "outline"}
                  size="sm"
                  onClick={() => setBurstMode(true)}
                  disabled={isSimulating}
                  className="flex items-center gap-1"
                >
                  <Zap className="w-3 h-3" />
                  Burst
                </Button>
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-600 dark:text-gray-400">
            {burstMode 
              ? `⚡ Burst mode: High-frequency notifications every ${Math.min(interval, 5)} seconds for stress testing`
              : `🔄 Normal mode: Notifications every ${interval} seconds for development testing`
            }
          </div>
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {!isSimulating ? (
            <Button 
              onClick={handleStartSimulation}
              disabled={!isConnected}
              className="flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              Start Simulation
            </Button>
          ) : (
            <Button 
              onClick={handleStopSimulation}
              variant="destructive"
              className="flex items-center gap-2"
            >
              <Square className="w-4 h-4" />
              Stop Simulation
            </Button>
          )}
          
          <Button 
            variant="outline" 
            onClick={handleSingleTest}
            disabled={!isConnected}
            className="flex items-center gap-2"
          >
            <TestTube className="w-4 h-4" />
            Single Test
          </Button>
        </div>

        {/* Environment Info */}
        <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Environment Configuration
          </h4>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>• Default interval: 60 seconds (configurable via DEV_NOTIFICATION_INTERVAL)</li>
            <li>• Burst mode: 5 seconds for stress testing (--burst flag)</li>
            <li>• Server-side simulation runs automatically in development</li>
            <li>• Production mode disables all simulation features</li>
          </ul>
        </div>

        {/* Usage Instructions */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <h4 className="font-medium mb-2">Server Configuration</h4>
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">DEV_NOTIFICATION_INTERVAL=30</code> - Set custom interval (seconds)</p>
            <p><code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">npm run dev -- --burst</code> - Enable burst mode for stress testing</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}