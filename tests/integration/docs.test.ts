import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../../src/app';

describe('OpenAPI 3.1 Specification & Scalar Documentation UI', () => {
  it('GET /openapi.json returns a valid OpenAPI 3.1 document with all v1 paths and schemas', async () => {
    const res = await request(app).get('/openapi.json');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.headers['cache-control']).toBe('public, max-age=3600, s-maxage=86400');
    expect(res.body.openapi).toBe('3.1.0');
    expect(res.body.info.title).toBe('Islamic Quotes API');

    const expectedPaths = [
      '/health',
      '/api/v1/health',
      '/api/v1/quotes',
      '/api/v1/quotes/random',
      '/api/v1/quotes/random/card.svg',
      '/api/v1/quotes/daily',
      '/api/v1/quotes/daily/card.svg',
      '/api/v1/quotes/{id}/card.svg',
      '/api/v1/quotes/{id}',
      '/api/v1/moods',
      '/api/v1/moods/{slug}/quotes',
      '/api/v1/stats',
    ];

    for (const pathKey of expectedPaths) {
      expect(res.body.paths, `Missing OpenAPI path "${pathKey}"`).toHaveProperty(pathKey);
    }

    for (const schemaName of ['Quote', 'MoodWithCount', 'StatsData', 'ErrorResponse']) {
      expect(res.body.components?.schemas, `Missing schema "${schemaName}"`).toHaveProperty(
        schemaName,
      );
    }
  });

  it('GET /docs renders the interactive Scalar API Reference HTML with SVG favicon link', async () => {
    const res = await request(app).get('/docs');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
    expect(res.text).toContain('/openapi.json');
    expect(res.text).toContain('Islamic Quotes API');
    expect(res.text).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg" />');
  });

  it('GET /favicon.svg and /favicon.ico serve the custom SVG favicon with stable caching', async () => {
    for (const path of ['/favicon.svg', '/favicon.ico']) {
      const res = await request(app).get(path);
      const body = Buffer.isBuffer(res.body) ? res.body.toString('utf8') : res.text;

      expect(res.status).toBe(200);
      expect(res.headers['content-type']).toMatch(/image\/svg\+xml/);
      expect(res.headers['cross-origin-resource-policy']).toBe('cross-origin');
      expect(res.headers['cache-control']).toBe('public, max-age=3600, s-maxage=86400');
      expect(body.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
      expect(body.endsWith('</svg>')).toBe(true);
    }
  });
});
