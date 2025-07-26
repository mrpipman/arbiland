import express from "express";
import { z } from "zod";
import { 
  insertNotificationAchievementSchema, 
  insertUserNotificationStatsSchema, 
  insertNotificationInteractionSchema,
  insertGamificationChallengeSchema,
  insertUserChallengeProgressSchema
} from "@shared/schema";
import type { IStorage } from "../storage";

export function createGamificationRoutes(storage: IStorage) {
  const router = express.Router();

  // User Notification Stats endpoints
  router.get("/stats/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const stats = await storage.getUserNotificationStats(userId);
      
      if (!stats) {
        // Create default stats for new user
        const defaultStats = {
          userId,
          totalNotificationsReceived: 0,
          totalNotificationsClicked: 0,
          totalNotificationsIgnored: 0,
          currentStreak: 0,
          longestStreak: 0,
          averageResponseTime: 0,
          totalEngagementPoints: 0,
          currentLevel: 1,
          pointsToNextLevel: 100,
          unlockedFeatures: [],
          preferences: {}
        };
        
        const newStats = await storage.createUserNotificationStats(defaultStats);
        return res.json({ success: true, stats: newStats });
      }
      
      res.json({ success: true, stats });
    } catch (error) {
      console.error("Get user notification stats error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  router.post("/stats/:userId/update", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const updateData = z.object({
        totalNotificationsReceived: z.number().optional(),
        totalNotificationsClicked: z.number().optional(),
        totalNotificationsIgnored: z.number().optional(),
        currentStreak: z.number().optional(),
        longestStreak: z.number().optional(),
        averageResponseTime: z.number().optional(),
        totalEngagementPoints: z.number().optional(),
        currentLevel: z.number().optional(),
        pointsToNextLevel: z.number().optional(),
        unlockedFeatures: z.array(z.string()).optional(),
        preferences: z.record(z.any()).optional()
      }).parse(req.body);

      const updatedStats = await storage.updateUserNotificationStats(userId, updateData);
      res.json({ success: true, stats: updatedStats });
    } catch (error) {
      console.error("Update user notification stats error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Achievement endpoints
  router.get("/achievements", async (req, res) => {
    try {
      const achievements = await storage.getNotificationAchievements();
      res.json({ success: true, achievements });
    } catch (error) {
      console.error("Get achievements error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  router.get("/achievements/user/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const userAchievements = await storage.getUserAchievements(userId);
      res.json({ success: true, achievements: userAchievements });
    } catch (error) {
      console.error("Get user achievements error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  router.post("/achievements/unlock", async (req, res) => {
    try {
      const unlockData = z.object({
        userId: z.number(),
        achievementId: z.number(),
        progress: z.record(z.any()).optional()
      }).parse(req.body);

      const userAchievement = await storage.unlockAchievement(unlockData);
      res.json({ success: true, achievement: userAchievement });
    } catch (error) {
      console.error("Unlock achievement error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Notification interaction tracking
  router.post("/interactions", async (req, res) => {
    try {
      const interactionData = insertNotificationInteractionSchema.parse(req.body);
      
      // Calculate points and bonuses
      const pointsEarned = calculateInteractionPoints(interactionData.interactionType, interactionData.responseTime);
      const streakBonus = await calculateStreakBonus(interactionData.userId);
      const speedBonus = calculateSpeedBonus(interactionData.responseTime);
      
      const interaction = await storage.createNotificationInteraction({
        ...interactionData,
        pointsEarned,
        streakBonus,
        speedBonus
      });

      // Update user stats
      if (interactionData.userId) {
        await updateUserStatsFromInteraction(storage, interactionData.userId, interaction);
        await checkForAchievementUnlocks(storage, interactionData.userId);
      }

      res.json({ success: true, interaction });
    } catch (error) {
      console.error("Create notification interaction error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Challenge endpoints
  router.get("/challenges", async (req, res) => {
    try {
      const challenges = await storage.getActiveChallenges();
      res.json({ success: true, challenges });
    } catch (error) {
      console.error("Get challenges error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  router.get("/challenges/user/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const userChallenges = await storage.getUserChallengeProgress(userId);
      res.json({ success: true, challenges: userChallenges });
    } catch (error) {
      console.error("Get user challenges error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  router.post("/challenges/:challengeId/join", async (req, res) => {
    try {
      const challengeId = parseInt(req.params.challengeId);
      const { userId } = z.object({ userId: z.number() }).parse(req.body);

      const progress = await storage.joinChallenge(userId, challengeId);
      res.json({ success: true, progress });
    } catch (error) {
      console.error("Join challenge error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  router.post("/challenges/:challengeId/progress", async (req, res) => {
    try {
      const challengeId = parseInt(req.params.challengeId);
      const progressData = z.object({
        userId: z.number(),
        progress: z.record(z.any()),
        finalScore: z.number().optional()
      }).parse(req.body);

      const updatedProgress = await storage.updateChallengeProgress(
        progressData.userId, 
        challengeId, 
        progressData.progress,
        progressData.finalScore
      );

      res.json({ success: true, progress: updatedProgress });
    } catch (error) {
      console.error("Update challenge progress error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Leaderboard endpoints
  router.get("/leaderboard", async (req, res) => {
    try {
      const { timeframe = "all", limit = 10 } = req.query;
      const leaderboard = await storage.getEngagementLeaderboard(timeframe as string, parseInt(limit as string));
      res.json({ success: true, leaderboard });
    } catch (error) {
      console.error("Get leaderboard error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Level progression calculation
  router.get("/levels/calculate/:currentPoints", async (req, res) => {
    try {
      const currentPoints = parseInt(req.params.currentPoints);
      const levelInfo = calculateLevelInfo(currentPoints);
      res.json({ success: true, levelInfo });
    } catch (error) {
      console.error("Calculate level error:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  return router;
}

// Helper functions
function calculateInteractionPoints(interactionType: string, responseTime?: number | null): number {
  const basePoints = {
    clicked: 10,
    acted_upon: 15,
    shared: 20,
    saved: 8,
    viewed: 3,
    dismissed: 1
  };
  
  let points = basePoints[interactionType as keyof typeof basePoints] || 1;
  
  // Quick response bonus
  if (responseTime && responseTime < 30) {
    points += 5; // Bonus for responding within 30 seconds
  }
  
  return points;
}

function calculateSpeedBonus(responseTime?: number | null): number {
  if (!responseTime) return 0;
  
  if (responseTime < 10) return 10; // Super quick response
  if (responseTime < 30) return 5;  // Quick response
  if (responseTime < 60) return 2;  // Decent response
  
  return 0;
}

async function calculateStreakBonus(userId?: number | null): Promise<number> {
  if (!userId) return 0;
  // This would normally check the user's current streak from storage
  // For now, return a placeholder
  return 0;
}

async function updateUserStatsFromInteraction(storage: IStorage, userId: number, interaction: any): Promise<void> {
  const stats = await storage.getUserNotificationStats(userId);
  if (!stats) return;

  const totalPoints = stats.totalEngagementPoints + interaction.pointsEarned + interaction.streakBonus + interaction.speedBonus;
  const levelInfo = calculateLevelInfo(totalPoints);

  await storage.updateUserNotificationStats(userId, {
    totalEngagementPoints: totalPoints,
    currentLevel: levelInfo.level,
    pointsToNextLevel: levelInfo.pointsToNext,
    lastInteractionDate: new Date()
  });
}

async function checkForAchievementUnlocks(storage: IStorage, userId: number): Promise<void> {
  // Implementation for checking and unlocking achievements based on user stats
  // This would check various conditions and unlock appropriate achievements
}

function calculateLevelInfo(totalPoints: number): { level: number; pointsToNext: number; progress: number } {
  // Level progression: Level 1: 0-99 points, Level 2: 100-299 points, etc.
  // Formula: points needed for level n = 100 * (n^1.5)
  
  let level = 1;
  let pointsForCurrentLevel = 0;
  let pointsForNextLevel = 100;
  
  while (totalPoints >= pointsForNextLevel) {
    level++;
    pointsForCurrentLevel = pointsForNextLevel;
    pointsForNextLevel = Math.floor(100 * Math.pow(level, 1.5));
  }
  
  const pointsInCurrentLevel = totalPoints - pointsForCurrentLevel;
  const pointsNeededForLevel = pointsForNextLevel - pointsForCurrentLevel;
  const progress = (pointsInCurrentLevel / pointsNeededForLevel) * 100;
  
  return {
    level,
    pointsToNext: pointsForNextLevel - totalPoints,
    progress: Math.round(progress)
  };
}