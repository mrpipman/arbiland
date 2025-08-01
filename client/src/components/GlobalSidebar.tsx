import { useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
interface User {
  id: string
  email: string
  plan: string
  role?: string
}
import {
  BarChart3,
  Search,
  Calculator,
  Building,
  TrendingUp,
  Crown,
  Globe,
  Clock,
  Bell,
  Settings,
  Target,
  User as UserIcon,
  Power,
  ChevronRight,
  Radar,
  GraduationCap,
  Users,
  Shield,
  Gift
} from 'lucide-react';
import { NotificationBell } from '@/components/NotificationBell';

export function GlobalSidebar() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();

  // Define all navigation items with access requirements
  const allNavigation = [
    { name: t('navigation.dashboard'), href: '/', icon: BarChart3, plans: ['trial', 'basics', 'standard', 'premium', 'admin'] },
    { name: t('navigation.opportunities'), href: '/opportunities', icon: Search, badge: '47', plans: ['basics', 'standard', 'premium', 'admin'] },
    { name: t('navigation.scanner'), href: '/scanner', icon: Radar, badge: 'NEW', plans: ['trial', 'basics', 'standard', 'premium', 'admin'] },
    { name: 'Dutch Matcher', href: '/matcher', icon: Calculator, plans: ['basics', 'standard', 'premium', 'admin'] },
    { name: t('navigation.bookmakers'), href: '/bookmakers', icon: Building, plans: ['basics', 'standard', 'premium', 'admin'] },
    { name: 'Bonus Bookmaker', href: '/bonuses', icon: Gift, badge: 'HOT', plans: ['standard', 'premium', 'admin'] },
    { name: t('navigation.analytics'), href: '/analytics', icon: BarChart3, plans: ['basics', 'standard', 'premium', 'admin'] },
    { name: t('navigation.portfolio'), href: '/portfolio', icon: Target, plans: ['premium', 'admin'] },
    { name: t('navigation.predictions'), href: '/predictions', icon: TrendingUp, plans: ['standard', 'premium', 'admin'] },
    { name: t('navigation.learning'), href: '/learning', icon: GraduationCap, badge: 'NEW', plans: ['trial', 'basics', 'standard', 'premium', 'admin'] },
    { name: t('navigation.achievements'), href: '/achievements', icon: Crown, badge: 'NEW', plans: ['standard', 'premium', 'admin'] },
    { name: t('navigation.community'), href: '/community', icon: Users, badge: 'NEW', plans: ['standard', 'premium', 'admin'] },
    { name: t('navigation.events'), href: '/events', icon: Clock, badge: 'NEW', plans: ['standard', 'premium', 'admin'] },
    { name: t('navigation.plans'), href: '/plans', icon: Crown, plans: ['trial', 'basics', 'standard', 'premium', 'admin'] },
    { name: t('navigation.kycVerification'), href: '/kyc', icon: Building, plans: ['trial', 'basics', 'standard', 'premium', 'admin'] },
    { name: t('navigation.affiliate'), href: '/affiliate', icon: Globe, plans: ['basics', 'standard', 'premium', 'admin'] },
    // Premium-only sections  
    { name: 'Automated Bet Executor', href: '/bet-executor', icon: Target, badge: 'AUTO', plans: ['premium', 'admin'] },
    { name: 'Strategic Dashboard', href: '/strategic-dashboard', icon: BarChart3, badge: 'PRO', plans: ['premium', 'admin'] },
    { name: 'White-label Solutions', href: '/white-label', icon: Building, plans: ['premium', 'admin'] },
    { name: 'Custom Integrations', href: '/integrations', icon: Settings, plans: ['premium', 'admin'] },
    // Admin-only sections
    { name: '--- ADMIN ---', href: '#admin', icon: null, divider: true, plans: ['admin'] },
    { name: t('navigation.adminDashboard'), href: '/admin/dashboard', icon: BarChart3, plans: ['admin'] },
    { name: 'Affiliate Revenue', href: '/admin/affiliate-revenue', icon: Globe, badge: 'NEW', plans: ['admin'] },
    { name: 'Strategic Command Center', href: '/strategic-dashboard', icon: Target, plans: ['trial', 'basics', 'standard', 'premium', 'admin'] },
    { name: 'Strategic Test', href: '/strategic-test', icon: Target, badge: 'TEST', plans: ['admin'] },
    { name: t('navigation.abTesting'), href: '/admin/ab-testing', icon: Settings, plans: ['admin'] },
    { name: t('navigation.geoCompliance'), href: '/admin/geo-compliance', icon: Globe, plans: ['admin'] },
    { name: t('navigation.notificationsCenter'), href: '/notifications-center', icon: Bell, plans: ['admin'] },
    { name: t('navigation.supportPanel'), href: '/admin/support', icon: Settings, plans: ['admin'] },
    { name: t('navigation.riskManagement'), href: '/risk-management', icon: Shield, plans: ['admin'] },
    { name: t('navigation.competitiveIntelligence'), href: '/competitive-intelligence', icon: Target, plans: ['admin'] },
    { name: t('navigation.apiDocumentation'), href: '/api-docs', icon: Settings, plans: ['admin'] },
    { name: t('navigation.settings'), href: '/settings', icon: Settings, plans: ['trial', 'basics', 'standard', 'premium', 'admin'] },
  ];

  // Show all features but mark which ones require upgrade
  const getCurrentPlan = () => {
    if (!user) return 'trial';
    if (user.role === 'admin') return 'admin';
    return user.plan || 'trial';
  };

  const currentPlan = getCurrentPlan();
  
  // Filter out admin-only features for non-admin users, show others with access control
  const navigation = allNavigation
    .filter(item => {
      // Hide admin features completely for non-admin users
      if (currentPlan !== 'admin' && item.plans?.includes('admin') && item.plans?.length === 1) {
        return false;
      }
      return true;
    })
    .map(item => ({
      ...item,
      hasAccess: item.plans?.includes(currentPlan) || false,
      needsUpgrade: !item.plans?.includes(currentPlan)
    }));

  return (
    <>
      {/* Fixed Sidebar - OddsJam Style */}
      <aside className="fixed left-0 top-0 h-full w-64 border-r flex flex-col z-40 bg-[#0B193D] border-white/10">
        {/* Logo */}
        <div className="p-6 border-b border-white/10 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#00d4aa] rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-inter font-bold text-white">ArbiBoard</h1>
              <p className="text-sm text-gray-300">Beat the Odds</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <div className="px-4 space-y-1">
            {navigation.map((item, index) => {
              if (item.divider) {
                return (
                  <div 
                    key={`${item.name}-${index}`}
                    className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider"
                  >
                    {item.name.replace('--- ', '').replace(' ---', '')}
                  </div>
                );
              }
              
              const IconComponent = item.icon;
              const isCurrent = window.location.pathname === item.href;
              
              return (
                <a
                  key={`${item.name}-${index}`}
                  href={item.hasAccess ? item.href : '#'}
                  onClick={(e) => {
                    if (!item.hasAccess) {
                      e.preventDefault();
                      // Show upgrade modal for premium features only (not admin)
                      const requiredPlan = item.plans?.find(plan => ['basics', 'standard', 'premium'].includes(plan)) || 'premium';
                      console.log(`Feature ${item.name} requires upgrade to ${requiredPlan}`);
                    }
                  }}
                  className={`flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-200 ${
                    isCurrent
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : item.hasAccess 
                        ? 'text-white hover:bg-white/10 hover:text-white' 
                        : 'text-gray-400 hover:bg-white/5 cursor-pointer'
                  }`}
                >
                  {IconComponent && <IconComponent className="w-5 h-5 shrink-0" />}
                  <span className="ml-3 truncate">{item.name}</span>
                  {item.badge && (
                    <span className="ml-auto px-2 py-0.5 text-xs font-semibold rounded-full bg-[#00d4aa] text-white">
                      {item.badge}
                    </span>
                  )}
                  {!item.hasAccess && (
                    <Crown className="w-3 h-3 ml-auto text-[#00d4aa]" />
                  )}
                </a>
              );
            })}
          </div>
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-[#00d4aa] rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-semibold">
                {(user as any)?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">
                {(user as any)?.name || 'User'}
              </p>
              <p className="text-xs text-gray-300">
                {user?.role === 'admin' ? 'Admin Access' :
                 user?.plan === 'basics' ? 'Basics Plan' :
                 user?.plan === 'standard' ? 'Standard Plan' :
                 user?.plan === 'premium' ? 'Premium Plan' :
                 'Free Trial'}
              </p>
            </div>
            <NotificationBell />
          </div>
          
          {/* Profile and Logout buttons */}
          <div className="space-y-1">
            <a
              href="/profile"
              className="flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-200 text-gray-300 hover:bg-white/10 hover:text-white"
            >
              <UserIcon className="w-4 h-4" />
              <span className="ml-3">Profile</span>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </a>
            
            <a
              href="/security"
              className="flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-200 text-gray-300 hover:bg-white/10 hover:text-white"
            >
              <Shield className="w-4 h-4" />
              <span className="ml-3">Security</span>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </a>
            
            <button
              onClick={() => {
                // Clear localStorage and redirect to landing page
                localStorage.removeItem('currentUser');
                localStorage.setItem('loggedOut', 'true');
                window.location.href = '/';
              }}
              className="w-full flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-200 text-red-400 hover:bg-red-500/20 hover:text-red-300"
            >
              <Power className="w-4 h-4" />
              <span className="ml-3">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}