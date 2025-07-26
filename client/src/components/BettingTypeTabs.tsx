import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useLocation } from 'wouter';

interface BettingTypeTabsProps {
  currentPage: 'prematch' | 'live' | 'hidden';
}

export function BettingTypeTabs({ currentPage }: BettingTypeTabsProps) {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState(currentPage);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab as 'prematch' | 'live' | 'hidden');
    // Naviga alle pagine corrette mantenendo la barra tab
    switch (tab) {
      case 'live':
        setLocation('/opportunities');
        break;
      case 'hidden':
        setLocation('/predictions');
        break;
      case 'prematch':
      default:
        setLocation('/');
        break;
    }
  };

  return (
    <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
      <CardContent className="p-0">
        <div className="flex items-center gap-0">
          <button 
            className={`px-6 py-4 text-sm font-medium border-r border-white/10 flex-1 text-center rounded-tl-xl transition-colors ${
              activeTab === 'prematch' 
                ? 'bg-primary text-white' 
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
            onClick={() => handleTabClick('prematch')}
          >
            Pre-match
          </button>
          <button 
            className={`px-6 py-4 text-sm font-medium border-r border-white/10 flex-1 text-center transition-colors ${
              activeTab === 'live' 
                ? 'bg-primary text-white' 
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
            onClick={() => handleTabClick('live')}
          >
            Live (in-play)
          </button>
          <button 
            className={`px-6 py-4 text-sm font-medium flex-1 text-center rounded-tr-xl transition-colors ${
              activeTab === 'hidden' 
                ? 'bg-primary text-white' 
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
            onClick={() => handleTabClick('hidden')}
          >
            Hidden Bets
          </button>
        </div>
      </CardContent>
    </Card>
  );
}