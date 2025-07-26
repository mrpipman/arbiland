import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, Zap, Target, Crown } from "lucide-react";
import type { UserAchievement } from "@shared/schema";

interface AchievementCardProps {
  achievement: UserAchievement & {
    progressPercentage: number;
    nextLevelTarget: number | null;
    achievementInfo: any;
  };
}

const achievementIcons = {
  speed_demon: Zap,
  notification_ninja: Target,
  streak_master: Trophy,
  early_bird: Star,
  engagement_champion: Crown,
};

const rarityColors = {
  common: "bg-gray-500",
  rare: "bg-blue-500", 
  epic: "bg-purple-500",
  legendary: "bg-yellow-500",
};

export function AchievementCard({ achievement }: AchievementCardProps) {
  const IconComponent = achievementIcons[achievement.achievementType as keyof typeof achievementIcons] || Trophy;
  const { achievementInfo } = achievement;
  
  if (!achievementInfo) return null;

  const currentLevelInfo = achievementInfo.levels.find((l: any) => l.level === achievement.level);
  const isMaxLevel = achievement.nextLevelTarget === null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className={`relative overflow-hidden ${achievement.isCompleted ? 'border-yellow-400 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20' : ''}`}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-full ${achievement.isCompleted ? 'bg-yellow-400 text-white' : 'bg-muted'}`}>
                <IconComponent className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg">{currentLevelInfo?.name || achievementInfo.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{achievementInfo.description}</p>
              </div>
            </div>
            <Badge variant={achievement.isCompleted ? "default" : "secondary"}>
              Level {achievement.level}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{achievement.currentProgress} / {achievement.nextLevelTarget || achievement.targetProgress}</span>
            </div>
            <Progress 
              value={isMaxLevel ? 100 : achievement.progressPercentage} 
              className="h-2"
            />
            {isMaxLevel && (
              <p className="text-xs text-center text-yellow-600 dark:text-yellow-400 font-medium">
                🏆 Max Level Achieved!
              </p>
            )}
          </div>

          {/* Points earned */}
          <div className="flex justify-between items-center text-sm">
            <span>Points Earned:</span>
            <span className="font-semibold text-primary">{achievement.pointsEarned}</span>
          </div>

          {/* Next level info */}
          {!isMaxLevel && achievement.nextLevelTarget && (
            <div className="p-3 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground">Next Level:</p>
              <p className="text-sm font-medium">
                {achievementInfo.levels.find((l: any) => l.level === achievement.level + 1)?.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {achievement.nextLevelTarget - achievement.currentProgress} more to go
              </p>
            </div>
          )}

          {achievement.isCompleted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-2 right-2"
            >
              <div className="bg-yellow-400 text-white rounded-full p-1">
                <Trophy className="h-4 w-4" />
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}