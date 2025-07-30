import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { BookOpen, Award, Play, CheckCircle } from 'lucide-react'

const mockCourses = [
  {
    id: 1,
    title: 'Arbitrage Betting Fundamentals',
    description: 'Learn the basics of risk-free betting',
    progress: 100,
    lessons: 8,
    duration: '2h 30m',
    difficulty: 'Beginner',
    completed: true
  },
  {
    id: 2,
    title: 'Advanced Risk Management',
    description: 'Master portfolio and bankroll management',
    progress: 60,
    lessons: 12,
    duration: '4h 15m',
    difficulty: 'Advanced',
    completed: false
  },
  {
    id: 3,
    title: 'ML Predictions & AI Models',
    description: 'Understanding machine learning in betting',
    progress: 0,
    lessons: 15,
    duration: '6h 45m',
    difficulty: 'Expert',
    completed: false
  }
]

export default function Learning() {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <BookOpen className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Learning Hub
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Master arbitrage betting with expert courses
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00d4aa]">3</div>
                    <div className="text-sm text-gray-400">Courses</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00d4aa]">53%</div>
                    <div className="text-sm text-gray-400">Progress</div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockCourses.map((course) => (
              <Card key={course.id} className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-white mb-2">
                        {course.title}
                      </CardTitle>
                      <p className="text-gray-400 text-sm mb-4">{course.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span>{course.lessons} lessons</span>
                        <span>{course.duration}</span>
                        <Badge 
                          variant="outline" 
                          className={`
                            ${course.difficulty === 'Beginner' ? 'border-green-500 text-green-400' : ''}
                            ${course.difficulty === 'Advanced' ? 'border-yellow-500 text-yellow-400' : ''}
                            ${course.difficulty === 'Expert' ? 'border-red-500 text-red-400' : ''}
                          `}
                        >
                          {course.difficulty}
                        </Badge>
                      </div>
                    </div>
                    {course.completed && (
                      <CheckCircle className="h-6 w-6 text-[#00d4aa]" />
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-white">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                  <Button 
                    className={`w-full ${
                      course.completed 
                        ? 'bg-gray-600 text-white' 
                        : 'bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90'
                    }`}
                  >
                    {course.completed ? (
                      <>
                        <Award className="h-4 w-4 mr-2" />
                        Review Course
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        {course.progress > 0 ? 'Continue' : 'Start Course'}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}