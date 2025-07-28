import request from 'supertest';
import express from 'express';
import bypassRoutes from '../../server/routes-bypass';

const app = express();
app.use(express.json());
app.use(bypassRoutes);

describe('Authentication API Tests', () => {
  describe('GET /api/auth/user', () => {
    test('should return user data for valid request', async () => {
      const response = await request(app)
        .get('/api/auth/user')
        .expect(200);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('email');
      expect(response.body).toHaveProperty('role');
      expect(response.body.role).toBe('admin');
    });

    test('should return consistent user data structure', async () => {
      const response = await request(app)
        .get('/api/auth/user')
        .expect(200);

      expect(response.body).toMatchObject({
        id: expect.any(Number),
        externalId: expect.any(String),
        email: expect.any(String),
        username: expect.any(String),
        firstName: expect.any(String),
        lastName: expect.any(String),
        plan: expect.any(String),
        role: expect.any(String),
        subscriptionStatus: expect.any(String),
        isActive: expect.any(Boolean)
      });
    });
  });

  describe('Role-based Access Tests', () => {
    test('admin should have premium plan access', async () => {
      const response = await request(app)
        .get('/api/auth/user')
        .expect(200);

      expect(response.body.role).toBe('admin');
      expect(response.body.plan).toBe('premium');
    });
  });
});

describe('Health Check API', () => {
  test('GET /api/health should return ok status', async () => {
    const response = await request(app)
      .get('/api/health')
      .expect(200);

    expect(response.body).toHaveProperty('status', 'ok');
    expect(response.body).toHaveProperty('timestamp');
    expect(response.body).toHaveProperty('mode', 'emergency-recovery');
  });
});