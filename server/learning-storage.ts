import {
  type LearningModule,
  type InsertLearningModule,
  type LearningQuiz,
  type InsertLearningQuiz,
  type UserModuleProgress,
  type InsertUserModuleProgress,
  type UserQuizAttempt,
  type InsertUserQuizAttempt,
  type LearningAchievement,
  type InsertLearningAchievement,
  type UserLearningStats,
  type InsertUserLearningStats,
} from "@shared/schema";

// Learning Module methods for MemStorage
export class LearningModuleStorage {
  private learningModulesMap: Map<number, LearningModule> = new Map();
  private learningQuizzesMap: Map<number, LearningQuiz> = new Map();
  private userModuleProgressMap: Map<string, UserModuleProgress> = new Map();
  private userQuizAttemptsMap: Map<number, UserQuizAttempt> = new Map();
  private learningAchievementsMap: Map<number, LearningAchievement> = new Map();
  private userLearningStatsMap: Map<number, UserLearningStats> = new Map();
  
  private currentLearningModuleId = 1;
  private currentLearningQuizId = 1;
  private currentUserModuleProgressId = 1;
  private currentUserQuizAttemptId = 1;
  private currentLearningAchievementId = 1;
  private currentUserLearningStatsId = 1;

  constructor() {
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create sample learning modules
    const modules = [
      {
        title: "Arbitrage Betting Fundamentals",
        description: "Learn the basics of arbitrage betting and how to identify opportunities",
        category: "basics",
        difficulty: "beginner",
        estimatedMinutes: 20,
        prerequisites: [],
        content: JSON.stringify({
          lessons: [
            {
              title: "What is Arbitrage Betting?",
              content: "Arbitrage betting involves placing bets on all possible outcomes of an event to guarantee profit regardless of the result.",
              video: null,
              quiz: true
            },
            {
              title: "Finding Arbitrage Opportunities",
              content: "Learn how to spot discrepancies in odds across different bookmakers.",
              video: null,
              quiz: true
            }
          ]
        }),
        xpReward: 150,
        tokenReward: 15,
        isActive: true,
        orderIndex: 1
      },
      {
        title: "Kelly Criterion for Optimal Staking",
        description: "Master the Kelly Criterion formula for optimal stake sizing",
        category: "advanced",
        difficulty: "intermediate",
        estimatedMinutes: 30,
        prerequisites: ["Arbitrage Betting Fundamentals"],
        content: JSON.stringify({
          lessons: [
            {
              title: "Understanding the Kelly Formula",
              content: "The Kelly Criterion: f* = (bp - q) / b where f* is the fraction of capital to wager",
              video: null,
              quiz: true
            },
            {
              title: "Practical Kelly Applications",
              content: "Learn when and how to apply Kelly staking in real scenarios",
              video: null,
              quiz: true
            }
          ]
        }),
        xpReward: 200,
        tokenReward: 20,
        isActive: true,
        orderIndex: 2
      },
      {
        title: "Risk Management Strategies",
        description: "Advanced techniques for managing betting portfolio risk",
        category: "strategies",
        difficulty: "advanced",
        estimatedMinutes: 45,
        prerequisites: ["Kelly Criterion for Optimal Staking"],
        content: JSON.stringify({
          lessons: [
            {
              title: "Portfolio Diversification",
              content: "How to spread risk across multiple betting opportunities",
              video: null,
              quiz: true
            },
            {
              title: "Bankroll Management",
              content: "Essential principles for protecting your betting capital",
              video: null,
              quiz: true
            }
          ]
        }),
        xpReward: 250,
        tokenReward: 25,
        isActive: true,
        orderIndex: 3
      }
    ];

    modules.forEach(moduleData => {
      const module = this.createLearningModule(moduleData);
      
      // Create quizzes for each module
      this.createLearningQuiz({
        moduleId: module.id,
        title: `${module.title} Quiz`,
        description: `Test your knowledge of ${module.title.toLowerCase()}`,
        questions: JSON.stringify([
          {
            question: "What is the main goal of arbitrage betting?",
            options: [
              "To maximize risk",
              "To guarantee profit regardless of outcome",
              "To bet on favorites only",
              "To increase odds"
            ],
            correctAnswer: 1,
            explanation: "Arbitrage betting aims to guarantee profit by covering all possible outcomes."
          },
          {
            question: "How many bookmakers do you typically need for arbitrage?",
            options: ["1", "2", "3 or more", "It doesn't matter"],
            correctAnswer: 2,
            explanation: "You need at least 2 bookmakers with different odds, but often 3 or more for better opportunities."
          }
        ]),
        passingScore: 70,
        maxAttempts: 3,
        timeLimit: 300, // 5 minutes
        xpReward: 75,
        tokenReward: 8
      });
    });
  }

  // Learning Module methods
  async getAllLearningModules(): Promise<LearningModule[]> {
    return Array.from(this.learningModulesMap.values()).sort((a, b) => a.orderIndex - b.orderIndex);
  }

  async getLearningModule(id: number): Promise<LearningModule | undefined> {
    return this.learningModulesMap.get(id);
  }

