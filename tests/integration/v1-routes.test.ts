import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../../src/app.js';
import { DATASET_VERSION } from '../../src/config/constants.js';
import { MOODS } from '../../src/data/moods.js';
import {
  ALL_QUOTES,
  HADITH_QUOTES,
  QURAN_QUOTES,
  SCHOLAR_QUOTES,
} from '../../src/data/quotes/index.js';
import { ReadinessDataSchema } from '../../src/modules/health/health.schema.js';
import { MoodWithCountSchema } from '../../src/modules/moods/mood.schema.js';
import { QuoteSchema } from '../../src/modules/quotes/quote.schema.js';
import { StatsDataSchema } from '../../src/modules/stats/stats.schema.js';

describe('v1 HTTP Endpoints (Stage 4 Integration Verification)', () => {
  describe('GET /api/v1/health', () => {
    it('returns readiness payload with dataset counts and no-store cache header', async () => {
      const res = await request(app).get('/api/v1/health');

      expect(res.status).toBe(200);
      expect(res.headers['cache-control']).toBe('no-store');
      expect(res.body.meta).toBeNull();
      expect(ReadinessDataSchema.safeParse(res.body.data).success).toBe(true);
      expect(res.body.data.total_quotes).toBe(ALL_QUOTES.length);
      expect(res.body.data.total_moods).toBe(MOODS.length);
    });
  });

  describe('GET /api/v1/quotes', () => {
    it('returns paginated quotes with Option B meta.pagination', async () => {
      const res = await request(app).get('/api/v1/quotes?mood=anxious&limit=5&page=1');

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(5);
      expect(res.body.meta.dataset_version).toBe(DATASET_VERSION);
      expect(res.body.meta.pagination).toMatchObject({
        page: 1,
        limit: 5,
        has_prev: false,
      });
      for (const quote of res.body.data) {
        expect(QuoteSchema.safeParse(quote).success).toBe(true);
        expect(quote.moods).toContain('anxious');
      }
    });

    it('supports combined type, authenticity, and keyword search filters', async () => {
      const res = await request(app).get('/api/v1/quotes?type=quran&q=al-insyirah');

      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThanOrEqual(2);
      for (const quote of res.body.data) {
        expect(quote.type).toBe('quran');
      }
    });

    it('returns 422 VALIDATION_ERROR envelope for invalid query params', async () => {
      const res = await request(app).get('/api/v1/quotes?mood=invalid&limit=999');

      expect(res.status).toBe(422);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
      expect(res.body.error.details.mood).toBeDefined();
      expect(res.body.error.details.limit).toBeDefined();
    });
  });

  describe('GET /api/v1/quotes/random', () => {
    it('returns a valid random quote with no-store header and supports exclude', async () => {
      const res = await request(app).get('/api/v1/quotes/random?mood=grateful&exclude=q-017,q-018');

      expect(res.status).toBe(200);
      expect(res.headers['cache-control']).toBe('no-store');
      expect(QuoteSchema.safeParse(res.body.data).success).toBe(true);
      expect(res.body.data.moods).toContain('grateful');
      expect(['q-017', 'q-018']).not.toContain(res.body.data.id);
      expect(res.body.meta).toEqual({ dataset_version: DATASET_VERSION });
    });

    it('returns 404 QUOTE_NOT_FOUND for impossible filter combinations', async () => {
      const res = await request(app).get('/api/v1/quotes/random?type=quran&authenticity=sahih');

      expect(res.status).toBe(404);
      expect(res.body.error.code).toBe('QUOTE_NOT_FOUND');
    });
  });

  describe('GET /api/v1/quotes/daily', () => {
    it('returns the same deterministic quote for identical date and mood', async () => {
      const first = await request(app).get('/api/v1/quotes/daily?date=2026-12-11&mood=tired');
      const second = await request(app).get('/api/v1/quotes/daily?date=2026-12-11&mood=tired');

      expect(first.status).toBe(200);
      expect(second.status).toBe(200);
      expect(first.body.data.id).toBe(second.body.data.id);
      expect(first.body.data.moods).toContain('tired');
      expect(first.body.meta).toEqual({
        dataset_version: DATASET_VERSION,
        date: '2026-12-11',
      });
    });

    it('returns 422 VALIDATION_ERROR for impossible calendar date', async () => {
      const res = await request(app).get('/api/v1/quotes/daily?date=2026-02-30');

      expect(res.status).toBe(422);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
      expect(res.body.error.details.date).toBeDefined();
    });
  });

  describe('GET /api/v1/quotes/:id', () => {
    it('returns single quote for valid IDs across all categories', async () => {
      for (const id of ['q-001', 'h-001', 's-001']) {
        const res = await request(app).get(`/api/v1/quotes/${id}`);
        expect(res.status).toBe(200);
        expect(res.body.data.id).toBe(id);
        expect(QuoteSchema.safeParse(res.body.data).success).toBe(true);
      }
    });

    it('returns 404 QUOTE_NOT_FOUND for unknown quote ID', async () => {
      const res = await request(app).get('/api/v1/quotes/q-9999');

      expect(res.status).toBe(404);
      expect(res.body.error).toEqual({
        code: 'QUOTE_NOT_FOUND',
        message: "Quote with ID 'q-9999' was not found.",
        details: null,
      });
    });
  });

  describe('GET /api/v1/moods & GET /api/v1/moods/:slug/quotes', () => {
    it('lists all 11 moods with dynamic quote_count values', async () => {
      const res = await request(app).get('/api/v1/moods');

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(11);
      expect(res.body.meta).toEqual({ dataset_version: DATASET_VERSION });
      for (const mood of res.body.data) {
        expect(MoodWithCountSchema.safeParse(mood).success).toBe(true);
        expect(mood.quote_count).toBeGreaterThanOrEqual(12);
      }
    });

    it('returns paginated quotes for a valid mood slug including angry, lonely, confused, distracted, and empty', async () => {
      for (const slug of [
        'repentant',
        'angry',
        'lonely',
        'confused',
        'distracted',
        'empty',
      ] as const) {
        const res = await request(app).get(`/api/v1/moods/${slug}/quotes?limit=3`);

        expect(res.status).toBe(200);
        expect(res.body.data).toHaveLength(3);
        for (const quote of res.body.data) {
          expect(quote.moods).toContain(slug);
        }
      }
    });

    it('returns 422 VALIDATION_ERROR for an invalid mood slug', async () => {
      const res = await request(app).get('/api/v1/moods/unknown-mood/quotes');

      expect(res.status).toBe(422);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
      expect(res.body.error.details.slug).toBeDefined();
    });
  });

  describe('GET /api/v1/stats', () => {
    it('returns complete dataset statistics matching StatsDataSchema', async () => {
      const res = await request(app).get('/api/v1/stats');

      expect(res.status).toBe(200);
      expect(res.body.meta).toBeNull();
      expect(StatsDataSchema.safeParse(res.body.data).success).toBe(true);
      expect(res.body.data.total_quotes).toBe(ALL_QUOTES.length);
      expect(res.body.data.by_type).toEqual({
        quran: QURAN_QUOTES.length,
        hadith: HADITH_QUOTES.length,
        scholar: SCHOLAR_QUOTES.length,
      });
    });
  });
});
