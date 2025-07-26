import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MousePointer, X, Share2, Bookmark, Zap, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useAudioFeedback } from "@/hooks/use-audio-feedback";
import { useConfettiCelebration } from "@/lib/animation-config";

interface NotificationInteractionTrackerProps {
  notification: {
    id: number;
    title: string;
    message: string;
    type: string;
  };
  userId: number;
  onInteraction?: (type: string, points: number) => void;
}

const interactionIcons = {
  view: Eye,
  click: MousePointer,
  dismiss: X,
  share: Share2,
  bookmark: Bookmark,
};

const interactionLabels = {
  view: "View",
  click: "Click",
  dismiss: "Dismiss", 
  share: "Share",
  bookmark: "Bookmark",
};

const interactionColors = {
  view: "bg-blue-500",
  click: "bg-green-500",
  dismiss: "bg-gray-500",
  share: "bg-purple-500", 
  bookmark: "bg-orange-500",
};

export function NotificationInteractionTracker({ 
  notification, 
  userId, 
  onInteraction 
}: NotificationInteractionTrackerProps) {
  const [startTime] = useState(Date.now());
  const [hasInteracted, setHasInteracted] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const { toast } = useToast();
  const { playSound } = useAudioFeedback();
  const { triggerConfetti } = useConfettiCelebration();
  const queryClient = useQueryClient();

  // Auto-track view interaction
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasInteracted) {
        handleInteraction('view');
      }
    }, 2000); // Track view after 2 seconds

    return () => clearTimeout(timer);
  }, []);

  const trackInteractionMutation = useMutation({
    mutationFn: async (interactionData: any) => {
      return apiRequest('/api/gamification/interactions', {
        method: 'POST',
        body: JSON.stringify(interactionData),
      });
    },
    onSuccess: (data) => {
      playSound('success');
      
      if (data.shouldCelebrate) {
        triggerConfetti('medium');
      }

      // Show achievement notifications
      if (data.achievementUpdates?.length > 0) {
        data.achievementUpdates.forEach((update: any) => {
          if (update.levelUp && update.notification) {
            toast({
              title: update.notification.title,
              description: update.notification.message,
              duration: 5000,
            });
            playSound('celebration');
          }
        });
      }

      // Show points reward
      if (data.pointsEarned > 0) {
        toast({
          title: `+${data.pointsEarned} Points!`,
          description: data.rewardMessage,
          duration: 3000,
        });
      }

      onInteraction?.(data.interaction.interactionType, data.pointsEarned);

      // Invalidate achievements cache
      queryClient.invalidateQueries({ queryKey: ['achievements', userId] });
    },
    onError: (error) => {
      console.error('Failed to track interaction:', error);
      playSound('error');
    }
  });

  const handleInteraction = (type: string) => {
    if (hasInteracted && type === 'view') return; // Prevent duplicate views

    const responseTime = Date.now() - startTime;
    
    trackInteractionMutation.mutate({
      userId,
      notificationId: notification.id,
      interactionType: type,
      responseTime,
      streakCount: currentStreak + 1,
      deviceType: window.innerWidth < 768 ? 'mobile' : 'desktop',
    });

    setHasInteracted(true);
    setCurrentStreak(prev => prev + 1);
  };

  const getResponseTimeCategory = () => {
    const responseTime = Date.now() - startTime;
    if (responseTime < 5000) return 'lightning';
    if (responseTime < 15000) return 'fast';
    if (responseTime < 30000) return 'good';
    return 'slow';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative"
    >
      <Card className="border-2 border-dashed border-primary/50 bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardContent className="p-4">
          <div className="space-y-4">
            {/* Notification content */}
            <div>
              <h4 className="font-semibold text-lg">{notification.title}</h4>
              <p className="text-sm text-muted-foreground">{notification.message}</p>
            </div>

            {/* Interaction buttons */}
            <div className="flex flex-wrap gap-2">
              {Object.entries(interactionIcons).map(([type, Icon]) => {
                const isDisabled = hasInteracted && type === 'view';
                
                return (
                  <Button
                    key={type}
                    variant="outline"
                    size="sm"
                    onClick={() => handleInteraction(type)}
                    disabled={isDisabled || trackInteractionMutation.isPending}
                    className={`flex items-center gap-1 ${hasInteracted && type !== 'view' ? 'opacity-50' : ''}`}
                  >
                    <Icon className="h-3 w-3" />
                    {interactionLabels[type as keyof typeof interactionLabels]}
                  </Button>
                );
              })}
            </div>

            {/* Real-time feedback */}
            <AnimatePresence>
              {hasInteracted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-xs"
                >
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    {getResponseTimeCategory()}
                  </Badge>
                  
                  {currentStreak > 1 && (
                    <Badge variant="default" className="flex items-center gap-1">
                      <Award className="h-3 w-3" />
                      {currentStreak}x streak
                    </Badge>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Loading state */}
            {trackInteractionMutation.isPending && (
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                className="h-1 bg-primary rounded-full"
                transition={{ duration: 0.5 }}
              />
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}