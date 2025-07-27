import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { usePlanSimulation } from '@/hooks/usePlanSimulation';
import { Button } from '@/components/ui/button';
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
  User,
  Power,
  ChevronRight,
  Radar,
  GraduationCap,
  Users,
  Shield,
  Gift,
  DollarSign,
  Zap,
  PieChart
} from 'lucide-react';
import { NotificationBell } from '@/components/NotificationBell';

export function GlobalSidebar() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const { effectivePlan, hasAccess, getPlanDisplayName, isAdmin } = usePlanSimulation();

  const navigation = [
    { name: t('navigation.dashboard'), href: '/', icon: BarChart3 },
    { name: t('navigation.opportunities'), href: '/opportunities', icon: Search, badge: '47' },
    { name: t('navigation.scanner'), href: '/scanner', icon: Radar, badge: 'NEW' },
    { name: 'Dutch Matcher', href: '/matcher', icon: Calculator, premium: true },
    { name: t('navigation.bookmakers'), href: '/bookmakers', icon: Building },
    { name: 'Bonus Bookmaker', href: '/bonuses', icon: Gift, badge: 'HOT' },
    { name: t('navigation.analytics'), href: '/analytics', icon: BarChart3 },
    { name: t('navigation.portfolio'), href: '/portfolio', icon: Target, premium: true },
    { name: t('navigation.predictions'), href: '/predictions', icon: TrendingUp, premium: true },
    { name: t('navigation.learning'), href: '/learning', icon: GraduationCap, badge: 'NEW' },
    { name: t('navigation.achievements'), href: '/achievements', icon: Crown, badge: 'NEW' },
    { name: t('navigation.community'), href: '/community', icon: Users, badge: 'NEW' },
    { name: t('navigation.events'), href: '/events', icon: Clock, badge: 'NEW' },
    { name: t('navigation.plans'), href: '/plans', icon: Crown },
    { name: t('navigation.kycVerification'), href: '/kyc', icon: Building, premium: true },
    { name: t('navigation.affiliate'), href: '/affiliate', icon: Globe },
    { name: '--- BUSINESS INTELLIGENCE ---', href: '#business', icon: null, divider: true, adminOnly: true },
    { name: 'Strategic Command Center', href: '/strategic-dashboard', icon: Target, premium: true, adminOnly: true },
    { name: 'Competitive Intelligence', href: '/competitive-intelligence', icon: Target, badge: 'INTEL', premium: true, adminOnly: true },
    { name: 'Partner Revenue Dashboard', href: '/admin/partner-stats', icon: DollarSign, premium: true, adminOnly: true },
    { name: 'Affiliate Analytics', href: '/admin/notification-analytics', icon: PieChart, premium: true, adminOnly: true },
    { name: '--- OPERATIONS ---', href: '#operations', icon: null, divider: true, adminOnly: true },
    { name: t('navigation.adminDashboard'), href: '/admin/dashboard', icon: BarChart3, premium: true, adminOnly: true },
    { name: 'Admin Bookmakers', href: '/admin/bookmakers', icon: Building, premium: true, adminOnly: true },
    { name: t('navigation.supportPanel'), href: '/admin/support', icon: Bell, premium: true, adminOnly: true },
    { name: t('navigation.abTesting'), href: '/admin/ab-testing', icon: Settings, premium: true, adminOnly: true },
    { name: t('navigation.geoCompliance'), href: '/admin/geo-compliance', icon: Globe, premium: true, adminOnly: true },
    { name: t('navigation.riskManagement'), href: '/risk-management', icon: BarChart3, premium: true, adminOnly: true },
    { name: '--- USER FEATURES ---', href: '#user', icon: null, divider: true },
    { name: t('navigation.apiDocs'), href: '/api-docs', icon: Settings },
    { name: t('navigation.settings'), href: '/settings', icon: Settings },
  ];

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
            {navigation.filter(item => {
              // Hide admin-only items from non-admin users
              if (item.adminOnly && !isAdmin) {
                return false;
              }
              
              // Apply plan-based filtering to hide features not available in current plan
              if (item.premium && !item.adminOnly) {
                return isAdmin || hasAccess('hasAdminAccess');
              }
              
              // Filter specific features based on plan capabilities
              if (item.href === '/predictions') {
                return hasAccess('hasMLPredictions');
              }
              if (item.href === '/opportunities' && hasAccess('hasLiveBetting') === false) {
                return false; // Hide live opportunities for basics plan
              }
              
              return true;
            }).map((item, index) => {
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
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-200 ${
                    isCurrent
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {IconComponent && <IconComponent className="w-5 h-5 shrink-0" />}
                  <span className="ml-3 truncate">{item.name}</span>
                  {item.badge && (
                    <span className="ml-auto px-2 py-0.5 text-xs font-semibold rounded-full bg-primary text-primary-foreground">
                      {item.badge}
                    </span>
                  )}
                  {item.premium && (
                    <Crown className="w-3 h-3 ml-auto text-primary" />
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
              <p className="text-xs text-gray-300">{getPlanDisplayName()}</p>
            </div>
            <NotificationBell />
          </div>
          
          {/* Profile and Logout buttons */}
          <div className="space-y-1">
            <a
              href="/profile"
              className="flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-200 text-gray-300 hover:bg-white/10 hover:text-white"
            >
              <User className="w-4 h-4" />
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
                // Forza il logout e reindirizza alla landing page
                window.location.href = '/api/logout';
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