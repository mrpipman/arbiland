import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";

interface NotificationBadgeProps {
  count: number;
  onClick?: () => void;
  className?: string;
}

export default function NotificationBadge({ count, onClick, className = "" }: NotificationBadgeProps) {
  return (
    <button
      onClick={onClick}
      className={`relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${className}`}
      aria-label={`Notifications (${count} unread)`}
    >
      <Bell className="w-5 h-5" />
      
      {count > 0 && (
        <Badge 
          variant="destructive" 
          className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs font-medium min-w-[20px]"
        >
          {count > 99 ? '99+' : count}
        </Badge>
      )}
    </button>
  );
}