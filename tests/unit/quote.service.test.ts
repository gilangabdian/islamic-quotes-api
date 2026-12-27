import { describe, expect, it } from 'vitest';
import { AppError } from '../../src/common/errors/app-error.js';
import { DATASET_VERSION } from '../../src/config/constants.js';
import { ALL_QUOTES } from '../../src/data/quotes/index.js';
import { StaticQuoteRepository } from '../../src/modules/quotes/quote.repository.js';
import { createQuoteService, quoteService } from '../../src/modules/quotes/quote.service.js';

describe('QuoteService (Pure Business Logic)', () => {
  describe('listQuotes', () => {
    it('paginates all quotes with accurate pagination metadata', () => {
      const result = quoteService.listQuotes({ page: 1, limit: 10 });

      expect(result.items).toHaveLength(10);
      expect(result.meta).toEqual({
        dataset_version: DATASET_VERSION,
        pagination: {
          page: 1,
          limit: 10,
          total: ALL_QUOTES.length,
          total_pages: Math.ceil(ALL_QUOTES.length / 10),
          has_next: true,
          has_prev: false,
        },
      });
    });

    it('combines mood, type, and authenticity filters accurately', () => {
      const result = quoteService.listQuotes({
        mood: 'repentant',
        type: 'hadith',
        authenticity: 'sahih',
        page: 1,
        limit: 50,
      });

      expect(result.items.length).toBeGreaterThan(0);
      for (const item of result.items) {
        expect(item.moods).toContain('repentant');
        expect(item.type).toBe('hadith');
        expect(item.source.authenticity).toBe('sahih');
      }
    });

    it('supports case-insensitive keyword search across translations, reflections, and sources', () => {
      const byReference = quoteService.listQuotes({ q: 'AL-INSYIRAH', page: 1, limit: 20 });
      expect(byReference.items.some((q) => q.id === 'q-001')).toBe(true);

      const bySource = quoteService.listQuotes({ q: 'sahih al-bukhari', page: 1, limit: 20 });
      expect(bySource.items.length).toBeGreaterThan(0);
      expect(bySource.items.every((q) => q.type === 'hadith')).toBe(true);
    });

    it('returns empty items with consistent metadata when page exceeds total_pages', () => {
      const result = quoteService.listQuotes({ page: 99, limit: 10 });

      expect(result.items).toEqual([]);
      expect(result.meta.pagination.total).toBe(ALL_QUOTES.length);
      expect(result.meta.pagination.has_next).toBe(false);
      expect(result.meta.pagination.has_prev).toBe(true);
    });
  });

  describe('getQuoteById', () => {
    it('returns matching quote with dataset_version meta', () => {
      const result = quoteService.getQuoteById('q-001');

      expect(result.item.id).toBe('q-001');
      expect(result.meta).toEqual({ dataset_version: DATASET_VERSION });
    });

    it('throws 404 QUOTE_NOT_FOUND when quote ID does not exist', () => {
      expect(() => quoteService.getQuoteById('q-999')).toThrowError(AppError);

      try {
        quoteService.getQuoteById('q-999');
      } catch (err) {
        expect(err).toBeInstanceOf(AppError);
        const appErr = err as AppError;
        expect(appErr.statusCode).toBe(404);
        expect(appErr.code).toBe('QUOTE_NOT_FOUND');
      }
    });
  });

  describe('getRandomQuote', () => {
    it('avoids excluded IDs when non-excluded candidates exist', () => {
      const miniRepo = new StaticQuoteRepository(ALL_QUOTES.slice(0, 2));
      const service = createQuoteService(miniRepo, () => 0);

      const firstId = ALL_QUOTES[0]!.id;
      const secondId = ALL_QUOTES[1]!.id;

      const result = service.getRandomQuote({ exclude: [firstId] });
      expect(result.item.id).toBe(secondId);
    });

    it('falls back safely to the filtered pool when every quote is excluded', () => {
      const miniRepo = new StaticQuoteRepository(ALL_QUOTES.slice(0, 2));
      const service = createQuoteService(miniRepo, () => 0);

      const allIds = ALL_QUOTES.slice(0, 2).map((q) => q.id);
      const result = service.getRandomQuote({ exclude: allIds });

      expect(allIds).toContain(result.item.id);
    });

    it('throws 404 QUOTE_NOT_FOUND when no quote matches impossible filter combination', () => {
      expect(() =>
        quoteService.getRandomQuote({
          type: 'quran',
          authenticity: 'sahih',
          exclude: [],
        }),
      ).toThrowError(AppError);
    });
  });

  describe('getDailyQuote', () => {
    it('returns the exact same quote deterministically for the same date and mood', () => {
      const first = quoteService.getDailyQuote({ date: '2026-12-10', mood: 'anxious' });
      const second = quoteService.getDailyQuote({ date: '2026-12-10', mood: 'anxious' });

      expect(first.item.id).toBe(second.item.id);
      expect(first.item.moods).toContain('anxious');
      expect(first.meta).toEqual({
        dataset_version: DATASET_VERSION,
        date: '2026-12-10',
      });
    });

    it('rotates quotes across multiple different dates', () => {
      const pickedIds = new Set<string>();
      for (let day = 1; day <= 15; day += 1) {
        const dateStr = `2026-12-${String(day).padStart(2, '0')}`;
        pickedIds.add(quoteService.getDailyQuote({ date: dateStr }).item.id);
      }

      expect(pickedIds.size).toBeGreaterThan(5);
    });

    it('defaults to today UTC date when date param is omitted', () => {
      const todayUtc = new Date().toISOString().slice(0, 10);
      const result = quoteService.getDailyQuote({});

      expect(result.meta.date).toBe(todayUtc);
      expect(result.item).toBeDefined();
    });

    it('throws 404 QUOTE_NOT_FOUND when repository has no quotes', () => {
      const emptyService = createQuoteService(new StaticQuoteRepository([]));

      expect(() => emptyService.getDailyQuote({ date: '2026-12-10' })).toThrowError(AppError);
    });
  });
});
