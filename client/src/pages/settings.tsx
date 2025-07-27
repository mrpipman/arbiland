import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";
import AnimatedLayout, { getChildVariants } from "@/components/layout/animated-layout";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";
import MobileNav from "@/components/layout/mobile-nav";
import NotificationSettings from "@/components/notifications/notification-settings";
import AnimatedNotificationPreferences from "@/components/notifications/animated-notification-preferences";
import AnimatedSimulatorControls from "@/components/notifications/animated-simulator-controls";
import ToastMareaDemo from "@/components/notifications/toast-marea-demo";
import AnimationSpeedSelector from "@/components/settings/animation-speed-selector";
import AudioFeedbackSettings from "@/components/settings/audio-feedback-settings";
import { SmartFilterSettings } from "@/components/notifications/smart-filter-settings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Bell, User, Shield, Zap, Smartphone, Brain } from "lucide-react";
import PushNotificationSetup from "@/components/mobile/push-notification-setup";
import NativeStatusIndicator from "@/components/mobile/native-status-indicator";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/ui/language-switcher";
// import { PWACacheStatus } from '@/components/pwa/install-prompt';

export default function SettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useIsMobile();
  const { user } = useAuth();
  const { t } = useTranslation();
  const childVariants = getChildVariants();

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <Settings className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">{t('navigation.settings')}</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t('settings.description')} Configure your platform preferences and account settings.
            </p>
            <div className="mt-4">
              <NativeStatusIndicator />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        <AnimatedLayout>
          <motion.div variants={childVariants}>
            <Tabs defaultValue="notifications" className="space-y-6">
              <TabsList className="grid w-full grid-cols-7 bg-white/10 border-white/20">
                <TabsTrigger value="notifications" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Bell className="w-4 h-4" />
                  {t('settings.tabs.notifications')}
                </TabsTrigger>
                <TabsTrigger value="smart-filter" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Brain className="w-4 h-4" />
                  {t('settings.tabs.aiFilter')}
                </TabsTrigger>
                <TabsTrigger value="profile" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <User className="w-4 h-4" />
                  {t('settings.tabs.profile')}
                </TabsTrigger>
                <TabsTrigger value="language" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Settings className="w-4 h-4" />
                  {t('settings.tabs.language')}
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Shield className="w-4 h-4" />
                  {t('settings.tabs.security')}
                </TabsTrigger>
                <TabsTrigger value="animations" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Zap className="w-4 h-4" />
                  {t('settings.tabs.animations')}
                </TabsTrigger>
                <TabsTrigger value="mobile" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                  <Smartphone className="w-4 h-4" />
                  {t('settings.tabs.mobile')}
                </TabsTrigger>
              </TabsList>

              {/* Notifications Tab */}
              <TabsContent value="notifications" className="space-y-6">
                <AnimatedNotificationPreferences />
                
                {/* Development Simulator (only show in development) */}
                {process.env.NODE_ENV === 'development' && (
                  <>
                    <AnimatedSimulatorControls />
                    <ToastMareaDemo />
                  </>
                )}
              </TabsContent>

              {/* Smart Filter Tab */}
              <TabsContent value="smart-filter" className="space-y-6">
                <SmartFilterSettings />
              </TabsContent>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <User className="w-5 h-5" />
                      Profile Information
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Update your personal information and preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm text-white">
                        <div>
                          <span className="font-medium">User ID:</span>
                          <span className="ml-2">{user?.id || 'Not available'}</span>
                        </div>
                        <div>
                          <span className="font-medium">Email:</span>
                          <span className="ml-2">{user?.email || 'Not available'}</span>
                        </div>
                        <div>
                          <span className="font-medium">Plan:</span>
                          <span className="ml-2">{user?.plan || 'Free Trial'}</span>
                        </div>
                        <div>
                          <span className="font-medium">Status:</span>
                          <span className="ml-2 text-[#00d4aa]">Active</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                        Profile editing features will be available in a future update.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Security Settings
                    </CardTitle>
                    <CardDescription>
                      Manage your account security and authentication
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
                          Account Security
                        </h4>
                        <ul className="text-sm text-green-800 dark:text-green-200 space-y-1">
                          <li>• Password authentication is enabled</li>
                          <li>• Session management is active</li>
                          <li>• Rate limiting protection is enabled</li>
                        </ul>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Additional security features like two-factor authentication and password change will be available in future updates.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Animations Tab */}
              <TabsContent value="animations" className="space-y-6">
                <AnimationSpeedSelector />
                <AudioFeedbackSettings />
              </TabsContent>

              {/* Language Tab */}
              <TabsContent value="language" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>{t('settings.language.title')}</CardTitle>
                    <CardDescription>
                      {t('settings.language.description')}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{t('settings.language.current')}:</span>
                        <LanguageSwitcher variant="default" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {t('settings.language.supportedInfo')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Mobile App Tab */}
              <TabsContent value="mobile" className="space-y-6">
                <PushNotificationSetup />
                
                <Card>
                  <CardHeader>
                    <CardTitle>{t('settings.mobile.nativeApp')}</CardTitle>
                    <CardDescription>
                      {t('settings.mobile.nativeDescription')}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{t('settings.mobile.platform')}:</span>
                        <NativeStatusIndicator />
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-medium">{t('settings.mobile.features')}:</p>
                        <ul className="text-xs text-muted-foreground space-y-1 ml-4">
                          <li>• {t('settings.mobile.feature1')}</li>
                          <li>• {t('settings.mobile.feature2')}</li>
                          <li>• {t('settings.mobile.feature3')}</li>
                          <li>• {t('settings.mobile.feature4')}</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              </Tabs>
            </motion.div>
          </AnimatedLayout>
        </div>

      {isMobile && <MobileNav />}
    </div>
  );
}