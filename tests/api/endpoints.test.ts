import request from 'supertest';
import express from 'express';
import bypassRoutes from '../../server/routes-bypass';

const app = express();
app.use(express.json());
app.use(bypassRoutes);

describe('API Endpoints Comprehensive Tests', () => {
  describe('Bookmakers API', () => {
    test('GET /api/bookmakers should return bookmakers list', async () => {
      const response = await request(app)
        .get('/api/bookmakers')
        .expect(200);

      expect(response.body).toHaveProperty('bookmakers');
      expect(response.body).toHaveProperty('total');
      expect(Array.isArray(response.body.bookmakers)).toBe(true);
      expect(typeof response.body.total).toBe('number');
    });

    test('should handle bookmakers with query parameters', async () => {
      const response = await request(app)
        .get('/api/bookmakers?limit=10&search=test')
        .expect(200);

      expect(response.body).toHaveProperty('bookmakers');
      expect(response.body).toHaveProperty('total');
    });
  });

  describe('Opportunities API', () => {
    test('GET /api/opportunities should return opportunities list', async () => {
      const response = await request(app)
        .get('/api/opportunities')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });

    test('should handle opportunities with filters', async () => {
      const response = await request(app)
        .get('/api/opportunities?sport=football&type=arbitrage')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('API Catch-all Routes', () => {
    test('should handle undefined API routes with emergency bypass', async () => {
      const response = await request(app)
        .get('/api/undefined-route')
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Emergency bypass active');
      expect(response.body).toHaveProperty('path', '/undefined-route');
    });

    test('should handle POST requests to undefined routes', async () => {
      const response = await request(app)
        .post('/api/test-route')
        .send({ test: 'data' })
        .expect(200);

      expect(response.body).toHaveProperty('message', 'Emergency bypass active');
    });
  });

  describe('Error Handling', () => {
    test('should handle malformed requests gracefully', async () => {
      const response = await request(app)
        .get('/api/bookmakers')
        .set('Content-Type', 'application/json')
        .expect(200);

      expect(response.body).toBeDefined();
    });
  });
});