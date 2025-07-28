import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Bell, User, Shield, Zap, Smartphone, Brain } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/hooks/useAuth";
import LanguageSelector from "@/components/LanguageSelector";

export default function SettingsPage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <Settings className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">{t('settings.title')}</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t('settings.subtitle')}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/10 border-white/20">
            <TabsTrigger value="profile" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              <User className="w-4 h-4" />
              {t('settings.profile')}
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              <Bell className="w-4 h-4" />
              {t('settings.notifications')}
            </TabsTrigger>
            <TabsTrigger value="language" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              <Brain className="w-4 h-4" />
              Language
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              <Shield className="w-4 h-4" />
              {t('settings.security')}
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2 text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
              <Settings className="w-4 h-4" />
              {t('settings.preferences')}
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <User className="w-5 h-5" />
                  Profile Information
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Your account information and current plan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm text-white">
                    <div>
                      <span className="font-medium text-gray-300">User ID:</span>
                      <span className="ml-2">{(user as any)?.id || 'Loading...'}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-300">Email:</span>
                      <span className="ml-2">{(user as any)?.email || 'Loading...'}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-300">Plan:</span>
                      <span className="ml-2 text-[#00d4aa]">
                        {(user as any)?.plan === 'basics' ? 'Basics Plan' :
                         (user as any)?.plan === 'standard' ? 'Standard Plan' :
                         (user as any)?.plan === 'premium' ? 'Premium Plan' :
                         (user as any)?.role === 'admin' ? 'Admin Access' :
                         'Free Trial'}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-300">Status:</span>
                      <span className="ml-2 text-[#00d4aa]">Active</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Bell className="w-5 h-5" />
                  Notification Settings
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Configure how you receive alerts and updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h3 className="text-white font-medium mb-2">Live Opportunities</h3>
                    <p className="text-gray-300 text-sm">Get notified when new arbitrage opportunities are found</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h3 className="text-white font-medium mb-2">ML Predictions</h3>
                    <p className="text-gray-300 text-sm">Receive alerts for high-confidence AI predictions</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h3 className="text-white font-medium mb-2">Account Updates</h3>
                    <p className="text-gray-300 text-sm">Important account and billing notifications</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Language Tab */}
          <TabsContent value="language" className="space-y-6">
            <LanguageSelector variant="card" showTitle={false} />
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Shield className="w-5 h-5" />
                  Security Settings
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Manage your account security and authentication
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <h4 className="font-medium text-green-400 mb-2">
                      Account Security
                    </h4>
                    <p className="text-gray-300 text-sm">
                      Your account is secured with Replit Auth. Two-factor authentication is managed through your Replit account settings.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences" className="space-y-6">
            <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Settings className="w-5 h-5" />
                  Platform Preferences
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Customize your ArbiBoard experience
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h3 className="text-white font-medium mb-2">Language</h3>
                    <p className="text-gray-300 text-sm">Platform language: English (US)</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h3 className="text-white font-medium mb-2">Timezone</h3>
                    <p className="text-gray-300 text-sm">Display times in your local timezone</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h3 className="text-white font-medium mb-2">Theme</h3>
                    <p className="text-gray-300 text-sm">Dark theme (OddsJam Professional)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}