import { Button } from "@/components/ui/button";

const navItems = [
  { icon: 'dashboard', label: 'Dashboard', active: true },
  { icon: 'task_alt', label: 'Tasks', active: false },
  { icon: 'schedule', label: 'Calendar', active: false },
  { icon: 'analytics', label: 'Analytics', active: false },
];

export default function MobileNav() {
  return (
    <nav className="lg:hidden bg-white border-t border-gray-200 sticky bottom-0 z-30">
      <div className="flex">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            className={`flex-1 flex-col h-auto py-2 px-1 space-y-1 ${
              item.active ? 'text-primary' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="material-icons text-sm">{item.icon}</span>
            <span className="text-xs">{item.label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
}