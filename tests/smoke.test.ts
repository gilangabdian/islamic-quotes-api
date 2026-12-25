import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../src/app.js';

describe('Smoke Test (Root Discovery & Liveness)', () => {
  it('GET / returns API discovery envelope', async () => {
    const res = await request(app).get('/');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.body).toEqual({
      data: {
        name: 'Islamic Quotes API',
        message: 'Islamic Quotes API is running',
        version: '1.0.0',
        environment: 'test',
        endpoints: {
          health: '/health',
          v1_health: '/api/v1/health',
          quotes: '/api/v1/quotes',
          random_quote: '/api/v1/quotes/random',
          daily_quote: '/api/v1/quotes/daily',
          daily_card: '/api/v1/quotes/daily/card.svg',
          moods: '/api/v1/moods',
          stats: '/api/v1/stats',
          docs: '/docs',
          openapi: '/openapi.json',
        },
      },
      meta: null,
    });
  });

  it('GET /health returns shallow liveness status with no-store cache header', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.headers['cache-control']).toBe('no-store');
    expect(res.body.meta).toBeNull();
    expect(res.body.data).toMatchObject({
      status: 'healthy',
      app: 'Islamic Quotes API',
      environment: 'test',
    });
    expect(typeof res.body.data.timestamp).toBe('string');
  });
});
