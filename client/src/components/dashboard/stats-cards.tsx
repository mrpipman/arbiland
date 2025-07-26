import { Card, CardContent } from "@/components/ui/card";

const statsData = [
  {
    label: "Total Tasks",
    value: "24",
    change: "+12%",
    icon: "task_alt",
    color: "primary"
  },
  {
    label: "Completed",
    value: "18",
    change: "+8%",
    icon: "check_circle",
    color: "green"
  },
  {
    label: "In Progress",
    value: "4",
    change: "-2%",
    icon: "pending",
    color: "orange"
  },
  {
    label: "Overdue",
    value: "2",
    change: "+1",
    icon: "warning",
    color: "red"
  }
];

const colorClasses = {
  primary: "bg-primary/10 text-primary",
  green: "bg-green-50 text-green-600",
  orange: "bg-orange-50 text-orange-600",
  red: "bg-red-50 text-red-600"
};

const changeColorClasses = {
  primary: "text-green-600",
  green: "text-green-600",
  orange: "text-orange-600",
  red: "text-red-600"
};

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
      {statsData.map((stat, index) => (
        <Card 
          key={stat.label}
          className="hover:shadow-md transition-shadow animate-slide-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                <span className="material-icons">{stat.icon}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center space-x-2">
              <span className={`text-sm font-medium ${changeColorClasses[stat.color as keyof typeof changeColorClasses]}`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-500">from last week</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}