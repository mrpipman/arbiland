import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Bell, Settings, TestTube } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSocket } from "@/hooks/use-socket";

interface NotificationPreferences {
  enabled: boolean;
  minProfitThreshold: number;
}

export default function NotificationSettings() {
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    enabled: true,
    minProfitThreshold: 2.0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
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

  const handleTestNotification = async () => {
    try {
      await simulateNotification();
      toast({
        title: "Test Notification Sent",
        description: "Check if you received a test SureBet notification",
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
            <Bell className="w-5 h-5" />
            Notification Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notification Settings
        </CardTitle>
        <CardDescription>
          Configure when you receive real-time SureBet notifications
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Connection Status */}
        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
            <span className="text-sm font-medium">
              Real-time Connection: {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>

        {/* Enable/Disable Notifications */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label htmlFor="notifications-enabled">Enable Notifications</Label>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Receive real-time alerts for new SureBet opportunities
            </p>
          </div>
          <Switch
            id="notifications-enabled"
            checked={preferences.enabled}
            onCheckedChange={(enabled) => 
              setPreferences(prev => ({ ...prev, enabled }))
            }
          />
        </div>

        <Separator />

        {/* Profit Threshold */}
        <div className="space-y-3">
          <Label htmlFor="profit-threshold">Minimum Profit Threshold (%)</Label>
          <Input
            id="profit-threshold"
            type="number"
            step="0.1"
            min="0"
            max="100"
            value={preferences.minProfitThreshold}
            onChange={(e) =>
              setPreferences(prev => ({
                ...prev,
                minProfitThreshold: parseFloat(e.target.value) || 0
              }))
            }
            disabled={!preferences.enabled}
          />
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Only notify for SureBets with profit margin above this threshold
          </p>
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button 
            onClick={savePreferences} 
            disabled={isSaving}
            className="flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Settings'}
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleTestNotification}
            disabled={!isConnected || !preferences.enabled}
            className="flex items-center gap-2"
          >
            <TestTube className="w-4 h-4" />
            Test Notification
          </Button>
        </div>

        {/* Help Text */}
        <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
            How Real-time Notifications Work
          </h4>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>• Notifications appear instantly when new SureBets are detected</li>
            <li>• Toast alerts show event name, sport, and profit percentage</li>
            <li>• The header notification badge tracks unread notifications</li>
            <li>• Notifications are filtered by your minimum profit threshold</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}