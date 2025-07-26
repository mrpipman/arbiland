import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

const tasks = [
  {
    id: 1,
    title: "Update project documentation",
    project: "Website Redesign",
    priority: "Medium",
    dueDate: "Due today",
    completed: false,
    priorityColor: "orange"
  },
  {
    id: 2,
    title: "Review design mockups",
    project: "Mobile App",
    priority: "Completed",
    dueDate: "Yesterday",
    completed: true,
    priorityColor: "green"
  },
  {
    id: 3,
    title: "Set up deployment pipeline",
    project: "DevOps",
    priority: "High",
    dueDate: "Tomorrow",
    completed: false,
    priorityColor: "red"
  }
];

const priorityColors = {
  orange: "bg-orange-100 text-orange-800",
  green: "bg-green-100 text-green-800",
  red: "bg-red-100 text-red-800"
};

export default function TasksList() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Recent Tasks</h3>
          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
            View all
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {tasks.map((task) => (
          <div 
            key={task.id}
            className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group"
          >
            <Checkbox 
              checked={task.completed}
              className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
            />
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {task.title}
              </p>
              <p className="text-sm text-gray-500">{task.project}</p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge 
                variant="secondary"
                className={priorityColors[task.priorityColor as keyof typeof priorityColors]}
              >
                {task.priority}
              </Badge>
              <span className="text-xs text-gray-500">{task.dueDate}</span>
              <Button
                variant="ghost"
                size="icon"
                className="material-icons text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8"
              >
                more_vert
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}