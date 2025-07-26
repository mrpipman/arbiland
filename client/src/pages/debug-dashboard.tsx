import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";
import { AlertTriangle, CheckCircle, XCircle, Clock } from "lucide-react";

// Test component with fixed Select items
function FixedSelectTest() {
  const [sport, setSport] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fixed Select Components Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Sport (Fixed)</label>
          <Select value={sport} onValueChange={setSport}>
            <SelectTrigger>
              <SelectValue placeholder="Select sport" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sports</SelectItem>
              <SelectItem value="football">Football</SelectItem>  
              <SelectItem value="basketball">Basketball</SelectItem>
              <SelectItem value="tennis">Tennis</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <label className="text-sm font-medium mb-2 block">Category (Fixed)</label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="bookmaker">Bookmakers</SelectItem>
              <SelectItem value="payment">Payment</SelectItem>
              <SelectItem value="tool">Tools</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="pt-4">
          <Badge variant="outline">
            Sport: {sport} | Category: {category}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

// Component status checker
function ComponentStatusChecker() {
  const [testResults, setTestResults] = useState<{[key: string]: 'pending' | 'success' | 'error'}>({});
  
  const componentTests = [
    { name: 'SureBetsFilter', route: '/dashboard', issue: 'SelectItem value=""' },
    { name: 'ValueBetsPanel', route: '/dashboard', issue: 'SelectItem value=""' },
    { name: 'ExclusiveDealsSection', route: '/dashboard', issue: 'SelectItem value=""' },
    { name: 'GeographicFilters', route: '/admin', issue: 'SelectItem value=""' },
    { name: 'SportFilters', route: '/admin', issue: 'SelectItem value=""' },
    { name: 'SmartFilterSettings', route: '/settings', issue: 'Select components' },
    { name: 'DeliveryOptimization', route: '/delivery-optimization', issue: 'API calls, Select components' },
  ];
  
  const testComponent = async (componentName: string) => {
    setTestResults(prev => ({ ...prev, [componentName]: 'pending' }));
    
    // Simulate test
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock result
    const shouldPass = Math.random() > 0.3;
    setTestResults(prev => ({ 
      ...prev, 
      [componentName]: shouldPass ? 'success' : 'error' 
    }));
  };
  
  const getStatusIcon = (status: 'pending' | 'success' | 'error' | undefined) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'success': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error': return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <AlertTriangle className="w-4 h-4 text-gray-500" />;
    }
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Component Status Test</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {componentTests.map((test) => (
            <div key={test.name} className="flex justify-between items-center p-3 border rounded">
              <div>
                <div className="font-medium">{test.name}</div>
                <div className="text-sm text-gray-600">{test.issue}</div>
              </div>
              <div className="flex items-center gap-2">
                {getStatusIcon(testResults[test.name])}
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => testComponent(test.name)}
                  disabled={testResults[test.name] === 'pending'}
                >
                  {testResults[test.name] === 'pending' ? 'Testing...' : 'Test'}
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4">
          <Button 
            onClick={() => {
              componentTests.forEach(test => testComponent(test.name));
            }}
            className="w-full"
          >
            Test All Components
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DebugDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <AppHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-6 max-w-7xl mx-auto">
            
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-gray-100 mb-2">
                Debug Dashboard
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Component testing and fix validation
              </p>
            </div>

            {/* Issue Summary */}
            <Alert className="mb-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Primary Issue:</strong> SelectItem components with value="" causing React rendering errors and blank pages.
                <br />
                <strong>Solution:</strong> Replace empty string values with meaningful default values like "all".
              </AlertDescription>
            </Alert>

            {/* Test Components */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FixedSelectTest />
              <ComponentStatusChecker />
            </div>
            
            {/* Fix Summary */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Systematic Fix Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">1</Badge>
                    <span>Replace all SelectItem value="" with value="all"</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">2</Badge>
                    <span>Update state initialization to use "all" instead of ""</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">3</Badge>
                    <span>Fix filter logic to handle "all" value correctly</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">4</Badge>
                    <span>Test each section for blank page issues</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">5</Badge>
                    <span>Verify all routes render correctly</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}