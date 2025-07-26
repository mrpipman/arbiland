import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Globe, Shield, AlertTriangle, Plus, Edit, Trash2, Map, Users, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface GeoRestriction {
  id: string;
  countryCode: string;
  countryName: string;
  isBlocked: boolean;
  restrictionLevel: 'none' | 'partial' | 'full';
  allowedFeatures: string[];
  blockedFeatures: string[];
  complianceNotes: string;
  createdAt: string;
  updatedAt: string;
}

interface AccessLog {
  id: string;
  countryCode: string;
  countryName: string;
  ipAddress: string;
  userId?: string;
  action: 'allowed' | 'blocked' | 'bypassed';
  reason: string;
  timestamp: string;
  userAgent: string;
}

export default function GeoCompliancePage() {
  const { toast } = useToast();
  const [selectedCountry, setSelectedCountry] = useState("");
  const [newRestrictionForm, setNewRestrictionForm] = useState({
    countryCode: "",
    isBlocked: false,
    restrictionLevel: "none",
    allowedFeatures: [] as string[],
    blockedFeatures: [] as string[],
    complianceNotes: ""
  });

  const { data: restrictions, isLoading } = useQuery({
    queryKey: ['/api/admin/geo-restrictions'],
    queryFn: () => ([
      {
        id: '1',
        countryCode: 'US',
        countryName: 'United States',
        isBlocked: true,
        restrictionLevel: 'full',
        allowedFeatures: [],
        blockedFeatures: ['betting', 'payments', 'analytics'],
        complianceNotes: 'PASPA restrictions - full compliance required',
        createdAt: '2025-01-15T10:00:00Z',
        updatedAt: '2025-01-26T08:30:00Z'
      },
      {
        id: '2',
        countryCode: 'FR',
        countryName: 'France',
        isBlocked: false,
        restrictionLevel: 'partial',
        allowedFeatures: ['analytics', 'education'],
        blockedFeatures: ['live-betting', 'crypto-payments'],
        complianceNotes: 'ARJEL compliance - restricted betting types',
        createdAt: '2025-01-18T14:20:00Z',
        updatedAt: '2025-01-25T16:45:00Z'
      },
      {
        id: '3',
        countryCode: 'BE',
        countryName: 'Belgium',
        isBlocked: true,
        restrictionLevel: 'full',
        allowedFeatures: [],
        blockedFeatures: ['all'],
        complianceNotes: 'Belgian Gaming Act - no gambling services',
        createdAt: '2025-01-20T09:15:00Z',
        updatedAt: '2025-01-24T11:30:00Z'
      }
    ] as GeoRestriction[])
  });

  const { data: accessLogs } = useQuery({
    queryKey: ['/api/admin/geo-access-logs'],
    queryFn: () => ([
      {
        id: '1',
        countryCode: 'US',
        countryName: 'United States',
        ipAddress: '203.45.67.89',
        userId: 'user_123',
        action: 'blocked',
        reason: 'Country blocked - PASPA compliance',
        timestamp: '2025-01-26T07:30:15Z',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      {
        id: '2',
        countryCode: 'FR',
        countryName: 'France',
        ipAddress: '192.168.1.100',
        userId: 'user_456',
        action: 'allowed',
        reason: 'Partial access granted - analytics only',
        timestamp: '2025-01-26T07:25:30Z',
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      },
      {
        id: '3',
        countryCode: 'GB',
        countryName: 'United Kingdom',
        ipAddress: '81.45.123.67',
        userId: 'user_789',
        action: 'allowed',
        reason: 'Full access - compliant jurisdiction',
        timestamp: '2025-01-26T07:20:45Z',
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15'
      }
    ] as AccessLog[])
  });

  const { data: geoStats } = useQuery({
    queryKey: ['/api/admin/geo-stats'],
    queryFn: () => ({
      totalCountries: 195,
      blockedCountries: 23,
      partiallyRestricted: 8,
      todayBlocked: 147,
      todayAllowed: 2341,
      complianceScore: 94.2
    })
  });

  const createRestrictionMutation = useMutation({
    mutationFn: (data: any) => apiRequest('/api/admin/geo-restrictions', { method: 'POST', body: data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/geo-restrictions'] });
      toast({ title: 'Restriction created successfully' });
      setNewRestrictionForm({
        countryCode: "",
        isBlocked: false,
        restrictionLevel: "none",
        allowedFeatures: [],
        blockedFeatures: [],
        complianceNotes: ""
      });
    }
  });

  const availableFeatures = [
    'betting', 'live-betting', 'analytics', 'payments', 'crypto-payments', 
    'education', 'affiliate', 'api-access', 'mobile-app'
  ];

  const countries = [
    { code: 'US', name: 'United States' },
    { code: 'GB', name: 'United Kingdom' },
    { code: 'DE', name: 'Germany' },
    { code: 'FR', name: 'France' },
    { code: 'ES', name: 'Spain' },
    { code: 'IT', name: 'Italy' },
    { code: 'BE', name: 'Belgium' },
    { code: 'NL', name: 'Netherlands' },
    { code: 'SE', name: 'Sweden' },
    { code: 'AU', name: 'Australia' }
  ];

  const getRestrictionColor = (level: string) => {
    switch (level) {
      case 'none': return 'bg-green-100 text-green-800';
      case 'partial': return 'bg-yellow-100 text-yellow-800';
      case 'full': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'allowed': return 'bg-green-100 text-green-800';
      case 'blocked': return 'bg-red-100 text-red-800';
      case 'bypassed': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <Globe className="w-12 h-12 text-[#00d4aa] mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Geo-Compliance Management</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Manage geographical restrictions and ensure regulatory compliance across all markets.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">

      {/* Statistics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Compliance Score</p>
                  <p className="text-2xl font-bold text-[#00d4aa]">
                    {geoStats?.complianceScore}%
                  </p>
                </div>
                <Shield className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Blocked Countries</p>
                <p className="text-2xl font-bold text-red-600">
                  {geoStats?.blockedCountries}
                </p>
              </div>
              <Globe className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today Blocked</p>
                <p className="text-2xl font-bold text-orange-600">
                  {geoStats?.todayBlocked}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today Allowed</p>
                <p className="text-2xl font-bold text-blue-600">
                  {geoStats?.todayAllowed}
                </p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="restrictions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="restrictions">Country Restrictions</TabsTrigger>
          <TabsTrigger value="access-logs">Access Logs</TabsTrigger>
          <TabsTrigger value="create">Add Restriction</TabsTrigger>
        </TabsList>

        <TabsContent value="restrictions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Geo-Restrictions</CardTitle>
              <CardDescription>
                Current geographical restrictions and compliance rules
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Country</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Restriction Level</TableHead>
                    <TableHead>Blocked Features</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {restrictions?.map((restriction) => (
                    <TableRow key={restriction.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{restriction.countryCode === 'US' ? '🇺🇸' : restriction.countryCode === 'FR' ? '🇫🇷' : '🇧🇪'}</span>
                          {restriction.countryName}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={restriction.isBlocked ? "destructive" : "secondary"}>
                          {restriction.isBlocked ? "Blocked" : "Allowed"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getRestrictionColor(restriction.restrictionLevel)}>
                          {restriction.restrictionLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {restriction.blockedFeatures.slice(0, 2).map((feature) => (
                            <Badge key={feature} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                          {restriction.blockedFeatures.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{restriction.blockedFeatures.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {restriction.complianceNotes}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="access-logs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Real-time Access Logs</CardTitle>
              <CardDescription>
                Monitor access attempts and geo-blocking actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {accessLogs?.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-sm">
                        {new Date(log.timestamp).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{log.countryCode === 'US' ? '🇺🇸' : log.countryCode === 'FR' ? '🇫🇷' : '🇬🇧'}</span>
                          {log.countryName}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono">
                        {log.ipAddress}
                      </TableCell>
                      <TableCell>
                        {log.userId ? (
                          <Badge variant="outline">{log.userId}</Badge>
                        ) : (
                          <span className="text-gray-400">Anonymous</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge className={getActionColor(log.action)}>
                          {log.action}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {log.reason}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="create" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add New Geo-Restriction</CardTitle>
              <CardDescription>
                Create geographical restrictions for compliance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Select
                    value={newRestrictionForm.countryCode}
                    onValueChange={(value) => setNewRestrictionForm(prev => ({ ...prev, countryCode: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.name} ({country.code})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="restrictionLevel">Restriction Level</Label>
                  <Select
                    value={newRestrictionForm.restrictionLevel}
                    onValueChange={(value) => setNewRestrictionForm(prev => ({ ...prev, restrictionLevel: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None - Full Access</SelectItem>
                      <SelectItem value="partial">Partial - Limited Features</SelectItem>
                      <SelectItem value="full">Full - Complete Block</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="isBlocked"
                  checked={newRestrictionForm.isBlocked}
                  onCheckedChange={(checked) => setNewRestrictionForm(prev => ({ ...prev, isBlocked: checked }))}
                />
                <Label htmlFor="isBlocked">Block this country completely</Label>
              </div>

              <div className="space-y-2">
                <Label>Blocked Features</Label>
                <div className="grid grid-cols-3 gap-2">
                  {availableFeatures.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={feature}
                        checked={newRestrictionForm.blockedFeatures.includes(feature)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewRestrictionForm(prev => ({
                              ...prev,
                              blockedFeatures: [...prev.blockedFeatures, feature]
                            }));
                          } else {
                            setNewRestrictionForm(prev => ({
                              ...prev,
                              blockedFeatures: prev.blockedFeatures.filter(f => f !== feature)
                            }));
                          }
                        }}
                      />
                      <Label htmlFor={feature} className="text-sm">
                        {feature.replace('-', ' ')}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="complianceNotes">Compliance Notes</Label>
                <Textarea
                  id="complianceNotes"
                  placeholder="Legal requirements, regulatory notes..."
                  value={newRestrictionForm.complianceNotes}
                  onChange={(e) => setNewRestrictionForm(prev => ({ ...prev, complianceNotes: e.target.value }))}
                />
              </div>

              <Button 
                onClick={() => createRestrictionMutation.mutate(newRestrictionForm)}
                disabled={createRestrictionMutation.isPending}
                className="w-full"
              >
                Create Geo-Restriction
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}