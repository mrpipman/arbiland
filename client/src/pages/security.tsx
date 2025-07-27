import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Shield, Lock, Clock, Key, AlertTriangle, CheckCircle, Eye, Settings } from 'lucide-react';
import TwoFactorSettings from '@/components/auth/TwoFactorSettings';

export default function Security() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('2fa');

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header Card */}
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Security Settings</h1>
                <p className="text-gray-300 text-sm mt-1">Manage your account security and authentication preferences</p>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-8 h-8 text-[#00d4aa]" />
                <Badge className="bg-[#00d4aa] text-white">
                  Secure Account
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Account Status</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-white font-medium">Protected</span>
                  </div>
                </div>
                <Shield className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Last Login</p>
                  <p className="text-white font-medium mt-2">
                    {new Date().toLocaleDateString()}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">From trusted device</p>
                </div>
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Security Score</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-2xl font-bold text-[#00d4aa]">85%</span>
                    <Badge variant="secondary" className="bg-[#00d4aa]/20 text-[#00d4aa]">
                      Strong
                    </Badge>
                  </div>
                </div>
                <Settings className="w-8 h-8 text-[#00d4aa]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security Settings Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white/5 border-white/10 w-full justify-start grid grid-cols-4">
            <TabsTrigger value="2fa" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              <Shield className="w-4 h-4 mr-2" />
              Two-Factor Auth
            </TabsTrigger>
            <TabsTrigger value="sessions" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              <Eye className="w-4 h-4 mr-2" />
              Active Sessions
            </TabsTrigger>
            <TabsTrigger value="devices" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              <Lock className="w-4 h-4 mr-2" />
              Trusted Devices
            </TabsTrigger>
            <TabsTrigger value="recovery" className="text-white data-[state=active]:bg-[#00d4aa] data-[state=active]:text-white">
              <Key className="w-4 h-4 mr-2" />
              Account Recovery
            </TabsTrigger>
          </TabsList>

          <TabsContent value="2fa" className="space-y-6">
            <TwoFactorSettings />
          </TabsContent>

          <TabsContent value="sessions" className="space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  Active Sessions
                </CardTitle>
                <p className="text-gray-400 text-sm">Monitor and manage your active login sessions</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <div>
                        <p className="text-white font-medium">Current Session</p>
                        <p className="text-gray-400 text-sm">Chrome on Windows • {new Date().toLocaleString()}</p>
                      </div>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400">
                      Active
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                      <div>
                        <p className="text-white font-medium">Mobile Session</p>
                        <p className="text-gray-400 text-sm">Safari on iPhone • 2 hours ago</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/10">
                      Revoke
                    </Button>
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                  End All Other Sessions
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="devices" className="space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Lock className="w-5 h-5 mr-2" />
                  Trusted Devices
                </CardTitle>
                <p className="text-gray-400 text-sm">Manage devices that can access your account without 2FA</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert className="bg-blue-500/10 border-blue-500/20">
                  <AlertTriangle className="h-4 w-4 text-blue-400" />
                  <AlertDescription className="text-blue-100">
                    Trusted devices can access your account without requiring 2FA codes. Only add devices you own and trust.
                  </AlertDescription>
                </Alert>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <div>
                        <p className="text-white font-medium">This Device</p>
                        <p className="text-gray-400 text-sm">Chrome on Windows • Added {new Date().toLocaleDateString()}</p>
                      </div>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400">
                      Current
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-blue-400" />
                      <div>
                        <p className="text-white font-medium">iPhone 14 Pro</p>
                        <p className="text-gray-400 text-sm">Safari on iOS • Added 3 days ago</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/10">
                      Remove
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recovery" className="space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Key className="w-5 h-5 mr-2" />
                  Account Recovery
                </CardTitle>
                <p className="text-gray-400 text-sm">Set up recovery methods in case you lose access to your account</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert className="bg-amber-500/10 border-amber-500/20">
                  <AlertTriangle className="h-4 w-4 text-amber-400" />
                  <AlertDescription className="text-amber-100">
                    Set up multiple recovery methods to ensure you can always regain access to your account.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <div>
                        <p className="text-white font-medium">Email Recovery</p>
                        <p className="text-gray-400 text-sm">u***@replit.com</p>
                      </div>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400">
                      Verified
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                      <div>
                        <p className="text-white font-medium">Phone Number</p>
                        <p className="text-gray-400 text-sm">Not configured</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-[#00d4aa] hover:bg-[#00d4aa]/80 text-white">
                      Add Phone
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-blue-400" />
                      <div>
                        <p className="text-white font-medium">Recovery Codes</p>
                        <p className="text-gray-400 text-sm">Generated with 2FA setup</p>
                      </div>
                    </div>
                    <Badge className="bg-blue-500/20 text-blue-400">
                      Available
                    </Badge>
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