import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const getNavigationItems = (t: any) => [
  { icon: 'dashboard', label: t('navigation.dashboard'), href: '/dashboard' },
  { icon: 'radar', label: 'Scanner', href: '/scanner' },
  { icon: 'calculate', label: 'Dutch Matcher', href: '/matcher' },
  { icon: 'admin_panel_settings', label: t('navigation.admin'), href: '/admin' },
  { icon: 'analytics', label: t('navigation.analytics'), href: '/analytics' },
  { icon: 'people', label: t('navigation.community'), href: '/community' },
  { icon: 'military_tech', label: 'Achievements', href: '/achievements' },
  { icon: 'psychology', label: t('navigation.deliveryOptimization'), href: '/delivery-optimization' },
  { icon: 'school', label: 'Learning Hub', href: '/learning' },
  { icon: 'verified_user', label: 'KYC Verification', href: '/kyc' },
  { icon: 'settings', label: t('navigation.settings'), href: '/settings' },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [location] = useLocation();
  const { t } = useTranslation();
  const navigationItems = getNavigationItems(t);
  
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed lg:static lg:translate-x-0 w-64 bg-white shadow-sm border-r border-gray-200 flex-col z-50 transition-transform duration-300",
          "lg:flex",
          isOpen ? "flex translate-x-0" : "hidden -translate-x-full"
        )}
      >
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-auto p-3 space-x-3",
                      location === item.href
                        ? "bg-primary/10 text-primary hover:bg-primary/15" 
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                    )}
                  >
                    <span className="material-icons text-xl">{item.icon}</span>
                    <span className="flex-1 text-left">{item.label}</span>
                  </Button>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center space-x-2 text-green-700">
              <span className="material-icons text-sm">cloud_done</span>
              <span className="text-sm font-medium">PWA Ready</span>
            </div>
            <p className="text-xs text-green-600 mt-1">App can work offline</p>
          </div>
        </div>
      </aside>
    </>
  );
}