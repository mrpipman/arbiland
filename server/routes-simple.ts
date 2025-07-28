import { Router } from 'express';
import { spawn } from 'child_process';
import { readFileSync } from 'fs';

const router = Router();

// Basic API endpoints without authentication
router.get('/api/auth/user', (req, res) => {
  console.log('📡 Serving emergency user data');
  res.json({
    id: 1,
    externalId: 'emergency-user',
    email: 'emergency@arbiboard.com',
    username: 'emergency',
    firstName: 'Emergency',
    lastName: 'User', 
    plan: 'premium',
    role: 'admin',
    subscriptionStatus: 'active',
    isActive: true
  });
});

router.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    mode: 'emergency-recovery'
  });
});

router.get('/api/bookmakers', (req, res) => {
  res.json({ bookmakers: [], total: 0 });
});

router.get('/api/opportunities', (req, res) => {
  res.json([]);
});

// Debug testing endpoints
router.post('/api/run-tests', (req, res) => {
  console.log('📡 Running Jest tests via API');
  
  const jest = spawn('npx', ['jest', '--runInBand', '--json'], {
    cwd: process.cwd(),
    stdio: 'pipe'
  });
  
  let output = '';
  let errorOutput = '';
  
  jest.stdout.on('data', (data) => {
    output += data.toString();
  });
  
  jest.stderr.on('data', (data) => {
    errorOutput += data.toString();
  });
  
  jest.on('close', (code) => {
    try {
      if (output.trim()) {
        const results = JSON.parse(output);
        res.json(results);
      } else {
        throw new Error('No Jest output received');
      }
    } catch (error) {
      console.error('Jest execution failed:', error.message);
      res.json({
        numFailedTests: 1,
        numPassedTests: 0,
        numTotalTests: 1,
        testResults: [{
          testFilePath: 'Test execution failed',
          numFailingTests: 1,
          numPassingTests: 0,
          perfStats: { runtime: 0 }
        }],
        error: error.message,
        stderr: errorOutput
      });
    }
  });
  
  jest.on('error', (error) => {
    console.error('Jest spawn error:', error);
    res.status(500).json({
      error: 'Failed to start Jest',
      message: error.message
    });
  });
});

router.post('/api/run-stress-tests', (req, res) => {
  console.log('📡 Running stress tests via API');
  
  const stressTest = spawn('node', ['scripts/stress-test.js'], {
    cwd: process.cwd(),
    stdio: 'pipe'
  });
  
  stressTest.on('close', (code) => {
    try {
      const results = JSON.parse(readFileSync('debug-results.json', 'utf8'));
      res.json(results);
    } catch (error) {
      console.error('Stress test failed:', error.message);
      res.json({
        summary: {
          totalScenarios: 0,
          successfulScenarios: 0,
          failedScenarios: 1,
          testDuration: new Date().toISOString()
        },
        results: [],
        errors: [{ 
          scenario: 'Stress test execution', 
          error: error.message 
        }]
      });
    }
  });
  
  stressTest.on('error', (error) => {
    console.error('Stress test spawn error:', error);
    res.status(500).json({
      error: 'Failed to start stress test',
      message: error.message
    });
  });
});

// Fallback for any other API routes
router.get('/api/*', (req, res) => {
  console.log(`📡 API fallback: GET ${req.path}`);
  res.json({ 
    message: 'Emergency API active', 
    path: req.path,
    method: 'GET'
  });
});

router.post('/api/*', (req, res) => {
  console.log(`📡 API fallback: POST ${req.path}`);
  res.json({ 
    message: 'Emergency API active', 
    path: req.path,
    method: 'POST'
  });
});

export default router;