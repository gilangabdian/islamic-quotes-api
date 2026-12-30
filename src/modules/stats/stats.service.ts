import { DATASET_VERSION } from '../../config/constants.js';
import { type IMoodRepository, moodRepository } from '../moods/mood.repository.js';
import { type MoodSlug } from '../moods/mood.schema.js';
import { type IQuoteRepository, quoteRepository } from '../quotes/quote.repository.js';
import type { Authenticity, QuoteType } from '../quotes/quote.schema.js';
import type { StatsData } from './stats.schema.js';

export interface StatsService {
  getStats(): StatsData;
}

export function createStatsService(
  quoteRepo: IQuoteRepository = quoteRepository,
  moodRepo: IMoodRepository = moodRepository,
): StatsService {
  return {
    getStats(): StatsData {
      const quotes = quoteRepo.findAll();
      const moods = moodRepo.findAll();

      const byType: Record<QuoteType, number> = {
        quran: 0,
        hadith: 0,
        scholar: 0,
      };

      const byAuthenticity: Record<Authenticity, number> = {
        quran: 0,
        sahih: 0,
        hasan: 0,
        scholar_verified: 0,
      };

      const byMood: Record<MoodSlug, number> = {
        anxious: 0,
        heartbroken: 0,
        unmotivated: 0,
        grateful: 0,
        repentant: 0,
        tired: 0,
        angry: 0,
        lonely: 0,
        confused: 0,
        distracted: 0,
        empty: 0,
      };

      for (const quote of quotes) {
        byType[quote.type] += 1;
        byAuthenticity[quote.source.authenticity] += 1;
        for (const slug of quote.moods) {
          byMood[slug] += 1;
        }
      }

      return {
        dataset_version: DATASET_VERSION,
        total_quotes: quotes.length,
        total_moods: moods.length,
        by_type: byType,
        by_authenticity: byAuthenticity,
        by_mood: byMood,
      };
    },
  };
}

export const statsService: StatsService = createStatsService();
