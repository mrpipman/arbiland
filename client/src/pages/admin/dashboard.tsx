import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/lib/auth";
import AppHeader from "@/components/layout/app-header";
import Sidebar from "@/components/layout/sidebar";
import MobileNav from "@/components/layout/mobile-nav";
import BookmakersTable from "@/components/admin/bookmakers-table";
import MarketsTable from "@/components/admin/markets-table";
import PartnersTable from "@/components/admin/partners-table";
import RateLimitMonitor from "@/components/admin/rate-limit-monitor";
import { GeographicFilters, SportFilters, MasterDataImport } from "@/components/admin/cascading-dropdowns";
// import InstallPrompt from "@/components/pwa/install-prompt";
// import OfflineIndicator from "@/components/pwa/offline-indicator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useIsMobile();
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <AppHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-6 max-w-7xl mx-auto">
            
            {/* Header Section */}
            <div className="mb-6 animate-fade-in">
              <h2 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-gray-100 mb-2">
                Admin Dashboard
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Manage bookmakers, markets, and betting data
              </p>
            </div>

            {/* Admin Tabs */}
            <Tabs defaultValue="bookmakers" className="w-full">
              <TabsList className="grid w-full grid-cols-6 mb-6">
                <TabsTrigger value="bookmakers">Bookmakers</TabsTrigger>
                <TabsTrigger value="markets">Markets</TabsTrigger>
                <TabsTrigger value="partners">Partners</TabsTrigger>
                <TabsTrigger value="filters">Filters</TabsTrigger>
                <TabsTrigger value="import">Import</TabsTrigger>
                <TabsTrigger value="ab-testing">A/B Testing</TabsTrigger>
              </TabsList>
              
              <TabsContent value="bookmakers" className="space-y-4">
                <BookmakersTable />
              </TabsContent>
              
              <TabsContent value="markets" className="space-y-4">
                <MarketsTable />
              </TabsContent>
              
              <TabsContent value="partners" className="space-y-4">
                <PartnersTable />
              </TabsContent>
              
              <TabsContent value="filters" className="space-y-6">
                <div className="grid gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Geographic Filters</h3>
                    <GeographicFilters 
                      onSelectionChange={(selection) => {
                        console.log('Geographic selection:', selection);
                      }}
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Sport Category Filters</h3>
                    <SportFilters 
                      onSelectionChange={(selection) => {
                        console.log('Sport selection:', selection);
                      }}
                    />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="import" className="space-y-4">
                <MasterDataImport />
              </TabsContent>
              
              <TabsContent value="ab-testing" className="space-y-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg border p-6">
                  <h3 className="text-lg font-medium mb-4">A/B Testing Overview</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Manage and monitor A/B tests for feature rollouts and user experience optimization.
                  </p>
                  <a 
                    href="/admin/ab-testing" 
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Open A/B Testing Dashboard
                  </a>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      {isMobile && <MobileNav />}

      <RateLimitMonitor />
    </div>
  );
}