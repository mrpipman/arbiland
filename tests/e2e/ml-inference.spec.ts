import { test, expect, Page } from '@playwright/test';

// Helper function to authenticate as test user
async function authenticateUser(page: Page) {
  // Navigate to login page
  await page.goto('/auth/signin');
  
  // Fill login form
  await page.fill('[name="username"]', 'testuser');
  await page.fill('[name="password"]', 'password123');
  
  // Submit form
  await page.click('button[type="submit"]');
  
  // Wait for redirect to dashboard
  await page.waitForURL('/dashboard');
}

test.describe('ML Probability Inference API', () => {
  test.beforeEach(async ({ page }) => {
    // Authenticate before each test
    await authenticateUser(page);
  });

  test('should successfully predict probabilities for valid events', async ({ page }) => {
    // Make API request to predict probabilities
    const response = await page.request.post('/api/predict-probability', {
      data: {
        eventIds: ['event_001', 'event_002'],
        modelVersion: 'lstm-v2.1',
        features: {
          team_strength: 'high',
          recent_form: 'good'
        }
      }
    });

    expect(response.status()).toBe(200);
    
    const responseData = await response.json();
    
    // Validate response structure
    expect(responseData).toHaveProperty('success');
    expect(responseData).toHaveProperty('eventIds');
    expect(responseData).toHaveProperty('predictions');
    expect(responseData).toHaveProperty('modelVersion');
    expect(responseData).toHaveProperty('timestamp');
    expect(responseData).toHaveProperty('processingTimeMs');
    expect(responseData).toHaveProperty('meta');
    
    // Validate response content
    expect(responseData.eventIds).toEqual(['event_001', 'event_002']);
    expect(Array.isArray(responseData.predictions)).toBe(true);
    expect(responseData.meta.totalEvents).toBe(2);
    expect(typeof responseData.processingTimeMs).toBe('number');
    expect(responseData.processingTimeMs).toBeGreaterThan(0);
  });

  test('should return 400 for missing eventIds', async ({ page }) => {
    const response = await page.request.post('/api/predict-probability', {
      data: {
        modelVersion: 'lstm-v2.1'
      }
    });

    expect(response.status()).toBe(400);
    
    const responseData = await response.json();
    expect(responseData.error).toBe('Missing or invalid eventIds array');
    expect(responseData.message).toBe('eventIds must be a non-empty array of strings');
  });

  test('should return 400 for empty eventIds array', async ({ page }) => {
    const response = await page.request.post('/api/predict-probability', {
      data: {
        eventIds: [],
        modelVersion: 'lstm-v2.1'
      }
    });

    expect(response.status()).toBe(400);
    
    const responseData = await response.json();
    expect(responseData.error).toBe('Missing or invalid eventIds array');
  });

  test('should return 400 for too many events', async ({ page }) => {
    // Create array with 51 events (exceeds limit of 50)
    const tooManyEvents = Array.from({ length: 51 }, (_, i) => `event_${i.toString().padStart(3, '0')}`);
    
    const response = await page.request.post('/api/predict-probability', {
      data: {
        eventIds: tooManyEvents,
        modelVersion: 'lstm-v2.1'
      }
    });

    expect(response.status()).toBe(400);
    
    const responseData = await response.json();
    expect(responseData.error).toBe('Too many events requested');
    expect(responseData.message).toBe('Maximum 50 events per request');
  });

  test('should handle ML service unavailable gracefully', async ({ page }) => {
    // Test with very specific event ID that might trigger service error
    const response = await page.request.post('/api/predict-probability', {
      data: {
        eventIds: ['service_unavailable_test'],
        modelVersion: 'error-test'
      }
    });

    // Should still return 200 but with error indication
    expect(response.status()).toBe(200);
    
    const responseData = await response.json();
    
    // Check that it handles service errors gracefully
    if (!responseData.success) {
      expect(responseData).toHaveProperty('errorMessage');
      expect(responseData.predictions).toEqual([]);
      expect(responseData.modelVersion).toBe('error');
    }
  });

  test('should validate batch prediction endpoint', async ({ page }) => {
    const response = await page.request.post('/api/predict-probability/batch', {
      data: {
        requests: [
          {
            eventIds: ['batch_event_001', 'batch_event_002'],
            modelVersion: 'lstm-v2.1'
          },
          {
            eventIds: ['batch_event_003'],
            modelVersion: 'lstm-v2.1',
            features: { strategy: 'conservative' }
          }
        ]
      }
    });

    expect(response.status()).toBe(200);
    
    const responseData = await response.json();
    expect(responseData).toHaveProperty('success');
    expect(responseData).toHaveProperty('batchSize');
    expect(responseData).toHaveProperty('responses');
    expect(responseData.batchSize).toBe(2);
    expect(Array.isArray(responseData.responses)).toBe(true);
  });

  test('should return 400 for too many batch requests', async ({ page }) => {
    // Create 11 batch requests (exceeds limit of 10)
    const tooManyRequests = Array.from({ length: 11 }, (_, i) => ({
      eventIds: [`batch_${i}_event_001`],
      modelVersion: 'lstm-v2.1'
    }));
    
    const response = await page.request.post('/api/predict-probability/batch', {
      data: {
        requests: tooManyRequests
      }
    });

    expect(response.status()).toBe(400);
    
    const responseData = await response.json();
    expect(responseData.error).toBe('Too many batch requests');
    expect(responseData.message).toBe('Maximum 10 requests per batch');
  });

  test('should check ML service health endpoint', async ({ page }) => {
    const response = await page.request.get('/api/ml-service/health');

    expect(response.status()).toBe(200);
    
    const responseData = await response.json();
    expect(responseData).toHaveProperty('service', 'ml-prediction-service');
    expect(responseData).toHaveProperty('healthy');
    expect(responseData).toHaveProperty('status');
    expect(responseData).toHaveProperty('timestamp');
    
    // Health can be either true or false, but should be a boolean
    expect(typeof responseData.healthy).toBe('boolean');
  });

  test('should require authentication for prediction endpoints', async ({ page }) => {
    // Create new context without authentication
    const unauthenticatedPage = await page.context().newPage();
    
    const response = await unauthenticatedPage.request.post('/api/predict-probability', {
      data: {
        eventIds: ['test_event_001'],
        modelVersion: 'lstm-v2.1'
      }
    });

    // Should be unauthorized
    expect(response.status()).toBe(401);
  });

  test('should validate model version parameter', async ({ page }) => {
    const response = await page.request.post('/api/predict-probability', {
      data: {
        eventIds: ['version_test_001'],
        modelVersion: 'custom-model-v1.5',
        features: {
          custom_feature: 'test_value'
        }
      }
    });

    expect(response.status()).toBe(200);
    
    const responseData = await response.json();
    
    // Should accept custom model version
    if (responseData.success) {
      expect(responseData.modelVersion).toBeTruthy();
    }
  });

  test('should handle concurrent prediction requests', async ({ page }) => {
    // Make multiple concurrent requests
    const concurrentRequests = Promise.all([
      page.request.post('/api/predict-probability', {
        data: {
          eventIds: ['concurrent_001'],
          modelVersion: 'lstm-v2.1'
        }
      }),
      page.request.post('/api/predict-probability', {
        data: {
          eventIds: ['concurrent_002'],
          modelVersion: 'lstm-v2.1'
        }
      }),
      page.request.post('/api/predict-probability', {
        data: {
          eventIds: ['concurrent_003'],
          modelVersion: 'lstm-v2.1'
        }
      })
    ]);

    const responses = await concurrentRequests;
    
    // All requests should complete
    expect(responses).toHaveLength(3);
    
    // Each response should be valid
    for (const response of responses) {
      expect(response.status()).toBe(200);
      const data = await response.json();
      expect(data).toHaveProperty('eventIds');
      expect(data).toHaveProperty('processingTimeMs');
    }
  });

  test('should track processing time metrics', async ({ page }) => {
    const startTime = Date.now();
    
    const response = await page.request.post('/api/predict-probability', {
      data: {
        eventIds: ['timing_test_001', 'timing_test_002', 'timing_test_003'],
        modelVersion: 'lstm-v2.1'
      }
    });
    
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    
    expect(response.status()).toBe(200);
    
    const responseData = await response.json();
    expect(responseData.processingTimeMs).toBeGreaterThan(0);
    expect(responseData.processingTimeMs).toBeLessThan(totalTime);
    
    // Processing time should be reasonable (less than 30 seconds)
    expect(responseData.processingTimeMs).toBeLessThan(30000);
  });
});