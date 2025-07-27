import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  const { logoutMutation } = useAuth();

  const handleLogout = () => {
    // Direct logout via API endpoint for immediate redirect
    window.location.href = "/api/logout";
  };

  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
        {subtitle && (
          <p className="text-white/70">{subtitle}</p>
        )}
      </div>
      
      <Button
        onClick={handleLogout}
        variant="ghost"
        size="sm"
        className="text-white hover:bg-white/10 border border-white/20 hover:border-white/40 transition-all duration-200"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Logout
      </Button>
    </div>
  );
}