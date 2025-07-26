import { AccessibleButton } from "@/components/ui/accessible-button";
import { useTheme } from "@/hooks/use-theme";
import { useNetworkStatus } from "@/hooks/use-network-status";
import { useAuth } from "@/lib/auth";
import { useSocket } from "@/hooks/use-socket";
import AnimatedNotificationBadge from "@/components/notifications/animated-notification-badge";
import { useTranslation } from "react-i18next";
import { useAccessibility } from "@/hooks/use-accessibility";
import LanguageSwitcher from "./language-switcher";
import { OddsStatusBadge } from "@/components/OddsStatusBadge";

interface AppHeaderProps {
  onMenuClick: () => void;
}

export default function AppHeader({ onMenuClick }: AppHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { isOnline, syncStatus } = useNetworkStatus();
  const { user, logout } = useAuth();
  const { unreadCount, clearAllNotifications } = useSocket();
  const { t } = useTranslation();
  const { prefersReducedMotion } = useAccessibility();

  return (
    <>
      <a 
        href="#main-content" 
        className="skip-link"
        aria-label={t('accessibility.skipToMain', 'Salta al contenuto principale')}
      >
        {t('accessibility.skipToMain', 'Salta al contenuto principale')}
      </a>
      
      <header 
        className="bg-primary text-white shadow-lg sticky top-0 z-50"
        role="banner"
        aria-label={t('accessibility.siteHeader', 'Intestazione del sito')}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-3">
            <AccessibleButton
              variant="ghost"
              size="icon"
              className="text-white hover:bg-primary-foreground/10 lg:hidden"
              onClick={onMenuClick}
              ariaLabel={t('accessibility.openMobileMenu', 'Apri menu di navigazione mobile')}
              tabIndex={0}
            >
              <span className="material-icons" aria-hidden="true">menu</span>
            </AccessibleButton>
            <h1 className="text-xl font-medium" role="heading" aria-level={1}>
              TaskFlow
            </h1>
          </div>
        
          <nav className="flex items-center space-x-2" role="navigation" aria-label={t('accessibility.headerNavigation', 'Navigazione intestazione')}>
            {/* Connection Status */}
            <div 
              className="flex items-center space-x-1 text-sm opacity-90"
              role="status"
              aria-live="polite"
              aria-label={t('accessibility.connectionStatus', 'Stato connessione')}
            >
              <span className="material-icons text-lg" aria-hidden="true">
                {isOnline ? 'wifi' : 'wifi_off'}
              </span>
              <span className="hidden sm:inline">{syncStatus}</span>
              <span className="sr-only">
                {isOnline ? t('accessibility.online', 'Online') : t('accessibility.offline', 'Offline')}
              </span>
            </div>
            
            {/* Notifications */}
            <AnimatedNotificationBadge 
              count={unreadCount}
              onClick={clearAllNotifications}
              className="text-white hover:bg-primary-foreground/10"
              aria-label={t('accessibility.notifications', 'Notifiche') + ` (${unreadCount})`}
            />

            {/* Odds Status */}
            <OddsStatusBadge />

            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Theme Toggle */}
            <AccessibleButton
              variant="ghost"
              size="icon"
              className="text-white hover:bg-primary-foreground/10"
              onClick={toggleTheme}
              ariaLabel={theme === 'dark' 
                ? t('accessibility.switchToLight', 'Passa al tema chiaro')
                : t('accessibility.switchToDark', 'Passa al tema scuro')
              }
            >
              <span className="material-icons" aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </AccessibleButton>
            
            {/* User Menu */}
            <div className="flex items-center space-x-2" role="group" aria-label={t('accessibility.userActions', 'Azioni utente')}>
              <span className="text-sm opacity-90 hidden sm:inline" aria-label={t('accessibility.currentUser', 'Utente corrente')}>
                {user?.name || user?.username}
              </span>
              <AccessibleButton
                variant="ghost"
                size="icon"
                className="text-white hover:bg-primary-foreground/10"
                onClick={logout}
                ariaLabel={t('accessibility.signOut', 'Esci')}
              >
                <span className="material-icons" aria-hidden="true">logout</span>
              </AccessibleButton>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}