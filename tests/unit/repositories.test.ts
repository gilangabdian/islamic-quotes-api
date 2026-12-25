import { describe, expect, it } from 'vitest';
import { MOODS } from '../../src/data/moods.js';
import { ALL_QUOTES } from '../../src/data/quotes/index.js';
import { StaticMoodRepository, moodRepository } from '../../src/modules/moods/mood.repository.js';
import {
  StaticQuoteRepository,
  quoteRepository,
} from '../../src/modules/quotes/quote.repository.js';

describe('Static Repositories (O(1) Lookup & DI)', () => {
  describe('StaticMoodRepository', () => {
    it('returns all registered moods and resolves valid slugs in O(1)', () => {
      expect(moodRepository.findAll()).toHaveLength(MOODS.length);

      const anxious = moodRepository.findBySlug('anxious');
      expect(anxious?.label).toEqual({ id: 'Cemas', en: 'Anxious' });
    });

    it('supports injecting a custom mood subset for isolated unit testing', () => {
      const subset = MOODS.slice(0, 2);
      const customRepo = new StaticMoodRepository(subset);

      expect(customRepo.findAll()).toHaveLength(2);
      expect(customRepo.findBySlug('anxious')).toBeDefined();
      expect(customRepo.findBySlug('tired')).toBeUndefined();
    });
  });

  describe('StaticQuoteRepository', () => {
    it('returns all verified quotes and finds quotes by ID across all prefixes', () => {
      expect(quoteRepository.findAll()).toHaveLength(ALL_QUOTES.length);

      expect(quoteRepository.findById('q-001')?.type).toBe('quran');
      expect(quoteRepository.findById('h-001')?.type).toBe('hadith');
      expect(quoteRepository.findById('s-001')?.type).toBe('scholar');
      expect(quoteRepository.findById('q-999')).toBeUndefined();
    });

    it('supports injecting a custom quote array for isolated service tests', () => {
      const firstTwo = ALL_QUOTES.slice(0, 2);
      const customRepo = new StaticQuoteRepository(firstTwo);

      expect(customRepo.findAll()).toHaveLength(2);
      expect(customRepo.findById('q-001')).toBeDefined();
      expect(customRepo.findById('h-001')).toBeUndefined();
    });
  });
});
