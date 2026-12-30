import request, { type Response } from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../../src/app.js';
import { CACHE_CONTROL } from '../../src/config/constants.js';
import { CARD_THEMES } from '../../src/modules/quotes/quote.schema.js';

function getSvgBody(res: Response): string {
  return Buffer.isBuffer(res.body) ? res.body.toString('utf8') : res.text;
}

describe('Dynamic SVG Quote Cards (/api/v1/quotes/*/card.svg)', () => {
  it('GET /api/v1/quotes/daily/card.svg defaults to cozy printed-art cream theme and stays deterministic', async () => {
    const first = await request(app).get(
      '/api/v1/quotes/daily/card.svg?date=2026-12-13&mood=grateful&lang=id',
    );
    const second = await request(app).get(
      '/api/v1/quotes/daily/card.svg?date=2026-12-13&mood=grateful&lang=id',
    );
    const differentDay = await request(app).get(
      '/api/v1/quotes/daily/card.svg?date=2026-12-14&mood=grateful&lang=id',
    );

    const firstSvg = getSvgBody(first);
    const secondSvg = getSvgBody(second);
    const differentDaySvg = getSvgBody(differentDay);

    expect(first.status).toBe(200);
    expect(first.headers['content-type']).toMatch(/image\/svg\+xml/);
    expect(first.headers['cross-origin-resource-policy']).toBe('cross-origin');
    expect(first.headers['cache-control']).toBe(CACHE_CONTROL.DAILY);
    expect(firstSvg).toBe(secondSvg);
    expect(firstSvg).not.toBe(differentDaySvg);
    expect(firstSvg).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
    expect(firstSvg).toContain('#F8F5EE');
    expect(firstSvg).toContain('filter="url(#paper-grain)"');
    expect(firstSvg).toContain('>islamic quotes api</text>');
  });

  it('GET /api/v1/quotes/random/card.svg supports filters, exclude, Mood-First pill, and no-store caching', async () => {
    const res = await request(app).get(
      '/api/v1/quotes/random/card.svg?mood=anxious&type=quran&authenticity=quran&exclude=q-001&theme=matcha&reflection=false',
    );
    const svg = getSvgBody(res);

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/image\/svg\+xml/);
    expect(res.headers['cross-origin-resource-policy']).toBe('cross-origin');
    expect(res.headers['cache-control']).toBe(CACHE_CONTROL.NO_STORE);
    expect(svg).toContain('#F4F8EE');
    expect(svg).toContain('✦  Anxious');
    expect(svg).not.toContain('QS. AL-INSYIRAH: 5');
    expect(svg).not.toContain('Al-Qur&#39;an');

    // Repeated random calls with mood=anxious must always keep the Anxious badge consistent
    for (let i = 0; i < 10; i++) {
      const repeated = await request(app).get(
        '/api/v1/quotes/random/card.svg?mood=anxious&theme=twilight&lang=en',
      );
      expect(repeated.status).toBe(200);
      expect(getSvgBody(repeated)).toContain('✦  Anxious');
    }
  });

  it('GET /api/v1/quotes/:id/card.svg renders all 9 themes, badge overrides, and all 3 quote categories completely', async () => {
    const minimalThemes = new Set(['clear', 'ink', 'paper']);

    for (const theme of CARD_THEMES) {
      const res = await request(app).get(
        `/api/v1/quotes/q-004/card.svg?theme=${theme}&lang=id&arabic=true`,
      );
      const svg = getSvgBody(res);

      expect(res.status).toBe(200);
      expect(res.headers['content-type']).toMatch(/image\/svg\+xml/);
      expect(res.headers['cross-origin-resource-policy']).toBe('cross-origin');
      expect(res.headers['cache-control']).toBe(CACHE_CONTROL.STABLE);
      expect(svg).not.toContain('…');
      expect(svg).toContain('>islamic quotes api</text>');

      if (minimalThemes.has(theme)) {
        expect(svg).not.toContain('✦  Cemas');
        expect(svg).toContain('text-anchor="end" direction="rtl" unicode-bidi="isolate"');
        expect(svg).toContain('[QS. At-Talaq: 3]');
      } else {
        expect(svg).toContain('✦  Cemas');
        expect(svg).toContain('text-anchor="middle" direction="rtl" unicode-bidi="isolate"');
        expect(svg).not.toContain('text-anchor="end" direction="rtl"');
      }
    }

    // Explicit badge override across themes
    const creamNoBadge = await request(app).get(
      '/api/v1/quotes/q-047/card.svg?theme=cream&lang=en&badge=false',
    );
    expect(creamNoBadge.status).toBe(200);
    expect(getSvgBody(creamNoBadge)).not.toContain('✦  Anxious');

    const clearWithBadge = await request(app).get(
      '/api/v1/quotes/q-047/card.svg?theme=clear&lang=en&badge=true&arabic=true&reflection=false',
    );
    const clearSvg = getSvgBody(clearWithBadge);
    expect(clearWithBadge.status).toBe(200);
    expect(clearSvg).toContain('✦  Anxious');
    expect(clearSvg).toContain('[QS. Al-Anfal: 30]');

    for (const [id, expectedRef] of [
      ['q-025', 'QS. LUQMAN: 12'],
      ['h-019', 'HR. BUKHARI NO. 6446 · SAHIH'],
      ['s-014', 'IMAM AL-GHAZALI — IHYA&#39; ULUM AL-DIN'],
    ] as const) {
      const res = await request(app).get(`/api/v1/quotes/${id}/card.svg?theme=twilight&lang=en`);
      const svg = getSvgBody(res);
      expect(res.status).toBe(200);
      expect(svg).toContain(expectedRef);
      expect(svg).toContain('#1B2642');
      expect(svg).not.toContain('#0F172D');
    }
  });

  it('renders audited primary mood badge, minimalist showcase cards, and respects reflection=false', async () => {
    const yunusRes = await request(app).get(
      '/api/v1/quotes/q-027/card.svg?theme=cream&lang=id&arabic=true',
    );
    const yunusSvg = getSvgBody(yunusRes);
    expect(yunusRes.status).toBe(200);
    expect(yunusSvg).toContain('✦  Ingin Taubat');
    expect(yunusSvg).not.toContain('✦  Cemas');
    expect(yunusSvg).toContain('Di ruang paling sempit dan gelap sekalipun');

    const baqarahRes = await request(app).get(
      '/api/v1/quotes/q-018/card.svg?theme=matcha&lang=en&arabic=true&reflection=false',
    );
    const baqarahSvg = getSvgBody(baqarahRes);
    expect(baqarahRes.status).toBe(200);
    expect(baqarahSvg).toContain('✦  Grateful');
    expect(baqarahSvg).not.toContain('Pause and reflect');

    const clearShowcase = await request(app).get(
      '/api/v1/quotes/q-047/card.svg?theme=clear&lang=en&arabic=true&reflection=false',
    );
    const clearShowcaseSvg = getSvgBody(clearShowcase);
    expect(clearShowcase.status).toBe(200);
    expect(clearShowcaseSvg).toContain('#F7F7F7');
    expect(clearShowcaseSvg).toContain('[QS. Al-Anfal: 30]');
    expect(clearShowcaseSvg).not.toContain('✦  Anxious');

    const inkShowcase = await request(app).get(
      '/api/v1/quotes/q-041/card.svg?theme=ink&lang=en&arabic=true&reflection=false',
    );
    const inkShowcaseSvg = getSvgBody(inkShowcase);
    expect(inkShowcase.status).toBe(200);
    expect(inkShowcaseSvg).toContain('#121417');
    expect(inkShowcaseSvg).toContain('[QS. At-Takasur: 1]');
    expect(inkShowcaseSvg).toContain('Competition in [worldly] increase diverts you');

    const paperShowcase = await request(app).get(
      '/api/v1/quotes/h-042/card.svg?theme=paper&lang=id&arabic=true&reflection=true',
    );
    const paperShowcaseSvg = getSvgBody(paperShowcase);
    expect(paperShowcase.status).toBe(200);
    expect(paperShowcaseSvg).toContain('filter="url(#paper-grain)"');
    expect(paperShowcaseSvg).toContain('[HR. Bukhari No. 6463 · Shahih]');
    expect(paperShowcaseSvg).toContain('rahmat-Nya');
  });

  it('returns 404 JSON error with no-store for unknown quote ID or impossible random filter combo', async () => {
    const missingId = await request(app).get('/api/v1/quotes/q-9999/card.svg');
    expect(missingId.status).toBe(404);
    expect(missingId.headers['content-type']).toMatch(/application\/json/);
    expect(missingId.headers['cache-control']).toBe('no-store');
    expect(missingId.body.error.code).toBe('QUOTE_NOT_FOUND');

    const impossibleFilter = await request(app).get(
      '/api/v1/quotes/random/card.svg?type=quran&authenticity=sahih',
    );
    expect(impossibleFilter.status).toBe(404);
    expect(impossibleFilter.headers['content-type']).toMatch(/application\/json/);
    expect(impossibleFilter.headers['cache-control']).toBe('no-store');
    expect(impossibleFilter.body.error.code).toBe('QUOTE_NOT_FOUND');
  });

  it('returns 422 JSON validation error with no-store for invalid card options or impossible date', async () => {
    const badOptions = await request(app).get(
      '/api/v1/quotes/daily/card.svg?theme=neon&lang=fr&reflection=maybe&arabic=yes&badge=nope&mood=invalid&date=2026-02-30',
    );

    expect(badOptions.status).toBe(422);
    expect(badOptions.headers['content-type']).toMatch(/application\/json/);
    expect(badOptions.headers['cache-control']).toBe('no-store');
    expect(badOptions.body.error.code).toBe('VALIDATION_ERROR');
    expect(badOptions.body.error.details.theme).toBeDefined();
    expect(badOptions.body.error.details.lang).toBeDefined();
    expect(badOptions.body.error.details.reflection).toBeDefined();
    expect(badOptions.body.error.details.arabic).toBeDefined();
    expect(badOptions.body.error.details.badge).toBeDefined();
    expect(badOptions.body.error.details.mood).toBeDefined();
    expect(badOptions.body.error.details.date).toBeDefined();
  });
});
