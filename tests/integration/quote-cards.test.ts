import request, { type Response } from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../../src/app';
import { CACHE_CONTROL } from '../../src/config/constants';

function getSvgBody(res: Response): string {
  return Buffer.isBuffer(res.body) ? res.body.toString('utf8') : res.text;
}

describe('Dynamic SVG Quote Cards (/api/v1/quotes/*/card.svg)', () => {
  it('GET /api/v1/quotes/daily/card.svg returns deterministic SVG with embed-safe headers', async () => {
    const first = await request(app).get(
      '/api/v1/quotes/daily/card.svg?date=2026-12-13&mood=grateful&theme=dark&lang=id',
    );
    const second = await request(app).get(
      '/api/v1/quotes/daily/card.svg?date=2026-12-13&mood=grateful&theme=dark&lang=id',
    );

    const firstSvg = getSvgBody(first);
    const secondSvg = getSvgBody(second);

    expect(first.status).toBe(200);
    expect(first.headers['content-type']).toMatch(/image\/svg\+xml/);
    expect(first.headers['cross-origin-resource-policy']).toBe('cross-origin');
    expect(first.headers['cache-control']).toBe(CACHE_CONTROL.DAILY);
    expect(firstSvg).toBe(secondSvg);
    expect(firstSvg).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
    expect(firstSvg).toContain('#0d1117');
  });

  it('GET /api/v1/quotes/random/card.svg returns SVG with no-store cache header', async () => {
    const res = await request(app).get(
      '/api/v1/quotes/random/card.svg?mood=anxious&type=quran&theme=light',
    );
    const svg = getSvgBody(res);

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/image\/svg\+xml/);
    expect(res.headers['cross-origin-resource-policy']).toBe('cross-origin');
    expect(res.headers['cache-control']).toBe(CACHE_CONTROL.NO_STORE);
    expect(svg).toContain('AL-QUR&#39;AN');
    expect(svg).toContain('#ffffff');
  });

  it('GET /api/v1/quotes/:id/card.svg renders a specific quote with stable CDN caching', async () => {
    const res = await request(app).get('/api/v1/quotes/q-001/card.svg?lang=id&arabic=true');
    const svg = getSvgBody(res);

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/image\/svg\+xml/);
    expect(res.headers['cross-origin-resource-policy']).toBe('cross-origin');
    expect(res.headers['cache-control']).toBe(CACHE_CONTROL.STABLE);
    expect(svg).toContain('QS. Al-Insyirah: 5');
    expect(svg).toContain('Maka, sesungguhnya beserta kesulitan ada kemudahan.');
    expect(svg).toContain('direction="rtl"');
  });

  it('returns 404 JSON error with no-store for unknown quote ID on card.svg', async () => {
    const res = await request(app).get('/api/v1/quotes/q-9999/card.svg');

    expect(res.status).toBe(404);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.headers['cache-control']).toBe('no-store');
    expect(res.body.error.code).toBe('QUOTE_NOT_FOUND');
  });

  it('returns 422 JSON validation error with no-store for invalid card query params', async () => {
    const res = await request(app).get(
      '/api/v1/quotes/daily/card.svg?theme=neon&lang=fr&reflection=maybe',
    );

    expect(res.status).toBe(422);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.headers['cache-control']).toBe('no-store');
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details.theme).toBeDefined();
    expect(res.body.error.details.lang).toBeDefined();
    expect(res.body.error.details.reflection).toBeDefined();
  });
});
