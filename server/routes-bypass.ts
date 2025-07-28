import { Router } from 'express';

const router = Router();

// EMERGENCY BYPASS: Remove all authentication for immediate recovery
router.get('/api/auth/user', (req, res) => {
  console.log('📡 Emergency bypass: serving mock user');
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

// Debug suite endpoints
router.post('/api/run-tests', (req, res) => {
  console.log('📡 Running Jest tests via API');
  const { spawn } = require('child_process');
  
  const jest = spawn('npx', ['jest', '--runInBand', '--json'], {
    cwd: process.cwd()
  });
  
  let output = '';
  jest.stdout.on('data', (data) => {
    output += data.toString();
  });
  
  jest.on('close', (code) => {
    try {
      const results = JSON.parse(output);
      res.json(results);
    } catch (error) {
      res.json({
        numFailedTests: 1,
        numPassedTests: 0,
        numTotalTests: 1,
        testResults: [{
          testFilePath: 'Test execution failed',
          numFailingTests: 1,
          numPassingTests: 0,
          perfStats: { runtime: 0 }
        }]
      });
    }
  });
});

router.post('/api/run-stress-tests', (req, res) => {
  console.log('📡 Running stress tests via API');
  const { spawn } = require('child_process');
  
  const stressTest = spawn('node', ['scripts/stress-test.js'], {
    cwd: process.cwd()
  });
  
  stressTest.on('close', (code) => {
    try {
      const fs = require('fs');
      const results = JSON.parse(fs.readFileSync('debug-results.json', 'utf8'));
      res.json(results);
    } catch (error) {
      res.json({
        summary: {
          totalScenarios: 0,
          successfulScenarios: 0,
          failedScenarios: 1,
          testDuration: new Date().toISOString()
        },
        results: [],
        errors: [{ scenario: 'Stress test execution', error: error.message }]
      });
    }
  });
});

// Catch all other API routes
router.use('/api/*', (req, res) => {
  console.log(`📡 Emergency bypass: ${req.method} ${req.path}`);
  res.json({ message: 'Emergency bypass active', path: req.path });
});

