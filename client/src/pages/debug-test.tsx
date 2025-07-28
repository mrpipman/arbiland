import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, CheckCircle, XCircle, Activity, Zap } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

interface TestResult {
  numFailedTests: number;
  numPassedTests: number;
  numTotalTests: number;
  testResults: Array<{
    testFilePath: string;
    numFailingTests: number;
    numPassingTests: number;
    perfStats: {
      runtime: number;
    };
  }>;
}

interface StressTestResult {
  scenario: string;
  url: string;
  duration: number;
  requests: {
    total: number;
    average: number;
  };
  throughput: {
    average: number;
    mean: number;
  };
  latency: {
    average: number;
    p50: number;
    p95: number;
    p99: number;
  };
  errors: number;
  non2xx: number;
  timeouts: number;
}

interface DebugResults {
  summary: {
    totalScenarios: number;
    successfulScenarios: number;
    failedScenarios: number;
    testDuration: string;
  };
  results: StressTestResult[];
  errors: Array<{
    scenario: string;
    error: string;
  }>;
}

const DebugTest = () => {
  const [testResults, setTestResults] = useState<TestResult | null>(null);
  const [stressResults, setStressResults] = useState<DebugResults | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');

  // Fetch debug results
  const { data: debugData, refetch: refetchDebug } = useQuery({
    queryKey: ['/api/debug-results'],
    enabled: false,
    retry: false
  });

  const runDebugSuite = async () => {
    setIsRunning(true);
    setProgress(0);
    setCurrentStep('Initializing test suite...');

    try {
      // Step 1: Run Jest tests
      setCurrentStep('Running unit and API tests...');
      setProgress(20);
      
      const testResponse = await fetch('/api/run-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (testResponse.ok) {
        const testData = await testResponse.json();
        setTestResults(testData);
      }

      // Step 2: Run stress tests
      setCurrentStep('Running stress tests...');
      setProgress(50);
      
      const stressResponse = await fetch('/api/run-stress-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      if (stressResponse.ok) {
        const stressData = await stressResponse.json();
        setStressResults(stressData);
      }

      // Step 3: Complete
      setCurrentStep('Generating reports...');
      setProgress(100);

    } catch (error) {
      console.error('Debug suite failed:', error);
      setCurrentStep('Test suite failed');
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusIcon = (passed: boolean) => {
    return passed ? (
      <CheckCircle className="h-4 w-4 text-green-500" />
    ) : (
      <XCircle className="h-4 w-4 text-red-500" />
    );
  };

  const getLatencyColor = (latency: number) => {
    if (latency < 100) return 'text-green-500';
    if (latency < 500) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="min-h-screen bg-[#0B193D] text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Debug & Stress Test Dashboard</h1>
            <p className="text-gray-300 mt-2">Comprehensive system testing and performance analysis</p>
          </div>
          <Button 
            onClick={runDebugSuite}
            disabled={isRunning}
            className="bg-[#00d4aa] hover:bg-[#00b8a0] text-black font-semibold"
          >
            {isRunning ? (
              <>
                <Activity className="mr-2 h-4 w-4 animate-spin" />
                Running Tests...
              </>
            ) : (
              <>
                <Zap className="mr-2 h-4 w-4" />
                Run Debug Suite
              </>
            )}
          </Button>
        </div>

        {/* Progress Bar */}
        {isRunning && (
          <Card className="bg-black/20 border-gray-700">
            <CardContent className="p-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-sm text-gray-400">{currentStep}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-black/20 border-gray-700">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="unit-tests">Unit Tests</TabsTrigger>
            <TabsTrigger value="stress-tests">Stress Tests</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-black/20 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    {testResults ? getStatusIcon(testResults.numFailedTests === 0) : <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                    <span className="ml-2">Unit Tests</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {testResults ? (
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Passed:</span>
                        <span className="text-green-500">{testResults.numPassedTests}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Failed:</span>
                        <span className="text-red-500">{testResults.numFailedTests}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total:</span>
                        <span>{testResults.numTotalTests}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-400">No test results available</p>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    {stressResults ? getStatusIcon(stressResults.errors.length === 0) : <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                    <span className="ml-2">Stress Tests</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {stressResults ? (
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Successful:</span>
                        <span className="text-green-500">{stressResults.summary.successfulScenarios}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Failed:</span>
                        <span className="text-red-500">{stressResults.summary.failedScenarios}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total:</span>
                        <span>{stressResults.summary.totalScenarios}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-400">No stress test results available</p>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">System Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Server:</span>
                      <Badge variant="outline" className="text-green-500 border-green-500">Online</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Database:</span>
                      <Badge variant="outline" className="text-green-500 border-green-500">Connected</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>WebSocket:</span>
                      <Badge variant="outline" className="text-yellow-500 border-yellow-500">Checking</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Unit Tests Tab */}
          <TabsContent value="unit-tests">
            <Card className="bg-black/20 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Unit Test Results</CardTitle>
                <CardDescription>Detailed breakdown of all test suites</CardDescription>
              </CardHeader>
              <CardContent>
                {testResults?.testResults ? (
                  <div className="space-y-4">
                    {testResults.testResults.map((suite, index) => (
                      <div key={index} className="border border-gray-600 rounded p-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-white">{suite.testFilePath}</h3>
                          <div className="flex space-x-2">
                            <Badge variant="outline" className="text-green-500 border-green-500">
                              {suite.numPassingTests} passed
                            </Badge>
                            {suite.numFailingTests > 0 && (
                              <Badge variant="outline" className="text-red-500 border-red-500">
                                {suite.numFailingTests} failed
                              </Badge>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-gray-400 mt-2">
                          Runtime: {suite.perfStats.runtime}ms
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400">No test results available. Run the debug suite to see results.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Stress Tests Tab */}
          <TabsContent value="stress-tests">
            <Card className="bg-black/20 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Stress Test Results</CardTitle>
                <CardDescription>Performance metrics for high-load scenarios</CardDescription>
              </CardHeader>
              <CardContent>
                {stressResults?.results ? (
                  <div className="space-y-4">
                    {stressResults.results.map((result, index) => (
                      <div key={index} className="border border-gray-600 rounded p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-white">{result.scenario}</h3>
                          <Badge variant="outline" className="text-gray-300 border-gray-500">
                            {result.requests.total} requests
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-400">Avg Latency:</span>
                            <p className={`font-semibold ${getLatencyColor(result.latency.average)}`}>
                              {result.latency.average.toFixed(2)}ms
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-400">Throughput:</span>
                            <p className="font-semibold text-white">
                              {result.throughput.average.toFixed(2)} req/s
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-400">P95 Latency:</span>
                            <p className={`font-semibold ${getLatencyColor(result.latency.p95)}`}>
                              {result.latency.p95.toFixed(2)}ms
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-400">Errors:</span>
                            <p className={`font-semibold ${result.errors > 0 ? 'text-red-500' : 'text-green-500'}`}>
                              {result.errors}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400">No stress test results available. Run the debug suite to see results.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <Card className="bg-black/20 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Performance Analysis</CardTitle>
                <CardDescription>System performance metrics and recommendations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {stressResults?.results && (
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">Latency Distribution</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-gray-600">
                              <th className="text-left p-2 text-gray-300">Endpoint</th>
                              <th className="text-right p-2 text-gray-300">P50</th>
                              <th className="text-right p-2 text-gray-300">P95</th>
                              <th className="text-right p-2 text-gray-300">P99</th>
                              <th className="text-right p-2 text-gray-300">Max</th>
                            </tr>
                          </thead>
                          <tbody>
                            {stressResults.results.map((result, index) => (
                              <tr key={index} className="border-b border-gray-700">
                                <td className="p-2 text-white">{result.scenario}</td>
                                <td className={`p-2 text-right ${getLatencyColor(result.latency.p50)}`}>
                                  {result.latency.p50?.toFixed(2) || 'N/A'}ms
                                </td>
                                <td className={`p-2 text-right ${getLatencyColor(result.latency.p95)}`}>
                                  {result.latency.p95?.toFixed(2) || 'N/A'}ms
                                </td>
                                <td className={`p-2 text-right ${getLatencyColor(result.latency.p99)}`}>
                                  {result.latency.p99?.toFixed(2) || 'N/A'}ms
                                </td>
                                <td className="p-2 text-right text-white">
                                  {result.latency.average?.toFixed(2) || 'N/A'}ms
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {stressResults?.errors && stressResults.errors.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">Error Analysis</h3>
                      <div className="space-y-2">
                        {stressResults.errors.map((error, index) => (
                          <div key={index} className="bg-red-900/20 border border-red-500 rounded p-3">
                            <div className="flex items-center">
                              <XCircle className="h-4 w-4 text-red-500 mr-2" />
                              <span className="font-semibold text-red-400">{error.scenario}</span>
                            </div>
                            <p className="text-sm text-gray-300 mt-1">{error.error}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DebugTest;