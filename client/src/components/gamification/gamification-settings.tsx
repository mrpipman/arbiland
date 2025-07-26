import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Settings, Award, Bell, Users, Gamepad2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { GamificationSetting } from "@shared/schema";

interface GamificationSettingsProps {
  userId: number;
}

export function GamificationSettings({ userId }: GamificationSettingsProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: settingsData, isLoading } = useQuery({
    queryKey: ['gamification-settings', userId],
    queryFn: async () => {
      const response = await fetch(`/api/gamification/settings/${userId}`);
      if (!response.ok) throw new Error('Failed to fetch settings');
      return response.json();
    },
  });

  const settings = settingsData?.settings as GamificationSetting;

  const updateSettingsMutation = useMutation({
    mutationFn: async (newSettings: Partial<GamificationSetting>) => {
      const response = await fetch(`/api/gamification/settings/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      });
      if (!response.ok) throw new Error('Failed to update settings');
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Settings Updated",
        description: "Your gamification preferences have been saved.",
      });
      queryClient.invalidateQueries({ queryKey: ['gamification-settings', userId] });
    },
    onError: (error) => {
      toast({
        title: "Update Failed",
        description: "Could not save settings. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSettingChange = (key: keyof GamificationSetting, value: any) => {
    if (!settings) return;
    
    updateSettingsMutation.mutate({
      [key]: value,
    });
  };

  if (isLoading || !settings) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Gamification Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 bg-muted rounded animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Gamification Settings
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Customize your notification gaming experience
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Achievement Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              <h3 className="font-semibold">Achievements</h3>
            </div>
            
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="enable-achievements">Enable Achievements</Label>
                  <p className="text-xs text-muted-foreground">
                    Track progress and unlock achievement badges
                  </p>
                </div>
                <Switch
                  id="enable-achievements"
                  checked={settings.enableAchievements || false}
                  onCheckedChange={(checked) => handleSettingChange('enableAchievements', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="enable-streak">Streak Tracking</Label>
                  <p className="text-xs text-muted-foreground">
                    Monitor consecutive notification interactions
                  </p>
                </div>
                <Switch
                  id="enable-streak"
                  checked={settings.enableStreakTracking || false}
                  onCheckedChange={(checked) => handleSettingChange('enableStreakTracking', checked)}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Notification Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <h3 className="font-semibold">Notification Features</h3>
            </div>
            
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="enable-badges">Notification Badges</Label>
                  <p className="text-xs text-muted-foreground">
                    Show achievement badges on notifications
                  </p>
                </div>
                <Switch
                  id="enable-badges"
                  checked={settings.enableNotificationBadges || false}
                  onCheckedChange={(checked) => handleSettingChange('enableNotificationBadges', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notification-sound">Achievement Sounds</Label>
                  <p className="text-xs text-muted-foreground">
                    Play sounds when earning achievements
                  </p>
                </div>
                <Switch
                  id="notification-sound"
                  checked={settings.notificationSound || false}
                  onCheckedChange={(checked) => handleSettingChange('notificationSound', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="celebration-animations">Celebration Effects</Label>
                  <p className="text-xs text-muted-foreground">
                    Show confetti and animations for achievements
                  </p>
                </div>
                <Switch
                  id="celebration-animations"
                  checked={settings.celebrationAnimations || false}
                  onCheckedChange={(checked) => handleSettingChange('celebrationAnimations', checked)}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Social Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <h3 className="font-semibold">Social Features</h3>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="enable-leaderboard">Leaderboard Participation</Label>
                <p className="text-xs text-muted-foreground">
                  Show your progress on public leaderboards
                </p>
              </div>
              <Switch
                id="enable-leaderboard"
                checked={settings.enableLeaderboard || false}
                onCheckedChange={(checked) => handleSettingChange('enableLeaderboard', checked)}
              />
            </div>
          </div>

          <Separator />

          {/* Reward Preferences */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Gamepad2 className="h-4 w-4" />
              <h3 className="font-semibold">Reward Preferences</h3>
            </div>
            
            <div className="space-y-2">
              <Label>Preferred Reward Types</Label>
              <div className="flex flex-wrap gap-2">
                {['points', 'badges', 'tokens', 'discounts'].map((type) => {
                  const isSelected = settings.preferredRewardTypes?.includes(type);
                  return (
                    <Badge
                      key={type}
                      variant={isSelected ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => {
                        const current = settings.preferredRewardTypes || [];
                        const updated = isSelected
                          ? current.filter(t => t !== type)
                          : [...current, type];
                        handleSettingChange('preferredRewardTypes', updated);
                      }}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </Badge>
                  );
                })}
              </div>
              <p className="text-xs text-muted-foreground">
                Select which types of rewards you prefer to receive
              </p>
            </div>
          </div>

          {/* Reset Option */}
          <Separator />
          
          <div className="pt-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                handleSettingChange('enableAchievements', true);
                handleSettingChange('enableNotificationBadges', true);
                handleSettingChange('enableStreakTracking', true);
                handleSettingChange('enableLeaderboard', true);
                handleSettingChange('notificationSound', true);
                handleSettingChange('celebrationAnimations', true);
                handleSettingChange('preferredRewardTypes', ['points', 'badges']);
              }}
            >
              Reset to Defaults
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}