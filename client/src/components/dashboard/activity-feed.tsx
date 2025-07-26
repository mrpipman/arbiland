import { Card, CardContent, CardHeader } from "@/components/ui/card";

const activities = [
  {
    id: 1,
    type: "completed",
    message: "Task completed: Review design mockups",
    time: "2 hours ago",
    icon: "check_circle",
    color: "green"
  },
  {
    id: 2,
    type: "created",
    message: "New task created: Update project documentation",
    time: "4 hours ago",
    icon: "add",
    color: "blue"
  },
  {
    id: 3,
    type: "reminder",
    message: "Deadline reminder: Client presentation",
    time: "Yesterday",
    icon: "schedule",
    color: "orange"
  }
];

const iconColors = {
  green: "bg-green-100 text-green-600",
  blue: "bg-blue-100 text-blue-600",
  orange: "bg-orange-100 text-orange-600"
};

export default function ActivityFeed() {
  return (
    <Card>
      <CardHeader className="pb-4">
        <h3 className="text-lg font-semibold text-gray-900">Activity</h3>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex space-x-3">
            <div className="flex-shrink-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${iconColors[activity.color as keyof typeof iconColors]}`}>
                <span className="material-icons text-sm">{activity.icon}</span>
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-gray-900">{activity.message}</p>
              <p className="text-xs text-gray-500">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}