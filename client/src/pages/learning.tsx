import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  BookOpen, 
  Trophy, 
  Star, 
  Clock, 
  Zap, 
  Brain, 
  Target, 
  CheckCircle2,
  PlayCircle,
  Award,
  TrendingUp
} from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';

interface LearningModule {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedMinutes: number;
  prerequisites: string[];
  xpReward: number;
  tokenReward: number;
  isActive: boolean;
  orderIndex: number;
  progress?: number;
}

interface LearningStats {
  userId: number;
  totalXp: number;
  totalTokens: number;
  modulesCompleted: number;
  quizzesPassed: number;
  currentStreak: number;
  longestStreak: number;
  learnerLevel: number;
  nextLevelXp: number;
  progressToNext: number;
}

interface Quiz {
  id: number;
  moduleId: number;
  title: string;
  description: string;
  questions: {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
  passingScore: number;
  maxAttempts: number;
  timeLimit: number;
  xpReward: number;
  tokenReward: number;
}

export default function Learning() {
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [quizData, setQuizData] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch learning modules
  const { data: modulesData, isLoading: modulesLoading } = useQuery({
    queryKey: ['/api/learning-modules'],
    queryFn: () => apiRequest('GET', '/api/learning-modules')
  });

  // Fetch user learning stats
  const { data: statsData } = useQuery({
    queryKey: ['/api/user/learning-stats'],
    queryFn: () => apiRequest('GET', '/api/user/learning-stats')
  });

  // Fetch user progress
  const { data: progressData } = useQuery({
    queryKey: ['/api/user/learning-progress'],
    queryFn: () => apiRequest('GET', '/api/user/learning-progress')
  });

  // Submit quiz mutation
  const submitQuizMutation = useMutation({
    mutationFn: ({ moduleId, answers, timeSpent }: { moduleId: number; answers: number[]; timeSpent: number }) =>
      apiRequest('POST', `/api/learning-modules/${moduleId}/quiz/submit`, { answers, timeSpent }),
    onSuccess: (result) => {
      setShowResults(true);
      queryClient.invalidateQueries({ queryKey: ['/api/user/learning-stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/user/learning-progress'] });
      
      if (result.data.summary.passed) {
        toast({
          title: "Quiz Passed! 🎉",
          description: `You earned ${result.data.summary.xpEarned} XP and ${result.data.summary.tokensEarned} tokens!`,
          variant: "default",
        });
      } else {
        toast({
          title: "Quiz Complete",
          description: `Score: ${result.data.summary.score}%. You can retake the quiz to improve your score.`,
          variant: "destructive",
        });
      }
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to submit quiz. Please try again.",
        variant: "destructive",
      });
    }
  });

  const modules = modulesData?.data || [];
  const stats = statsData?.data as LearningStats;
  const userProgress = progressData?.data || [];

  // Get difficulty color
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500';
      case 'intermediate': return 'bg-yellow-500';
      case 'advanced': return 'bg-orange-500';
      case 'expert': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // Get user progress for module
  const getModuleProgress = (moduleId: number) => {
    return userProgress.find(p => p.moduleId === moduleId);
  };

  // Start quiz
  const startQuiz = async (module: LearningModule) => {
    try {
      const quizResponse = await apiRequest('GET', `/api/learning-modules/${module.id}/quiz`);
      setQuizData(quizResponse.data);
      setSelectedModule(module);
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
      setShowResults(false);
      setQuizStarted(true);
      
      if (quizResponse.data.timeLimit) {
        setTimeLeft(quizResponse.data.timeLimit);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load quiz. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Timer effect
  useEffect(() => {
    if (timeLeft && timeLeft > 0 && quizStarted && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && quizStarted) {
      // Auto-submit when time runs out
      handleQuizSubmit();
    }
  }, [timeLeft, quizStarted, showResults]);

  // Handle answer selection
  const selectAnswer = (answerIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setUserAnswers(newAnswers);
  };

  // Navigate quiz
  const nextQuestion = () => {
    if (currentQuestionIndex < (quizData?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // Submit quiz
  const handleQuizSubmit = () => {
    if (!quizData || !selectedModule) return;

    const startTime = quizData.timeLimit || 0;
    const timeSpent = startTime - (timeLeft || 0);
    
    submitQuizMutation.mutate({
      moduleId: selectedModule.id,
      answers: userAnswers,
      timeSpent
    });
  };

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (modulesLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-4"
            >
              <h1 className="text-3xl font-bold flex items-center justify-center gap-3 text-white">
                <Brain className="w-8 h-8 text-[#00d4aa]" />
                Learning Hub
              </h1>
              <p className="text-gray-300 text-sm">
                Master sports arbitrage betting through gamified learning modules
              </p>
            </motion.div>
          </CardContent>
        </Card>

        {/* User Stats Dashboard */}
        {stats && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Your Learning Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-blue-600">{stats.totalXp}</div>
                  <div className="text-sm text-muted-foreground">Total XP</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-yellow-600">{stats.totalTokens}</div>
                  <div className="text-sm text-muted-foreground">Tokens</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-green-600">{stats.modulesCompleted}</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-purple-600">Level {stats.learnerLevel}</div>
                  <div className="text-sm text-muted-foreground">Current Level</div>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress to Level {stats.learnerLevel + 1}</span>
                  <span>{stats.totalXp}/{stats.nextLevelXp} XP</span>
                </div>
                <Progress value={stats.progressToNext} className="h-3" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Learning Modules */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Modules</TabsTrigger>
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
          <TabsTrigger value="strategies">Strategies</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module: LearningModule, index: number) => {
              const progress = getModuleProgress(module.id);
              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <Badge 
                            className={`${getDifficultyColor(module.difficulty)} text-white`}
                          >
                            {module.difficulty}
                          </Badge>
                          <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                            {module.title}
                          </CardTitle>
                        </div>
                        {progress?.status === 'completed' && (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        )}
                      </div>
                      <CardDescription>{module.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {module.estimatedMinutes}m
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4" />
                          {module.xpReward} XP
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="w-4 h-4" />
                          {module.tokenReward} tokens
                        </div>
                      </div>
                      
                      {progress && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{progress.progress}%</span>
                          </div>
                          <Progress value={progress.progress} className="h-2" />
                        </div>
                      )}
                      
                      <div className="flex gap-2">
                        <Button
                          onClick={() => startQuiz(module)}
                          className="flex-1"
                          variant={progress?.status === 'completed' ? 'outline' : 'default'}
                        >
                          <Target className="w-4 h-4 mr-2" />
                          {progress?.status === 'completed' ? 'Retake Quiz' : 'Take Quiz'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>
        
        {/* Filter by category */}
        {['basics', 'advanced', 'strategies'].map(category => (
          <TabsContent key={category} value={category} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules
                .filter((module: LearningModule) => module.category === category)
                .map((module: LearningModule, index: number) => {
                  const progress = getModuleProgress(module.id);
                  return (
                    <motion.div
                      key={module.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <Badge 
                                className={`${getDifficultyColor(module.difficulty)} text-white`}
                              >
                                {module.difficulty}
                              </Badge>
                              <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                                {module.title}
                              </CardTitle>
                            </div>
                            {progress?.status === 'completed' && (
                              <CheckCircle2 className="w-6 h-6 text-green-500" />
                            )}
                          </div>
                          <CardDescription>{module.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {module.estimatedMinutes}m
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4" />
                              {module.xpReward} XP
                            </div>
                            <div className="flex items-center gap-1">
                              <Zap className="w-4 h-4" />
                              {module.tokenReward} tokens
                            </div>
                          </div>
                          
                          {progress && (
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Progress</span>
                                <span>{progress.progress}%</span>
                              </div>
                              <Progress value={progress.progress} className="h-2" />
                            </div>
                          )}
                          
                          <div className="flex gap-2">
                            <Button
                              onClick={() => startQuiz(module)}
                              className="flex-1"
                              variant={progress?.status === 'completed' ? 'outline' : 'default'}
                            >
                              <Target className="w-4 h-4 mr-2" />
                              {progress?.status === 'completed' ? 'Retake Quiz' : 'Take Quiz'}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Quiz Modal */}
      <Dialog 
        open={!!selectedModule && quizStarted} 
        onOpenChange={() => {
          setSelectedModule(null);
          setQuizStarted(false);
          setQuizData(null);
          setTimeLeft(null);
        }}
      >
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {quizData && !showResults && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between">
                  <span>{quizData.title}</span>
                  {timeLeft !== null && (
                    <Badge variant={timeLeft < 60 ? 'destructive' : 'default'}>
                      <Clock className="w-4 h-4 mr-1" />
                      {formatTime(timeLeft)}
                    </Badge>
                  )}
                </DialogTitle>
                <DialogDescription>
                  Question {currentQuestionIndex + 1} of {quizData.questions.length}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                <Progress 
                  value={((currentQuestionIndex + 1) / quizData.questions.length) * 100} 
                  className="h-2"
                />
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {quizData.questions[currentQuestionIndex].question}
                  </h3>
                  
                  <RadioGroup
                    value={userAnswers[currentQuestionIndex]?.toString()}
                    onValueChange={(value) => selectAnswer(parseInt(value))}
                  >
                    {quizData.questions[currentQuestionIndex].options.map((option, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                        <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
                
                <div className="flex justify-between">
                  <Button
                    onClick={prevQuestion}
                    disabled={currentQuestionIndex === 0}
                    variant="outline"
                  >
                    Previous
                  </Button>
                  
                  {currentQuestionIndex === quizData.questions.length - 1 ? (
                    <Button
                      onClick={handleQuizSubmit}
                      disabled={userAnswers.length !== quizData.questions.length || submitQuizMutation.isPending}
                    >
                      {submitQuizMutation.isPending ? 'Submitting...' : 'Submit Quiz'}
                    </Button>
                  ) : (
                    <Button
                      onClick={nextQuestion}
                      disabled={userAnswers[currentQuestionIndex] === undefined}
                    >
                      Next
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
          
          {showResults && submitQuizMutation.data && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="space-y-4">
                <Award className="w-16 h-16 mx-auto text-yellow-500" />
                <h2 className="text-2xl font-bold">Quiz Complete!</h2>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-blue-600">
                      {submitQuizMutation.data.data.summary.score}%
                    </div>
                    <div className="text-sm text-muted-foreground">Score</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-green-600">
                      {submitQuizMutation.data.data.summary.xpEarned}
                    </div>
                    <div className="text-sm text-muted-foreground">XP Earned</div>
                  </div>
                </div>
                
                <Badge 
                  variant={submitQuizMutation.data.data.summary.passed ? 'default' : 'destructive'}
                  className="text-lg px-4 py-2"
                >
                  {submitQuizMutation.data.data.summary.passed ? 'PASSED' : 'FAILED'}
                </Badge>
              </div>
              
              <Button
                onClick={() => {
                  setSelectedModule(null);
                  setQuizStarted(false);
                  setShowResults(false);
                }}
                className="w-full"
              >
                Continue Learning
              </Button>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
}