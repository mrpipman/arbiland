import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from 'react-i18next';
import { 
  TrendingUp, 
  Search, 
  Bell, 
  Crown, 
  Calculator,
  Clock,
  Building,
  BarChart3,
  Globe,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export function GlobalSidebar() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const navigation = [
    { name: t('dashboard'), href: '/', icon: BarChart3, current: window.location.pathname === '/' },
    { name: t('liveOpportunities'), href: '/opportunities', icon: Search, badge: '47' },
    { name: 'Scanner', href: '/scanner', icon: Search, badge: 'NEW' },
    { name: t('dutchMatcher'), href: '/matcher', icon: Calculator, premium: true },
    { name: t('bookmakers'), href: '/bookmakers', icon: Building },
    { name: t('analytics'), href: '/analytics', icon: BarChart3 },
    { name: t('mlPredictions'), href: '/predictions', icon: TrendingUp, premium: true },
    { name: 'Learning Hub', href: '/learning', icon: TrendingUp, badge: 'NEW' },
    { name: 'Achievements', href: '/achievements', icon: Crown, badge: 'NEW' },
    { name: 'Community', href: '/community', icon: Globe, badge: 'NEW' },
    { name: 'Events', href: '/events', icon: Clock, badge: 'NEW' },
    { name: 'Plans', href: '/plans', icon: Crown },
    { name: 'KYC Verification', href: '/kyc', icon: Building, premium: true },
    { name: t('referrals'), href: '/affiliate', icon: Globe },
    { name: '--- ADMIN ---', href: '#admin', icon: null, divider: true },
    { name: 'Admin Dashboard', href: '/admin/dashboard', icon: BarChart3, premium: true },
    { name: 'A/B Testing', href: '/admin/ab-testing', icon: Settings, premium: true },
    { name: 'Geo Compliance', href: '/admin/geo-compliance', icon: Globe, premium: true },
    { name: 'Support Panel', href: '/admin/support', icon: Bell, premium: true },
    { name: '--- TOOLS ---', href: '#tools', icon: null, divider: true },
    { name: 'Notifications', href: '/notifications-center', icon: Bell, badge: '3' },
    { name: 'Risk Management', href: '/risk-management', icon: BarChart3, premium: true },
    { name: '--- SYSTEM ---', href: '#system', icon: null, divider: true },
    { name: 'OddsJam Preview', href: '/oddsjam-preview', icon: TrendingUp, badge: 'PREVIEW' },
    { name: 'API Docs', href: '/api-docs', icon: Settings },
    { name: t('settings'), href: '/settings', icon: Settings },
  ];

  const shouldShow = isExpanded || isHovered;

  return (
    <>
      {/* Hover trigger area */}
      <div 
        className="fixed left-0 top-0 w-4 h-full z-50 bg-transparent"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      />
      
      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-oddsjam-secondary shadow-oddsjam border-r border-oddsjam-surface flex flex-col z-40 transition-all duration-300 ease-in-out ${
          shouldShow ? 'w-64 translate-x-0' : 'w-64 -translate-x-60'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Logo */}
        <div className="p-6 border-b border-oddsjam-surface shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-oddsjam-accent rounded-xl flex items-center justify-center shadow-oddsjam">
                <TrendingUp className="text-white w-6 h-6" />
              </div>
              <div className={`transition-opacity duration-200 ${shouldShow ? 'opacity-100' : 'opacity-0'}`}>
                <h1 className="text-xl font-inter font-bold text-oddsjam-text-primary">ArbiBoard</h1>
                <p className="text-sm text-oddsjam-text-muted">Professional</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-oddsjam-text-muted hover:text-oddsjam-text-primary hover:bg-oddsjam-surface"
            >
              {isExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <div className="px-4 space-y-1">
            {navigation.map((item) => {
              if (item.divider) {
                return (
                  <div 
                    key={item.name} 
                    className={`px-3 py-2 text-xs font-medium text-oddsjam-text-muted uppercase tracking-wider transition-opacity duration-200 ${
                      shouldShow ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {item.name.replace('--- ', '').replace(' ---', '')}
                  </div>
                );
              }
              
              const IconComponent = item.icon;
              const isCurrent = window.location.pathname === item.href;
              
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-200 ${
                    isCurrent
                      ? 'bg-oddsjam-accent text-white shadow-oddsjam'
                      : 'text-oddsjam-text-secondary hover:bg-oddsjam-surface hover:text-oddsjam-text-primary'
                  }`}
                  title={!shouldShow ? item.name : undefined}
                >
                  {IconComponent && <IconComponent className="w-5 h-5 shrink-0" />}
                  <span className={`ml-3 transition-opacity duration-200 ${shouldShow ? 'opacity-100' : 'opacity-0'}`}>
                    {item.name}
                  </span>
                  {item.badge && shouldShow && (
                    <Badge className="ml-auto bg-oddsjam-success text-white text-xs rounded-lg">
                      {item.badge}
                    </Badge>
                  )}
                  {item.premium && shouldShow && (
                    <Badge className="ml-auto bg-oddsjam-warning text-black text-xs rounded-lg">
                      PRO
                    </Badge>
                  )}
                </a>
              );
            })}
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-oddsjam-surface shrink-0">
          <div className="flex items-center space-x-3">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" 
              alt="User profile" 
              className="w-10 h-10 rounded-xl object-cover shadow-oddsjam shrink-0" 
            />
            <div className={`flex-1 transition-opacity duration-200 ${shouldShow ? 'opacity-100' : 'opacity-0'}`}>
              <p className="text-sm font-medium text-oddsjam-text-primary">
                {user ? `${(user as any).firstName || (user as any).email || 'User'}` : 'User'}
              </p>
              <p className="text-xs text-oddsjam-text-muted">Pro Trader</p>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-oddsjam-text-muted hover:text-oddsjam-text-primary hover:bg-oddsjam-surface shrink-0"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {shouldShow && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => {
            setIsExpanded(false);
            setIsHovered(false);
          }}
        />
      )}
    </>
  );
}