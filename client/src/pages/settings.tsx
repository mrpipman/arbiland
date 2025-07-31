import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Settings as SettingsIcon,
  User,
  Bell,
  TrendingUp,
  Shield,
  CreditCard,
  Code,
  Smartphone
} from 'lucide-react'

export default function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    opportunities: true,
    reports: true
  })

  const [preferences, setPreferences] = useState({
    currency: 'EUR',
    timezone: 'Europe/London',
    language: 'en',
    theme: 'dark'
  })

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-white flex items-center">
                    <SettingsIcon className="h-8 w-8 text-[#00d4aa] mr-3" />
                    Account Settings
                  </CardTitle>
                  <p className="text-gray-400 mt-2">
                    Customize your ArbiBoard experience and manage your account preferences
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#00d4aa]">Premium</p>
                    <p className="text-sm text-gray-400">Current Plan</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">7</p>
                    <p className="text-sm text-gray-400">Active Settings</p>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          <div className="space-y-8">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-6 bg-gray-900/50 border-gray-700">
                <TabsTrigger value="profile" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Profile</TabsTrigger>
                <TabsTrigger value="notifications" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Notifications</TabsTrigger>
                <TabsTrigger value="trading" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Trading</TabsTrigger>
                <TabsTrigger value="security" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Security</TabsTrigger>
                <TabsTrigger value="billing" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">Billing</TabsTrigger>
                <TabsTrigger value="api" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">API</TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="space-y-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Profile Information
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Update your account profile and preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label className="text-white">Full Name</Label>
                        <Input className="bg-white/10 border-white/20 text-white" defaultValue="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Email</Label>
                        <Input className="bg-white/10 border-white/20 text-white" defaultValue="john@example.com" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Currency</Label>
                        <Select value={preferences.currency} onValueChange={(value) => setPreferences({...preferences, currency: value})}>
                          <SelectTrigger className="bg-white/10 border-white/20 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="EUR">EUR (€)</SelectItem>
                            <SelectItem value="USD">USD ($)</SelectItem>
                            <SelectItem value="GBP">GBP (£)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Timezone</Label>
                        <Select value={preferences.timezone} onValueChange={(value) => setPreferences({...preferences, timezone: value})}>
                          <SelectTrigger className="bg-white/10 border-white/20 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Europe/London">London (GMT)</SelectItem>
                            <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                            <SelectItem value="America/New_York">New York (EST)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Notification Preferences
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Choose how you want to be notified about opportunities and updates
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-white">Email Notifications</Label>
                          <p className="text-sm text-gray-300">Receive updates via email</p>
                        </div>
                        <Switch 
                          checked={notifications.email}
                          onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-white">Push Notifications</Label>
                          <p className="text-sm text-gray-300">Browser push notifications</p>
                        </div>
                        <Switch 
                          checked={notifications.push}
                          onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-white">Opportunity Alerts</Label>
                          <p className="text-sm text-gray-300">Alert when new opportunities found</p>
                        </div>
                        <Switch 
                          checked={notifications.opportunities}
                          onCheckedChange={(checked) => setNotifications({...notifications, opportunities: checked})}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="trading" className="space-y-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Trading Preferences
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Configure your default trading parameters and risk settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label className="text-white">Default Stake</Label>
                        <Input className="bg-white/10 border-white/20 text-white" defaultValue="100" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Min Profit %</Label>
                        <Input className="bg-white/10 border-white/20 text-white" defaultValue="2.0" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white">Max Stake</Label>
                        <Input className="bg-white/10 border-white/20 text-white" defaultValue="5000" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Security Settings
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Manage your account security and authentication
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-white/10 rounded-lg">
                        <div>
                          <Label className="text-white">Two-Factor Authentication</Label>
                          <p className="text-sm text-gray-300">Add extra security to your account</p>
                        </div>
                        <Badge variant="outline" className="border-red-500 text-red-400">
                          Disabled
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="billing" className="space-y-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Billing & Subscription
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Manage your subscription and payment methods
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-4 border border-[#00d4aa]/20 bg-[#00d4aa]/5 rounded-lg">
                      <div>
                        <Label className="text-white">Current Plan</Label>
                        <p className="text-sm text-gray-300">Standard Plan - €299/month</p>
                      </div>
                      <Badge className="bg-[#00d4aa] text-black">
                        Active
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="api" className="space-y-6">
                <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Code className="h-5 w-5" />
                      API Configuration
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Manage API keys and integration settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-white">API Key</Label>
                        <Input className="bg-white/10 border-white/20 text-white font-mono" defaultValue="ak_live_****************************" readOnly />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}