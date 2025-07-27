import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DebugBonusesPage() {
  const [debugInfo, setDebugInfo] = useState<any[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  // Test 1: Basic API call
  const { data, isLoading, error } = useQuery({
    queryKey: ['/api/bookmakers?limit=5&page=1'],
    retry: 1,
  });

  const addDebugInfo = (step: string, info: any) => {
    setDebugInfo(prev => [...prev, { step, info, timestamp: new Date().toISOString() }]);
  };

  const runDebugStep = (stepNumber: number) => {
    setCurrentStep(stepNumber);
    
    try {
      switch(stepNumber) {
        case 1:
          // Test basic data access
          addDebugInfo('Step 1', {
            data: data,
            isLoading,
            error: error?.message,
            bookmakers: (data as any)?.bookmakers?.length || 0
          });
          break;
          
        case 2:
          // Test array creation
          const bookmakers = (data as any)?.bookmakers || [];
          addDebugInfo('Step 2', {
            bookmakers_type: Array.isArray(bookmakers),
            bookmakers_length: bookmakers.length,
            first_item: bookmakers[0]
          });
          break;
          
        case 3:
          // Test country extraction
          const bookmakers3 = (data as any)?.bookmakers || [];
          const countries = bookmakers3.map((bm: any) => bm?.country).filter(Boolean);
          addDebugInfo('Step 3', {
            countries_array: countries,
            countries_length: countries.length
          });
          break;
          
        case 4:
          // Test Set creation - CRITICAL TEST
          const bookmakers4 = (data as any)?.bookmakers || [];
          const countriesArray = bookmakers4.map((bm: any) => bm?.country).filter(Boolean);
          const countriesSet = new Set(countriesArray);
          addDebugInfo('Step 4', {
            set_created: true,
            set_size: countriesSet.size,
            set_values: Array.from(countriesSet)
          });
          break;
          
        case 5:
          // Test Array.from - CRITICAL TEST
          const bookmakers5 = (data as any)?.bookmakers || [];
          const countriesArray5 = bookmakers5.map((bm: any) => bm?.country).filter(Boolean);
          const countriesSet5 = new Set(countriesArray5);
          const uniqueArray = Array.from(countriesSet5);
          addDebugInfo('Step 5', {
            array_from_success: true,
            unique_countries: uniqueArray
          });
          break;
          
        case 6:
          // Test filtering logic
          const bookmakers6 = (data as any)?.bookmakers || [];
          const search = '';
          const country = '';
          const filtered = bookmakers6.filter((bookmaker: any) => {
            const matchesSearch = !search || 
              (bookmaker?.name && String(bookmaker.name).toLowerCase().includes(search.toLowerCase()));
            const matchesCountry = !country || bookmaker.country === country;
            return matchesSearch && matchesCountry;
          });
          addDebugInfo('Step 6', {
            filter_success: true,
            filtered_length: filtered.length
          });
          break;
          
        case 7:
          // Test complete flow
          const bookmakers7 = (data as any)?.bookmakers || [];
          const search7 = '';
          const country7 = '';
          
          // Countries
          const countriesArray7 = bookmakers7.map((bm: any) => bm?.country).filter(Boolean);
          const countriesSet7 = new Set(countriesArray7);
          const uniqueCountries7 = Array.from(countriesSet7);
          
          // Filter
          const filtered7 = bookmakers7.filter((bookmaker: any) => {
            const matchesSearch = !search7 || 
              (bookmaker?.name && String(bookmaker.name).toLowerCase().includes(search7.toLowerCase()));
            const matchesCountry = !country7 || bookmaker.country === country7;
            return matchesSearch && matchesCountry;
          });
          
          addDebugInfo('Step 7', {
            complete_flow_success: true,
            unique_countries: uniqueCountries7,
            filtered_bookmakers: filtered7.length
          });
          break;
      }
    } catch (e: any) {
      addDebugInfo(`Step ${stepNumber} ERROR`, {
        error_message: e.message,
        error_stack: e.stack,
        error_name: e.name
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B193D] p-6 space-y-6">
      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white">🔍 Debug Bonuses Page</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-white">
            <p>Status: {isLoading ? 'Loading...' : error ? 'Error' : 'Ready'}</p>
            <p>Current Step: {currentStep}</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map(step => (
              <Button 
                key={step}
                onClick={() => runDebugStep(step)}
                variant={currentStep === step ? "default" : "outline"}
                size="sm"
                className="bg-[#00d4aa]/20 border-[#00d4aa]/50 text-[#00d4aa]"
              >
                Test Step {step}
              </Button>
            ))}
          </div>
          
          <Button 
            onClick={() => setDebugInfo([])}
            variant="destructive"
            size="sm"
          >
            Clear Debug Info
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-white/5 border border-white/10 rounded-xl shadow-lg backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white">Debug Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {debugInfo.map((info, index) => (
              <div key={index} className="p-3 bg-white/5 rounded border border-white/10">
                <div className="text-[#00d4aa] font-mono text-sm">{info.step}</div>
                <div className="text-gray-300 text-xs">{info.timestamp}</div>
                <pre className="text-white text-xs mt-2 overflow-x-auto">
                  {JSON.stringify(info.info, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}