  createLearningModule(module: InsertLearningModule): LearningModule {
    const id = this.currentLearningModuleId++;
    const learningModule: LearningModule = {
      ...module,
      id,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.learningModulesMap.set(id, learningModule);
    return learningModule;
  }

  async updateLearningModule(id: number, module: Partial<InsertLearningModule>): Promise<LearningModule | null> {
    const existing = this.learningModulesMap.get(id);
    if (!existing) return null;
    
    const updated = { ...existing, ...module, updatedAt: new Date() };
    this.learningModulesMap.set(id, updated);
    return updated;
  }

  async deleteLearningModule(id: number): Promise<boolean> {
    return this.learningModulesMap.delete(id);
  }

  // Learning Quiz methods
  async getLearningQuizzesByModule(moduleId: number): Promise<LearningQuiz[]> {
    return Array.from(this.learningQuizzesMap.values()).filter(quiz => quiz.moduleId === moduleId);
  }

  async getLearningQuiz(id: number): Promise<LearningQuiz | undefined> {
    return this.learningQuizzesMap.get(id);
  }

  createLearningQuiz(quiz: InsertLearningQuiz): LearningQuiz {
    const id = this.currentLearningQuizId++;
    const learningQuiz: LearningQuiz = {
      ...quiz,
      id,
      createdAt: new Date()
    };
    this.learningQuizzesMap.set(id, learningQuiz);
    return learningQuiz;
  }

  async updateLearningQuiz(id: number, quiz: Partial<InsertLearningQuiz>): Promise<LearningQuiz | null> {
    const existing = this.learningQuizzesMap.get(id);
    if (!existing) return null;
    
    const updated = { ...existing, ...quiz };
    this.learningQuizzesMap.set(id, updated);
    return updated;
  }

  async deleteLearningQuiz(id: number): Promise<boolean> {
    return this.learningQuizzesMap.delete(id);
  }

  // User Progress methods
  async getUserModuleProgress(userId: number, moduleId: number): Promise<UserModuleProgress | undefined> {
    const key = `${userId}-${moduleId}`;
    return this.userModuleProgressMap.get(key);
  }

  async getUserAllModulesProgress(userId: number): Promise<UserModuleProgress[]> {
    return Array.from(this.userModuleProgressMap.values()).filter(progress => progress.userId === userId);
  }

  async createUserModuleProgress(progress: InsertUserModuleProgress): Promise<UserModuleProgress> {
    const id = this.currentUserModuleProgressId++;
    const key = `${progress.userId}-${progress.moduleId}`;
    const userProgress: UserModuleProgress = {
      ...progress,
      id,
      createdAt: new Date(),
      lastAccessedAt: new Date()
    };
    this.userModuleProgressMap.set(key, userProgress);
    return userProgress;
  }

  async updateUserModuleProgress(userId: number, moduleId: number, progress: Partial<InsertUserModuleProgress>): Promise<UserModuleProgress | null> {
    const key = `${userId}-${moduleId}`;
    const existing = this.userModuleProgressMap.get(key);
    if (!existing) return null;
    
    const updated = { ...existing, ...progress, lastAccessedAt: new Date() };
    this.userModuleProgressMap.set(key, updated);
    return updated;
  }

  // Quiz Attempts methods
  async getUserQuizAttempts(userId: number, quizId: number): Promise<UserQuizAttempt[]> {
    return Array.from(this.userQuizAttemptsMap.values())
      .filter(attempt => attempt.userId === userId && attempt.quizId === quizId)
      .sort((a, b) => a.attemptNumber - b.attemptNumber);
  }

  async createUserQuizAttempt(attempt: InsertUserQuizAttempt): Promise<UserQuizAttempt> {
    const id = this.currentUserQuizAttemptId++;
    const userAttempt: UserQuizAttempt = {
      ...attempt,
      id,
      completedAt: new Date()
    };
    this.userQuizAttemptsMap.set(id, userAttempt);
    return userAttempt;
  }

  // Learning Achievements methods
  async getUserLearningAchievements(userId: number): Promise<LearningAchievement[]> {
    return Array.from(this.learningAchievementsMap.values()).filter(achievement => achievement.userId === userId);
  }

  async createLearningAchievement(achievement: InsertLearningAchievement): Promise<LearningAchievement> {
    const id = this.currentLearningAchievementId++;
    const learningAchievement: LearningAchievement = {
      ...achievement,
      id,
      earnedAt: new Date()
    };
    this.learningAchievementsMap.set(id, learningAchievement);
    return learningAchievement;
  }

  // User Learning Stats methods
  async getUserLearningStats(userId: number): Promise<UserLearningStats | undefined> {
    return this.userLearningStatsMap.get(userId);
  }

  async createUserLearningStats(stats: InsertUserLearningStats): Promise<UserLearningStats> {
    const id = this.currentUserLearningStatsId++;
    const userStats: UserLearningStats = {
      ...stats,
      id,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.userLearningStatsMap.set(stats.userId, userStats);
    return userStats;
  }

  async updateUserLearningStats(userId: number, stats: Partial<InsertUserLearningStats>): Promise<UserLearningStats | null> {
    const existing = this.userLearningStatsMap.get(userId);
    if (!existing) return null;
    
    const updated = { ...existing, ...stats, updatedAt: new Date() };
    this.userLearningStatsMap.set(userId, updated);
    return updated;
  }
}