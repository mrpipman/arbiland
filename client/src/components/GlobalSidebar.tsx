import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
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
  LogOut,
  Wallet,
  ChevronUp,
  User
} from 'lucide-react';

export function GlobalSidebar() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Dati utente mock per demo (da sostituire con dati reali)
  const userBudget = '€2,450.00';
  const userPlan = 'Premium Plan';

  const navigation = [
    { name: t('dashboard'), href: '/', icon: BarChart3 },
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
    { name: 'Competitive Intelligence', href: '/competitive-intelligence', icon: Target, badge: 'INTEL' },
    { name: 'API Docs', href: '/api-docs', icon: Settings },
    { name: t('settings'), href: '/settings', icon: Settings },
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
        <div className="p-4 border-t border-white/10 bg-white/5 backdrop-blur-sm">
          {/* Budget Quick View */}
          <div className="mb-4 p-3 bg-white/5 rounded-xl border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Wallet className="w-4 h-4 text-[#00d4aa]" />
                <span className="text-xs text-gray-300">Budget</span>
              </div>
              <span className="text-sm font-semibold text-white">{userBudget}</span>
            </div>
          </div>

          {/* User Profile */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="w-full flex items-center space-x-3 p-2 rounded-xl hover:bg-white/5 transition-colors"
            >
              <div className="w-8 h-8 bg-[#00d4aa] rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-white truncate">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-gray-300">{userPlan}</p>
              </div>
              <ChevronUp className={`w-4 h-4 text-gray-300 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
            </button>

            {/* User Menu Dropdown */}
            {showUserMenu && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-[#0B193D] border border-white/10 rounded-xl shadow-xl backdrop-blur-sm">
                <div className="p-2 space-y-1">
                  <a
                    href="/profile"
                    className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                  >
                    <User className="w-4 h-4" />
                    <span className="text-sm">Profile Settings</span>
                  </a>
                  <a
                    href="/billing"
                    className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                  >
                    <Wallet className="w-4 h-4" />
                    <span className="text-sm">Billing & Budget</span>
                  </a>
                  <div className="border-t border-white/10 my-1"></div>
                  <button
                    onClick={() => {
                      // Logout logic here
                      window.location.href = '/api/auth/logout';
                    }}
                    className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-red-500/10 text-gray-300 hover:text-red-400 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}