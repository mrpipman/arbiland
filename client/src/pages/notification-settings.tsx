import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Bell, Mail, Smartphone, MessageCircle, Send, Settings, Globe, Clock, TestTube } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

export default function NotificationSettings() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  // Notification preferences state
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [emailAddress, setEmailAddress] = useState('user@example.com');
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [smsPhone, setSmsPhone] = useState('');
  const [pushEnabled, setPushEnabled] = useState(true);
  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [telegramChatId, setTelegramChatId] = useState('');
  const [whatsappEnabled, setWhatsappEnabled] = useState(false);
  const [whatsappPhone, setWhatsappPhone] = useState('');
  
  // Digest and timing preferences
  const [digestOption, setDigestOption] = useState('none');
  const [digestTime, setDigestTime] = useState('9');
  const [quietStart, setQuietStart] = useState('22');
  const [quietEnd, setQuietEnd] = useState('8');
  const [emergencyOverride, setEmergencyOverride] = useState(true);
  const [geoRegion, setGeoRegion] = useState('global');
  const [minProfitThreshold, setMinProfitThreshold] = useState('2.0');

  const testNotification = async (channel: string, address: string) => {
    setLoading(true);
    try {
      let response;
      
      if (channel === 'email') {
        response = await fetch('/api/notifications/email-test', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: address })
        });
      } else if (channel === 'sms') {
        response = await fetch('/api/notifications/sms-test', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phoneNumber: address })
        });
      }
      
      const result = await response?.json();
      
      if (result.success) {
        toast({
          title: "Test Successful",
          description: `${channel.toUpperCase()} test notification sent successfully!`,
        });
      } else {
        toast({
          title: "Test Failed",
          description: result.message || `Failed to send ${channel} test`,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to test ${channel} notification`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-3">
          <Bell className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Notification Settings</h1>
            <p className="text-muted-foreground">Configure your alert preferences across all channels</p>
          </div>
        </div>

        <Tabs defaultValue="channels" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="channels">Channels</TabsTrigger>
            <TabsTrigger value="digest">Digest & Timing</TabsTrigger>
            <TabsTrigger value="geo">Geo-Alerts</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="channels" className="space-y-6">
            {/* Email Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Email Notifications
                  <Badge variant={emailEnabled ? "default" : "secondary"}>
                    {emailEnabled ? "Active" : "Disabled"}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Receive detailed SureBet alerts via email with rich formatting and direct links
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-enabled">Enable Email Notifications</Label>
                  <Switch
                    id="email-enabled"
                    checked={emailEnabled}
                    onCheckedChange={setEmailEnabled}
                  />
                </div>
                {emailEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-3"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="email-address">Email Address</Label>
                      <Input
                        id="email-address"
                        type="email"
                        value={emailAddress}
                        onChange={(e) => setEmailAddress(e.target.value)}
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => testNotification('email', emailAddress)}
                      disabled={loading || !emailAddress}
                      className="flex items-center gap-2"
                    >
                      <TestTube className="h-4 w-4" />
                      Send Test Email
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* Mobile Push Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  Mobile Push Notifications
                  <Badge variant={pushEnabled ? "default" : "secondary"}>
                    {pushEnabled ? "Active" : "Disabled"}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Real-time push notifications via OneSignal with deep links to bet details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="push-enabled">Enable Push Notifications</Label>
                  <Switch
                    id="push-enabled"
                    checked={pushEnabled}
                    onCheckedChange={setPushEnabled}
                  />
                </div>
                {pushEnabled && (
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Push notifications will be enabled automatically when you open the app on a mobile device.
                      You'll be prompted to allow notifications.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* SMS Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  SMS Notifications
                  <Badge variant={smsEnabled ? "default" : "secondary"}>
                    {smsEnabled ? "Active" : "Disabled"}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Instant SMS alerts via Twilio for urgent SureBet opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="sms-enabled">Enable SMS Notifications</Label>
                  <Switch
                    id="sms-enabled"
                    checked={smsEnabled}
                    onCheckedChange={setSmsEnabled}
                  />
                </div>
                {smsEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-3"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="sms-phone">Phone Number</Label>
                      <Input
                        id="sms-phone"
                        type="tel"
                        value={smsPhone}
                        onChange={(e) => setSmsPhone(e.target.value)}
                        placeholder="+1234567890"
                      />
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => testNotification('sms', smsPhone)}
                      disabled={loading || !smsPhone}
                      className="flex items-center gap-2"
                    >
                      <TestTube className="h-4 w-4" />
                      Send Test SMS
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* Telegram Bot */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5" />
                  Telegram Bot
                  <Badge variant={telegramEnabled ? "default" : "secondary"}>
                    {telegramEnabled ? "Active" : "Disabled"}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Get SureBet alerts through our Telegram bot with inline action buttons
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="telegram-enabled">Enable Telegram Notifications</Label>
                  <Switch
                    id="telegram-enabled"
                    checked={telegramEnabled}
                    onCheckedChange={setTelegramEnabled}
                  />
                </div>
                {telegramEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-3"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="telegram-chat-id">Telegram Chat ID</Label>
                      <Input
                        id="telegram-chat-id"
                        value={telegramChatId}
                        onChange={(e) => setTelegramChatId(e.target.value)}
                        placeholder="123456789"
                      />
                      <p className="text-xs text-muted-foreground">
                        Message our bot @BetFlowBot with /start to get your Chat ID
                      </p>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* WhatsApp */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Notifications
                  <Badge variant={whatsappEnabled ? "default" : "secondary"}>
                    {whatsappEnabled ? "Active" : "Disabled"}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Receive alerts via WhatsApp Business API with rich message formatting
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="whatsapp-enabled">Enable WhatsApp Notifications</Label>
                  <Switch
                    id="whatsapp-enabled"
                    checked={whatsappEnabled}
                    onCheckedChange={setWhatsappEnabled}
                  />
                </div>
                {whatsappEnabled && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-3"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="whatsapp-phone">WhatsApp Number</Label>
                      <Input
                        id="whatsapp-phone"
                        type="tel"
                        value={whatsappPhone}
                        onChange={(e) => setWhatsappPhone(e.target.value)}
                        placeholder="+1234567890"
                      />
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="digest" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Digest & Timing Preferences
                </CardTitle>
                <CardDescription>
                  Configure digest schedules and quiet hours for optimal notification timing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="digest-option">Digest Option</Label>
                  <Select value={digestOption} onValueChange={setDigestOption}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select digest frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Digest</SelectItem>
                      <SelectItem value="hourly">Hourly Digest</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Digests consolidate multiple alerts into summary notifications
                  </p>
                </div>

                {digestOption === 'daily' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-3"
                  >
                    <Label htmlFor="digest-time">Daily Digest Time</Label>
                    <Select value={digestTime} onValueChange={setDigestTime}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => (
                          <SelectItem key={i} value={i.toString()}>
                            {i.toString().padStart(2, '0')}:00
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </motion.div>
                )}

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <Label htmlFor="quiet-start">Quiet Hours Start</Label>
                    <Select value={quietStart} onValueChange={setQuietStart}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => (
                          <SelectItem key={i} value={i.toString()}>
                            {i.toString().padStart(2, '0')}:00
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="quiet-end">Quiet Hours End</Label>
                    <Select value={quietEnd} onValueChange={setQuietEnd}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => (
                          <SelectItem key={i} value={i.toString()}>
                            {i.toString().padStart(2, '0')}:00
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="emergency-override">Emergency Override</Label>
                    <p className="text-xs text-muted-foreground">
                      Allow urgent notifications during quiet hours
                    </p>
                  </div>
                  <Switch
                    id="emergency-override"
                    checked={emergencyOverride}
                    onCheckedChange={setEmergencyOverride}
                  />
                </div>

                <Separator />

                <div className="space-y-3">
                  <Label htmlFor="profit-threshold">Minimum Profit Threshold (%)</Label>
                  <Input
                    id="profit-threshold"
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={minProfitThreshold}
                    onChange={(e) => setMinProfitThreshold(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Only receive notifications for SureBets above this profit percentage
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="geo" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Geographic Filtering
                </CardTitle>
                <CardDescription>
                  Filter notifications based on sports leagues and regional preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Label htmlFor="geo-region">Preferred Region</Label>
                  <Select value={geoRegion} onValueChange={setGeoRegion}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="global">Global (All Regions)</SelectItem>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="eu">Europe</SelectItem>
                      <SelectItem value="asia">Asia</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Filter notifications to sports and leagues popular in your region
                  </p>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
                  <h4 className="font-medium mb-2">Region Mappings</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>🇺🇸 US:</span>
                      <span>NFL, NBA, MLB, NHL</span>
                    </div>
                    <div className="flex justify-between">
                      <span>🇪🇺 Europe:</span>
                      <span>Premier League, Champions League, Bundesliga</span>
                    </div>
                    <div className="flex justify-between">
                      <span>🌏 Asia:</span>
                      <span>J-League, NPB, K-League</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Analytics</CardTitle>
                <CardDescription>
                  Track your notification engagement and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">1,247</div>
                    <div className="text-sm text-muted-foreground">Total Sent</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">95.3%</div>
                    <div className="text-sm text-muted-foreground">Delivery Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">63.5%</div>
                    <div className="text-sm text-muted-foreground">Open Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">28.8%</div>
                    <div className="text-sm text-muted-foreground">Click Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Save Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Your notification preferences will be applied immediately
                </p>
              </div>
              <Button size="lg" className="px-8">
                <Settings className="h-4 w-4 mr-2" />
                Save All Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}