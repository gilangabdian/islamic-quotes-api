import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app, { createApp } from '../../src/app.js';
import { CACHE_CONTROL } from '../../src/config/constants.js';

describe('Production Hardening (Security, CORS, Rate Limit, Edge Caching)', () => {
  describe('Helmet Security Headers & Scalar /docs CSP Exemption', () => {
    it('sets strict Helmet security headers including CSP on API routes', async () => {
      const res = await request(app).get('/api/v1/quotes?limit=1');

      expect(res.status).toBe(200);
      expect(res.headers['x-powered-by']).toBeUndefined();
      expect(res.headers['x-content-type-options']).toBe('nosniff');
      expect(res.headers['content-security-policy']).toBeDefined();
    });

    it('keeps non-CSP security headers on /docs while disabling CSP so Scalar UI renders', async () => {
      const res = await request(app).get('/docs');

      expect(res.status).toBe(200);
      expect(res.headers['x-content-type-options']).toBe('nosniff');
      expect(res.headers['content-security-policy']).toBeUndefined();
    });
  });

  describe('CORS Policy', () => {
    it('returns Access-Control-Allow-Origin and handles OPTIONS preflight', async () => {
      const getRes = await request(app).get('/api/v1/moods').set('Origin', 'https://example.com');
      expect(getRes.status).toBe(200);
      expect(getRes.headers['access-control-allow-origin']).toBe('*');

      const preflight = await request(app)
        .options('/api/v1/quotes')
        .set('Origin', 'https://example.com')
        .set('Access-Control-Request-Method', 'GET');
      expect(preflight.status).toBe(204);
      expect(preflight.headers['access-control-allow-methods']).toContain('GET');
    });
  });

  describe('Rate Limiting (/api/*)', () => {
    it('enforces per-IP limit and returns 429 Option B error envelope with standard headers', async () => {
      const limitedApp = createApp({ rateLimit: { limit: 2, windowMs: 60_000 } });

      const first = await request(limitedApp).get('/api/v1/stats');
      expect(first.status).toBe(200);
      expect(first.headers['ratelimit-limit']).toBe('2');
      expect(first.headers['ratelimit-remaining']).toBe('1');

      const second = await request(limitedApp).get('/api/v1/stats');
      expect(second.status).toBe(200);
      expect(second.headers['ratelimit-remaining']).toBe('0');

      const third = await request(limitedApp).get('/api/v1/stats');
      expect(third.status).toBe(429);
      expect(third.headers['cache-control']).toBe(CACHE_CONTROL.NO_STORE);
      expect(third.body).toEqual({
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'Too many requests, please try again later.',
          details: null,
        },
      });
    });

    it('does not rate-limit shallow /health liveness checks', async () => {
      const limitedApp = createApp({ rateLimit: { limit: 1, windowMs: 60_000 } });

      const first = await request(limitedApp).get('/health');
      const second = await request(limitedApp).get('/health');

      expect(first.status).toBe(200);
      expect(second.status).toBe(200);
    });
  });

  describe('Edge CDN Cache-Control Matrix & Error no-store Guard', () => {
    it.each([
      ['/health', CACHE_CONTROL.NO_STORE],
      ['/api/v1/health', CACHE_CONTROL.NO_STORE],
      ['/api/v1/quotes/random', CACHE_CONTROL.NO_STORE],
      ['/api/v1/quotes/daily', CACHE_CONTROL.DAILY],
      ['/api/v1/quotes', CACHE_CONTROL.COLLECTION],
      ['/api/v1/moods/anxious/quotes', CACHE_CONTROL.COLLECTION],
      ['/api/v1/quotes/q-001', CACHE_CONTROL.STABLE],
      ['/api/v1/moods', CACHE_CONTROL.STABLE],
      ['/api/v1/stats', CACHE_CONTROL.STABLE],
      ['/', CACHE_CONTROL.STABLE],
      ['/openapi.json', CACHE_CONTROL.STABLE],
      ['/docs', CACHE_CONTROL.STABLE],
    ])('GET %s returns Cache-Control: %s', async (endpoint, expectedDirective) => {
      const res = await request(app).get(endpoint);
      expect(res.status).toBe(200);
      expect(res.headers['cache-control']).toBe(expectedDirective);
    });

    it('overrides Cache-Control to no-store on 404 and 422 error responses', async () => {
      const notFound = await request(app).get('/api/v1/quotes/q-9999');
      expect(notFound.status).toBe(404);
      expect(notFound.headers['cache-control']).toBe(CACHE_CONTROL.NO_STORE);

      const validationErr = await request(app).get('/api/v1/quotes?limit=999');
      expect(validationErr.status).toBe(422);
      expect(validationErr.headers['cache-control']).toBe(CACHE_CONTROL.NO_STORE);
    });
  });
});
