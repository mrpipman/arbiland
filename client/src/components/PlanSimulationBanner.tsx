import React from 'react';
import { usePlanSimulation } from '@/hooks/usePlanSimulation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Eye, Crown } from 'lucide-react';

export function PlanSimulationBanner() {
  const { isSimulating, getPlanDisplayName, getPlanPrice, exitSimulation } = usePlanSimulation();

  if (!isSimulating) return null;

  return (
    <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-blue-500/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Eye className="w-5 h-5 text-blue-400" />
              <span className="text-white font-medium">Viewing as:</span>
            </div>
            
            <Badge variant="outline" className="border-blue-400 text-blue-400 bg-blue-400/10">
              <Crown className="w-3 h-3 mr-1" />
              {getPlanDisplayName()}
            </Badge>
            
            <Badge variant="outline" className="border-green-400 text-green-400 bg-green-400/10">
              {getPlanPrice()}
            </Badge>
            
            <Badge variant="outline" className="border-orange-400 text-orange-400 bg-orange-400/10">
              7-Day Free Trial
            </Badge>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-300">
              This is a preview of your {getPlanDisplayName()} experience
            </span>
            
            <Button
              variant="outline"
              size="sm"
              onClick={exitSimulation}
              className="border-white/20 text-white hover:bg-white/10"
            >
              <X className="w-4 h-4 mr-1" />
              Exit Preview
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}