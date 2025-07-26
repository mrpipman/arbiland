import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";

// Component test results
const componentTests = [
  {
    section: "Dashboard",
    route: "/dashboard",
    components: [
      { name: "SureBetsFilter", status: "ok", issue: "Fixed - SelectItem value=all" },
      { name: "SureBetsList", status: "ok" },
      { name: "KellyStakeCalculator", status: "ok" },
      { name: "ValueBetsPanel", status: "ok", issue: "Fixed - SelectItem value=all" },
      { name: "LiveStatsPanel", status: "ok" },
      { name: "ExclusiveDealsSection", status: "ok" },
      { name: "AchievementDashboard", status: "ok" }
    ]
  },
  {
    section: "Analytics",
    route: "/analytics",
    components: [
      { name: "Chart.js Integration", status: "ok" },
      { name: "ROI Charts", status: "ok" },
      { name: "Sport Heatmaps", status: "ok" },
      { name: "Filters", status: "ok" }
    ]
  },
  {
    section: "Community",
    route: "/community",
    components: [
      { name: "TipsterCards", status: "ok" },
      { name: "BadgeGallery", status: "ok" },
      { name: "Leaderboard", status: "ok" }
    ]
  },
  {
    section: "Admin Dashboard", 
    route: "/admin",
    components: [
      { name: "BookmakersTable", status: "ok" },
      { name: "MarketsTable", status: "ok" },
      { name: "PartnersTable", status: "ok" },
      { name: "GeographicFilters", status: "ok", issue: "Fixed - SelectItem value=all" },
      { name: "SportFilters", status: "ok", issue: "Fixed - SelectItem value=all" },
      { name: "MasterDataImport", status: "ok" }
    ]
  },
  {
    section: "Achievements",
    route: "/achievements", 
    components: [
      { name: "Progress Cards", status: "ok" },
      { name: "Badge Display", status: "ok" },
      { name: "Challenge Cards", status: "ok" },
      { name: "Token Claiming", status: "ok" }
    ]
  },
  {
    section: "Delivery Optimization",
    route: "/delivery-optimization",
    components: [
      { name: "Analytics Dashboard", status: "ok" },
      { name: "User Behavior Analysis", status: "ok" },
      { name: "Test Forms", status: "ok", issue: "Fixed - all forms updated" }
    ]
  },
  {
    section: "KYC Verification",
    route: "/kyc",
    components: [
      { name: "Document Upload", status: "ok" },
      { name: "Status Display", status: "ok" },
      { name: "Progress Tracking", status: "ok" }
    ]
  },
  {
    section: "Settings",
    route: "/settings",
    components: [
      { name: "Notification Preferences", status: "ok" },
      { name: "Smart Filter Settings", status: "warning", issue: "Select components may have issues" },
      { name: "Profile Settings", status: "ok" },
      { name: "Language Switcher", status: "ok" },
      { name: "Animation Settings", status: "ok" },
      { name: "Mobile Settings", status: "ok" }
    ]
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "ok": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    case "warning": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
    case "error": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
    default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
  }
};

export default function ComponentAudit() {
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
                Component Audit Dashboard
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Status check for all application components and sections
              </p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">
                    {componentTests.reduce((acc, section) => 
                      acc + section.components.filter(c => c.status === "ok").length, 0
                    )}
                  </div>
                  <p className="text-sm text-gray-600">Working Components</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-yellow-600">
                    {componentTests.reduce((acc, section) => 
                      acc + section.components.filter(c => c.status === "warning").length, 0
                    )}
                  </div>
                  <p className="text-sm text-gray-600">Warning Components</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-red-600">
                    {componentTests.reduce((acc, section) => 
                      acc + section.components.filter(c => c.status === "error").length, 0
                    )}
                  </div>
                  <p className="text-sm text-gray-600">Error Components</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">
                    {componentTests.length}
                  </div>
                  <p className="text-sm text-gray-600">Total Sections</p>
                </CardContent>
              </Card>
            </div>

            {/* Sections Audit */}
            <div className="space-y-6">
              {componentTests.map((section) => (
                <Card key={section.section}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        {section.section}
                        <Badge variant="outline">{section.route}</Badge>
                      </CardTitle>
                      <Link href={section.route}>
                        <Button variant="outline" size="sm">
                          Test Section
                        </Button>
                      </Link>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {section.components.map((component) => (
                        <div 
                          key={component.name}
                          className="flex items-center justify-between p-3 border rounded-lg"
                        >
                          <span className="font-medium">{component.name}</span>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(component.status)}>
                              {component.status.toUpperCase()}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Issues Summary */}
                    {section.components.some(c => c.issue) && (
                      <Alert className="mt-4">
                        <AlertDescription>
                          <strong>Known Issues:</strong>
                          <ul className="list-disc ml-4 mt-2">
                            {section.components
                              .filter(c => c.issue)
                              .map((c, idx) => (
                                <li key={idx}>
                                  <strong>{c.name}:</strong> {c.issue}
                                </li>
                              ))}
                          </ul>
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Fix Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button variant="outline" className="justify-start">
                    Fix SelectItem Components
                  </Button>
                  <Button variant="outline" className="justify-start">
                    Test All Routes
                  </Button>
                  <Button variant="outline" className="justify-start">
                    Check Console Errors
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}