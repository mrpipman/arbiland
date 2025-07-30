import { useState } from 'react'
import { GlobalSidebar } from '@/components/GlobalSidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield,
  CreditCard,
  Smartphone,
  Globe,
  Save,
  Key,
  Mail
} from 'lucide-react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  
  // Profile settings
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Trader',
    email: 'john.trader@email.com',
    phone: '+1 234 567 8900',
    country: 'United States',
    timezone: 'UTC-5 (EST)',
    language: 'English',
    currency: 'USD'
  })

  // Notification settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
    arbitrageAlerts: true,
    priceChanges: true,
    weeklyReports: true,
    systemUpdates: true
  })

  // Trading preferences
  const [tradingPrefs, setTradingPrefs] = useState({
    defaultStake: '100',
    riskLevel: 'medium',
    autoExecute: false,
    maxDailyLoss: '500',
    preferredBookmakers: ['bet365', 'pinnacle', 'betfair'],
    minProfitMargin: '2.0'
  })

  // Security settings
  const [security, setSecurity] = useState({
    twoFactorEnabled: true,
    loginAlerts: true,
    sessionTimeout: '30',
    ipWhitelist: ''
  })

  const handleProfileSave = () => {
    // Save profile data
    console.log('Saving profile:', profileData)
  }

  const handleNotificationSave = () => {
    // Save notification preferences
    console.log('Saving notifications:', notifications)
  }

  const handleTradingSave = () => {
    // Save trading preferences
    console.log('Saving trading prefs:', tradingPrefs)
  }

  const handleSecuritySave = () => {
    // Save security settings
    console.log('Saving security:', security)
  }

  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {/* Header Card */}
          <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white flex items-center">
                <SettingsIcon className="h-8 w-8 text-[#00d4aa] mr-3" />
                Account Settings
              </CardTitle>
              <p className="text-gray-400 mt-2">
                Manage your account preferences, security, and trading settings
              </p>
            </CardHeader>
          </Card>

          {/* Settings Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-gray-900/50 border-gray-700 grid grid-cols-7 w-full">
              <TabsTrigger value="profile" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <User className="h-4 w-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="trading" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <SettingsIcon className="h-4 w-4 mr-2" />
                Trading
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Shield className="h-4 w-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger value="billing" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <CreditCard className="h-4 w-4 mr-2" />
                Billing
              </TabsTrigger>
              <TabsTrigger value="api" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Key className="h-4 w-4 mr-2" />
                API
              </TabsTrigger>
              <TabsTrigger value="mobile" className="data-[state=active]:bg-[#00d4aa] data-[state=active]:text-black">
                <Smartphone className="h-4 w-4 mr-2" />
                Mobile
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Profile Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-white">First Name</Label>
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-white mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-white">Last Name</Label>
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-white mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-white">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-white mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-white">Phone Number</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-white mt-1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="country" className="text-white">Country</Label>
                      <Select value={profileData.country} onValueChange={(value) => setProfileData({...profileData, country: value})}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="United States">United States</SelectItem>
                          <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                          <SelectItem value="Canada">Canada</SelectItem>
                          <SelectItem value="Australia">Australia</SelectItem>
                          <SelectItem value="Germany">Germany</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="timezone" className="text-white">Timezone</Label>
                      <Select value={profileData.timezone} onValueChange={(value) => setProfileData({...profileData, timezone: value})}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UTC-5 (EST)">UTC-5 (EST)</SelectItem>
                          <SelectItem value="UTC-8 (PST)">UTC-8 (PST)</SelectItem>
                          <SelectItem value="UTC+0 (GMT)">UTC+0 (GMT)</SelectItem>
                          <SelectItem value="UTC+1 (CET)">UTC+1 (CET)</SelectItem>
                          <SelectItem value="UTC+10 (AEST)">UTC+10 (AEST)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="language" className="text-white">Language</Label>
                      <Select value={profileData.language} onValueChange={(value) => setProfileData({...profileData, language: value})}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Spanish">Spanish</SelectItem>
                          <SelectItem value="French">French</SelectItem>
                          <SelectItem value="German">German</SelectItem>
                          <SelectItem value="Italian">Italian</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="currency" className="text-white">Default Currency</Label>
                      <Select value={profileData.currency} onValueChange={(value) => setProfileData({...profileData, currency: value})}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="USD">USD ($)</SelectItem>
                          <SelectItem value="EUR">EUR (€)</SelectItem>
                          <SelectItem value="GBP">GBP (£)</SelectItem>
                          <SelectItem value="CAD">CAD ($)</SelectItem>
                          <SelectItem value="AUD">AUD ($)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button onClick={handleProfileSave} className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    <Save className="h-4 w-4 mr-2" />
                    Save Profile
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Notification Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-white font-semibold">Communication Channels</h3>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Email Notifications</Label>
                        <p className="text-sm text-gray-400">Receive notifications via email</p>
                      </div>
                      <Switch
                        checked={notifications.emailNotifications}
                        onCheckedChange={(checked) => setNotifications({...notifications, emailNotifications: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Push Notifications</Label>
                        <p className="text-sm text-gray-400">Browser and mobile push notifications</p>
                      </div>
                      <Switch
                        checked={notifications.pushNotifications}
                        onCheckedChange={(checked) => setNotifications({...notifications, pushNotifications: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">SMS Notifications</Label>
                        <p className="text-sm text-gray-400">Text message alerts for critical events</p>
                      </div>
                      <Switch
                        checked={notifications.smsNotifications}
                        onCheckedChange={(checked) => setNotifications({...notifications, smsNotifications: checked})}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-white font-semibold">Content Preferences</h3>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Arbitrage Alerts</Label>
                        <p className="text-sm text-gray-400">New arbitrage opportunities matching your criteria</p>
                      </div>
                      <Switch
                        checked={notifications.arbitrageAlerts}
                        onCheckedChange={(checked) => setNotifications({...notifications, arbitrageAlerts: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Price Changes</Label>
                        <p className="text-sm text-gray-400">Significant odds movements and line changes</p>
                      </div>
                      <Switch
                        checked={notifications.priceChanges}
                        onCheckedChange={(checked) => setNotifications({...notifications, priceChanges: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Weekly Reports</Label>
                        <p className="text-sm text-gray-400">Performance summaries and market insights</p>
                      </div>
                      <Switch
                        checked={notifications.weeklyReports}
                        onCheckedChange={(checked) => setNotifications({...notifications, weeklyReports: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Marketing Emails</Label>
                        <p className="text-sm text-gray-400">Product updates and promotional content</p>
                      </div>
                      <Switch
                        checked={notifications.marketingEmails}
                        onCheckedChange={(checked) => setNotifications({...notifications, marketingEmails: checked})}
                      />
                    </div>
                  </div>

                  <Button onClick={handleNotificationSave} className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    <Save className="h-4 w-4 mr-2" />
                    Save Preferences
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Trading Tab */}
            <TabsContent value="trading">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Trading Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="defaultStake" className="text-white">Default Stake Amount</Label>
                      <Input
                        id="defaultStake"
                        value={tradingPrefs.defaultStake}
                        onChange={(e) => setTradingPrefs({...tradingPrefs, defaultStake: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-white mt-1"
                        placeholder="100"
                      />
                    </div>
                    <div>
                      <Label htmlFor="maxDailyLoss" className="text-white">Max Daily Loss</Label>
                      <Input
                        id="maxDailyLoss"
                        value={tradingPrefs.maxDailyLoss}
                        onChange={(e) => setTradingPrefs({...tradingPrefs, maxDailyLoss: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-white mt-1"
                        placeholder="500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="riskLevel" className="text-white">Risk Level</Label>
                      <Select value={tradingPrefs.riskLevel} onValueChange={(value) => setTradingPrefs({...tradingPrefs, riskLevel: value})}>
                        <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low Risk</SelectItem>
                          <SelectItem value="medium">Medium Risk</SelectItem>
                          <SelectItem value="high">High Risk</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="minProfitMargin" className="text-white">Min Profit Margin (%)</Label>
                      <Input
                        id="minProfitMargin"
                        value={tradingPrefs.minProfitMargin}
                        onChange={(e) => setTradingPrefs({...tradingPrefs, minProfitMargin: e.target.value})}
                        className="bg-gray-800 border-gray-600 text-white mt-1"
                        placeholder="2.0"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-white">Auto-Execute Trades</Label>
                      <p className="text-sm text-gray-400">Automatically execute arbitrage opportunities</p>
                    </div>
                    <Switch
                      checked={tradingPrefs.autoExecute}
                      onCheckedChange={(checked) => setTradingPrefs({...tradingPrefs, autoExecute: checked})}
                    />
                  </div>

                  <Button onClick={handleTradingSave} className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    <Save className="h-4 w-4 mr-2" />
                    Save Trading Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-white">Security Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-white">Two-Factor Authentication</Label>
                      <p className="text-sm text-gray-400">Add an extra layer of security to your account</p>
                    </div>
                    <Switch
                      checked={security.twoFactorEnabled}
                      onCheckedChange={(checked) => setSecurity({...security, twoFactorEnabled: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-white">Login Alerts</Label>
                      <p className="text-sm text-gray-400">Get notified of new login attempts</p>
                    </div>
                    <Switch
                      checked={security.loginAlerts}
                      onCheckedChange={(checked) => setSecurity({...security, loginAlerts: checked})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="sessionTimeout" className="text-white">Session Timeout (minutes)</Label>
                    <Select value={security.sessionTimeout} onValueChange={(value) => setSecurity({...security, sessionTimeout: value})}>
                      <SelectTrigger className="bg-gray-800 border-gray-600 text-white mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="ipWhitelist" className="text-white">IP Whitelist</Label>
                    <Textarea
                      id="ipWhitelist"
                      value={security.ipWhitelist}
                      onChange={(e) => setSecurity({...security, ipWhitelist: e.target.value})}
                      className="bg-gray-800 border-gray-600 text-white mt-1"
                      placeholder="Enter IP addresses, one per line"
                      rows={3}
                    />
                    <p className="text-sm text-gray-400 mt-1">Leave empty to allow access from any IP</p>
                  </div>

                  <Button onClick={handleSecuritySave} className="bg-[#00d4aa] text-black hover:bg-[#00d4aa]/90">
                    <Save className="h-4 w-4 mr-2" />
                    Save Security Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Additional tabs would go here - billing, api, mobile */}
            <TabsContent value="billing">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardContent className="p-8 text-center">
                  <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg text-white mb-2">Billing Settings</h3>
                  <p className="text-gray-400">Billing settings panel will be implemented here</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="api">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardContent className="p-8 text-center">
                  <Key className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg text-white mb-2">API Settings</h3>
                  <p className="text-gray-400">API key management will be implemented here</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="mobile">
              <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700">
                <CardContent className="p-8 text-center">
                  <Smartphone className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg text-white mb-2">Mobile Settings</h3>
                  <p className="text-gray-400">Mobile app settings will be implemented here</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}