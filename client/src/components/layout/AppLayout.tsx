import { ReactNode } from 'react';
import { GlobalSidebar } from '@/components/GlobalSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface AppLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  icon?: LucideIcon;
  headerBadge?: string;
}

export function AppLayout({ children, title, description, icon: Icon, headerBadge }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#0B193D] text-white">
      <GlobalSidebar />
      
      <div className="pl-64">
        <div className="p-8">
          {title && (
            <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-white flex items-center">
                      {Icon && <Icon className="h-8 w-8 text-[#00d4aa] mr-3" />}
                      {title}
                    </CardTitle>
                    {description && (
                      <p className="text-gray-400 mt-2">{description}</p>
                    )}
                  </div>
                  {headerBadge && (
                    <span className="px-3 py-1 bg-[#00d4aa] text-black text-sm font-semibold rounded-full">
                      {headerBadge}
                    </span>
                  )}
                </div>
              </CardHeader>
            </Card>
          )}
          
          {children}
        </div>
      </div>
    </div>
  );
}