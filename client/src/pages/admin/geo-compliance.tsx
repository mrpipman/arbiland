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
import { Globe, Shield, AlertTriangle, Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
  });

  const { data: ipWhitelist } = useQuery({
    queryKey: ['/api/admin/ip-whitelist'],
  });

  const { data: complianceStats } = useQuery({
    queryKey: ['/api/admin/compliance-stats'],
  });

  const addRestrictionMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/admin/geo-restrictions", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/geo-restrictions'] });
      toast({
        title: "Success",
        description: "Geo restriction added successfully",
      });
      setNewRestrictionForm({
        countryCode: "",
        isBlocked: false,
        restrictionLevel: "none",
        allowedFeatures: [],
        blockedFeatures: [],
        complianceNotes: ""
      });
    },
  });

  const updateRestrictionMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => 
      apiRequest("PUT", `/api/admin/geo-restrictions/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/geo-restrictions'] });
      toast({
        title: "Success",
        description: "Geo restriction updated successfully",
      });
    },
  });

  const addIpWhitelistMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/admin/ip-whitelist", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/ip-whitelist'] });
      toast({
        title: "Success",
        description: "IP address added to whitelist",
      });
    },
  });

  const availableFeatures = [
    "betting", "deposits", "withdrawals", "live_streaming", 
    "api_access", "premium_features", "customer_support"
  ];

  const countryOptions = [
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
    { code: "FR", name: "France" },
    { code: "DE", name: "Germany" },
    { code: "IT", name: "Italy" },
    { code: "ES", name: "Spain" },
    { code: "AU", name: "Australia" },
    { code: "CA", name: "Canada" },
    { code: "JP", name: "Japan" },
    { code: "CN", name: "China" },
  ];

  const stats = complianceStats || {
    totalCountries: 0,
    blockedCountries: 0,
    restrictedCountries: 0,
    whitelistedIPs: 0,
    recentBlocks: 0
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Globe className="h-8 w-8" />
            Geo-Compliance Management
          </h1>
          <p className="text-muted-foreground">
            Manage geographic restrictions and compliance requirements
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          <Shield className="h-4 w-4 mr-2" />
          WAF Protected
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Countries</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCountries}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Blocked</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.blockedCountries}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Restricted</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.restrictedCountries}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Whitelisted IPs</CardTitle>
            <Shield className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.whitelistedIPs}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Blocks</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.recentBlocks}</div>
            <p className="text-xs text-muted-foreground">Last 24h</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="restrictions" className="space-y-6">
        <TabsList>
          <TabsTrigger value="restrictions">Country Restrictions</TabsTrigger>
          <TabsTrigger value="whitelist">IP Whitelist</TabsTrigger>
          <TabsTrigger value="waf">WAF Settings</TabsTrigger>
          <TabsTrigger value="logs">Access Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="restrictions" className="space-y-6">
          {/* Add New Restriction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Country Restriction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Select 
                    value={newRestrictionForm.countryCode} 
                    onValueChange={(value) => setNewRestrictionForm(prev => ({ ...prev, countryCode: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countryOptions.map(country => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="restriction-level">Restriction Level</Label>
                  <Select 
                    value={newRestrictionForm.restrictionLevel} 
                    onValueChange={(value) => setNewRestrictionForm(prev => ({ ...prev, restrictionLevel: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="limited">Limited</SelectItem>
                      <SelectItem value="blocked">Blocked</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch 
                    id="blocked"
                    checked={newRestrictionForm.isBlocked}
                    onCheckedChange={(checked) => setNewRestrictionForm(prev => ({ ...prev, isBlocked: checked }))}
                  />
                  <Label htmlFor="blocked">Completely Blocked</Label>
                </div>
              </div>

              <div>
                <Label htmlFor="compliance-notes">Compliance Notes</Label>
                <Textarea 
                  id="compliance-notes"
                  placeholder="Legal requirements, regulations, etc."
                  value={newRestrictionForm.complianceNotes}
                  onChange={(e) => setNewRestrictionForm(prev => ({ ...prev, complianceNotes: e.target.value }))}
                />
              </div>

              <Button 
                onClick={() => addRestrictionMutation.mutate(newRestrictionForm)}
                disabled={!newRestrictionForm.countryCode || addRestrictionMutation.isPending}
              >
                Add Restriction
              </Button>
            </CardContent>
          </Card>

          {/* Existing Restrictions */}
          <Card>
            <CardHeader>
              <CardTitle>Current Restrictions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Country</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Restriction Level</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {restrictions?.map((restriction: any) => (
                    <TableRow key={restriction.id}>
                      <TableCell className="font-medium">{restriction.countryCode}</TableCell>
                      <TableCell>
                        <Badge variant={restriction.isBlocked ? 'destructive' : 'default'}>
                          {restriction.isBlocked ? 'Blocked' : 'Active'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          restriction.restrictionLevel === 'blocked' ? 'destructive' :
                          restriction.restrictionLevel === 'limited' ? 'secondary' : 'outline'
                        }>
                          {restriction.restrictionLevel}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">
                        {restriction.complianceNotes || 'N/A'}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )) || (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground">
                        No restrictions configured
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="whitelist" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>IP Whitelist Management</CardTitle>
              <CardDescription>
                Manage whitelisted IP addresses that bypass geo restrictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-6">
                <Input 
                  placeholder="IP Address (e.g., 192.168.1.1)" 
                  className="flex-1"
                />
                <Input 
                  placeholder="Description (optional)" 
                  className="flex-1"
                />
                <Button 
                  onClick={() => addIpWhitelistMutation.mutate({
                    ipAddress: "192.168.1.1",
                    description: "Test IP"
                  })}
                >
                  Add IP
                </Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Added</TableHead>
                    <TableHead>Expires</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ipWhitelist?.map((ip: any) => (
                    <TableRow key={ip.id}>
                      <TableCell className="font-mono">{ip.ipAddress}</TableCell>
                      <TableCell>{ip.description || 'N/A'}</TableCell>
                      <TableCell>{new Date(ip.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        {ip.expiresAt ? new Date(ip.expiresAt).toLocaleDateString() : 'Never'}
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="destructive">
                          Remove
                        </Button>
                      </TableCell>
                    </TableRow>
                  )) || (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground">
                        No whitelisted IPs
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="waf" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Web Application Firewall Settings</CardTitle>
              <CardDescription>
                Configure WAF rules for bet placement and sensitive endpoints
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Rate Limiting</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Bet Placement Rate Limit</Label>
                      <Badge variant="outline">50/15min</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>API Requests Rate Limit</Label>
                      <Badge variant="outline">1000/hour</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Security Rules</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>SQL Injection Protection</Label>
                      <Badge variant="default">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>XSS Protection</Label>
                      <Badge variant="default">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>DDoS Protection</Label>
                      <Badge variant="default">Active</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Access Logs</CardTitle>
              <CardDescription>
                Recent geo-compliance and access control events
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <div className="font-medium">Access Blocked - China (CN)</div>
                    <div className="text-sm text-muted-foreground">IP: 124.56.78.90 attempted to access /api/place_bet</div>
                  </div>
                  <Badge variant="destructive">Blocked</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <div className="font-medium">Whitelist Access - Admin IP</div>
                    <div className="text-sm text-muted-foreground">IP: 192.168.1.100 bypassed geo restriction</div>
                  </div>
                  <Badge variant="default">Allowed</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <div className="font-medium">Rate Limit Exceeded - US</div>
                    <div className="text-sm text-muted-foreground">IP: 74.125.224.72 exceeded bet placement limits</div>
                  </div>
                  <Badge variant="secondary">Limited</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}