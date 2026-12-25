import { describe, expect, it } from 'vitest';
import { AppError } from '../../src/common/errors/app-error.js';
import { DATASET_VERSION } from '../../src/config/constants.js';
import {
  ALL_QUOTES,
  HADITH_QUOTES,
  QURAN_QUOTES,
  SCHOLAR_QUOTES,
} from '../../src/data/quotes/index.js';
import { StaticMoodRepository } from '../../src/modules/moods/mood.repository.js';
import { MOOD_SLUGS } from '../../src/modules/moods/mood.schema.js';
import { createMoodService, moodService } from '../../src/modules/moods/mood.service.js';
import { StaticQuoteRepository } from '../../src/modules/quotes/quote.repository.js';
import { StatsDataSchema } from '../../src/modules/stats/stats.schema.js';
import { createStatsService, statsService } from '../../src/modules/stats/stats.service.js';

describe('MoodService & StatsService (Pure Business Logic)', () => {
  describe('MoodService', () => {
    it('lists all moods with dynamically computed quote_count values', () => {
      const result = moodService.listMoods();

      expect(result.meta).toEqual({ dataset_version: DATASET_VERSION });
      expect(result.items).toHaveLength(MOOD_SLUGS.length);

      for (const mood of result.items) {
        const expectedCount = ALL_QUOTES.filter((q) => q.moods.includes(mood.slug)).length;
        expect(mood.quote_count).toBe(expectedCount);
        expect(mood.quote_count).toBeGreaterThanOrEqual(8);
      }
    });

    it('returns matching mood by slug and throws 404 MOOD_NOT_FOUND when missing', () => {
      expect(moodService.getMoodBySlug('grateful').label.id).toBe('Bersyukur');

      const emptyMoodService = createMoodService(
        new StaticMoodRepository([]),
        new StaticQuoteRepository([]),
      );

      expect(() => emptyMoodService.getMoodBySlug('anxious')).toThrowError(AppError);

      try {
        emptyMoodService.getMoodBySlug('anxious');
      } catch (err) {
        expect(err).toBeInstanceOf(AppError);
        const appErr = err as AppError;
        expect(appErr.statusCode).toBe(404);
        expect(appErr.code).toBe('MOOD_NOT_FOUND');
      }
    });
  });

  describe('StatsService', () => {
    it('computes accurate dataset stats matching StatsDataSchema', () => {
      const stats = statsService.getStats();

      expect(StatsDataSchema.safeParse(stats).success).toBe(true);
      expect(stats.dataset_version).toBe(DATASET_VERSION);
      expect(stats.total_quotes).toBe(ALL_QUOTES.length);
      expect(stats.total_moods).toBe(MOOD_SLUGS.length);
      expect(stats.by_type).toEqual({
        quran: QURAN_QUOTES.length,
        hadith: HADITH_QUOTES.length,
        scholar: SCHOLAR_QUOTES.length,
      });
      expect(
        stats.by_authenticity.quran +
          stats.by_authenticity.sahih +
          stats.by_authenticity.hasan +
          stats.by_authenticity.scholar_verified,
      ).toBe(ALL_QUOTES.length);
    });

    it('initializes all breakdown counters to zero on empty repositories', () => {
      const emptyStatsService = createStatsService(
        new StaticQuoteRepository([]),
        new StaticMoodRepository([]),
      );
      const stats = emptyStatsService.getStats();

      expect(StatsDataSchema.safeParse(stats).success).toBe(true);
      expect(stats.total_quotes).toBe(0);
      expect(stats.total_moods).toBe(0);
      expect(stats.by_type).toEqual({ quran: 0, hadith: 0, scholar: 0 });
    });
  });
});
