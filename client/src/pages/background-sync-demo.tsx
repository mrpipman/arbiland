import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, CheckCircle, Clock, Wifi, WifiOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface QueueItem {
  url: string;
  method: string;
  timestamp: number;
}

interface QueueStatus {
  queueSize: number;
  name: string;
  items: QueueItem[];
}

export default function BackgroundSyncDemo() {
  const { toast } = useToast();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [queueStatus, setQueueStatus] = useState<QueueStatus | null>(null);
  const [testResults, setTestResults] = useState<string[]>([]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Get initial queue status
    getQueueStatus();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const getQueueStatus = async () => {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      const messageChannel = new MessageChannel();
      
      messageChannel.port1.onmessage = (event) => {
        setQueueStatus(event.data);
      };

      navigator.serviceWorker.controller.postMessage(
        { type: 'QUEUE_STATUS' },
        [messageChannel.port2]
      );
    }
  };

  const testPlaceBet = async () => {
    const timestamp = new Date().toISOString();
    addTestResult(`Testing place bet at ${timestamp}`);

    try {
      const response = await fetch('/api/place_bet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookmaker: 'bet365',
          market: 'Manchester United vs Liverpool',
          selection: 'Manchester United Win',
          odds: 2.5,
          stake: 10,
          test: true
        })
      });

      const result = await response.json();
      
      if (result.offline) {
        addTestResult(`✓ Request queued for background sync (Queue: ${result.queue_size})`);
        toast({
          title: "Offline Action Queued",
          description: "Bet will be placed when connection returns",
        });
      } else {
        addTestResult(`✓ Bet placed successfully online`);
        toast({
          title: "Bet Placed",
          description: "Bet was placed successfully",
        });
      }
    } catch (error) {
      addTestResult(`✗ Error: ${error.message}`);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }

    // Refresh queue status
    setTimeout(getQueueStatus, 500);
  };

  const testMarkRead = async () => {
    const timestamp = new Date().toISOString();
    addTestResult(`Testing mark notification read at ${timestamp}`);

    try {
      const response = await fetch('/api/mark-read', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          notificationId: 'test-notification-123',
          test: true
        })
      });

      const result = await response.json();
      
      if (result.offline) {
        addTestResult(`✓ Mark read queued for background sync (Queue: ${result.queue_size})`);
        toast({
          title: "Action Queued",
          description: "Notification will be marked read when online",
        });
      } else {
        addTestResult(`✓ Notification marked read successfully`);
        toast({
          title: "Marked Read",
          description: "Notification was marked as read",
        });
      }
    } catch (error) {
      addTestResult(`✗ Error: ${error.message}`);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }

    // Refresh queue status
    setTimeout(getQueueStatus, 500);
  };

  const testBetslipTracking = async () => {
    const timestamp = new Date().toISOString();
    addTestResult(`Testing betslip tracking at ${timestamp}`);

    try {
      const response = await fetch('/api/track-betslip-navigation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookmaker: 'williamhill',
          sourceUrl: 'https://sports.williamhill.com/betting/en-gb/football',
          betslipUrl: 'https://sports.williamhill.com/betting/en-gb/betslip',
          navigationTime: Date.now(),
          test: true
        })
      });

      const result = await response.json();
      
      if (result.offline) {
        addTestResult(`✓ Betslip tracking queued for background sync (Queue: ${result.queue_size})`);
        toast({
          title: "Tracking Queued",
          description: "Betslip navigation will be tracked when online",
        });
      } else {
        addTestResult(`✓ Betslip navigation tracked successfully`);
        toast({
          title: "Navigation Tracked",
          description: "Betslip navigation was recorded",
        });
      }
    } catch (error) {
      addTestResult(`✗ Error: ${error.message}`);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }

    // Refresh queue status
    setTimeout(getQueueStatus, 500);
  };

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev.slice(-9), result]);
  };

  const clearResults = () => {
    setTestResults([]);
  };

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Background Sync Demo</h1>
          <p className="text-muted-foreground">Test offline queue functionality and background sync</p>
        </div>
        <div className="flex items-center gap-2">
          {isOnline ? (
            <Badge variant="default" className="bg-green-100 text-green-800">
              <Wifi className="w-4 h-4 mr-1" />
              Online
            </Badge>
          ) : (
            <Badge variant="destructive">
              <WifiOff className="w-4 h-4 mr-1" />
              Offline
            </Badge>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Test Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Test Background Sync Actions</CardTitle>
            <CardDescription>
              These actions will be queued when offline and automatically replayed when connection returns
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={testPlaceBet} className="w-full">
              Test Place Bet
            </Button>
            <Button onClick={testMarkRead} className="w-full">
              Test Mark Notification Read
            </Button>
            <Button onClick={testBetslipTracking} className="w-full">
              Test Betslip Navigation Tracking
            </Button>
            <div className="flex gap-2">
              <Button onClick={getQueueStatus} variant="outline" className="flex-1">
                Refresh Queue Status
              </Button>
              <Button onClick={clearResults} variant="outline" className="flex-1">
                Clear Results
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Queue Status */}
        <Card>
          <CardHeader>
            <CardTitle>Background Sync Queue</CardTitle>
            <CardDescription>
              Current status of offline actions waiting to be synchronized
            </CardDescription>
          </CardHeader>
          <CardContent>
            {queueStatus ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Queue Size:</span>
                  <Badge variant={queueStatus.queueSize > 0 ? "destructive" : "default"}>
                    {queueStatus.queueSize} items
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Queue Name:</span>
                  <code className="bg-muted px-2 py-1 rounded text-sm">{queueStatus.name}</code>
                </div>
                
                {queueStatus.items.length > 0 && (
                  <div className="space-y-2">
                    <span className="font-medium">Queued Items:</span>
                    {queueStatus.items.map((item, index) => (
                      <div key={index} className="bg-muted p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <Badge variant="outline">{item.method}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {formatTimestamp(item.timestamp)}
                          </span>
                        </div>
                        <code className="text-sm">{item.url}</code>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center py-8 text-muted-foreground">
                <Clock className="w-5 h-5 mr-2" />
                Loading queue status...
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Test Results */}
      <Card>
        <CardHeader>
          <CardTitle>Test Results</CardTitle>
          <CardDescription>
            Real-time log of test actions and their results
          </CardDescription>
        </CardHeader>
        <CardContent>
          {testResults.length > 0 ? (
            <div className="space-y-2">
              {testResults.map((result, index) => (
                <div key={index} className="flex items-start gap-2 p-2 rounded bg-muted">
                  {result.includes('✓') ? (
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  ) : result.includes('✗') ? (
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                  ) : (
                    <Clock className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  )}
                  <span className="text-sm font-mono">{result}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No test results yet. Run some actions to see the results here.
            </div>
          )}
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>How to Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-2">
            <span className="font-semibold text-sm">1.</span>
            <span className="text-sm">Click any of the test action buttons while online to see normal behavior</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="font-semibold text-sm">2.</span>
            <span className="text-sm">Turn off your internet connection (or use Dev Tools to simulate offline)</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="font-semibold text-sm">3.</span>
            <span className="text-sm">Click the test buttons again - they should be queued for background sync</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="font-semibold text-sm">4.</span>
            <span className="text-sm">Turn your internet back on - the queued actions should automatically replay</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="font-semibold text-sm">5.</span>
            <span className="text-sm">Check the queue status to see real-time synchronization progress</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}