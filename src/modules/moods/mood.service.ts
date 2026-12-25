import { AppError } from '../../common/errors/app-error.js';
import type { DatasetMeta } from '../../common/utils/api-response.js';
import { DATASET_VERSION } from '../../config/constants.js';
import { type IQuoteRepository, quoteRepository } from '../quotes/quote.repository.js';
import { type IMoodRepository, moodRepository } from './mood.repository.js';
import type { Mood, MoodSlug, MoodWithCount } from './mood.schema.js';

export interface ListMoodsResult {
  items: MoodWithCount[];
  meta: DatasetMeta;
}

export interface MoodService {
  listMoods(): ListMoodsResult;
  getMoodBySlug(slug: MoodSlug): Mood;
}

export function createMoodService(
  moodRepo: IMoodRepository = moodRepository,
  quoteRepo: IQuoteRepository = quoteRepository,
): MoodService {
  return {
    listMoods(): ListMoodsResult {
      const counts = new Map<MoodSlug, number>();

      for (const quote of quoteRepo.findAll()) {
        for (const moodSlug of quote.moods) {
          counts.set(moodSlug, (counts.get(moodSlug) ?? 0) + 1);
        }
      }

      const items: MoodWithCount[] = moodRepo.findAll().map((mood) => ({
        ...mood,
        quote_count: counts.get(mood.slug) ?? 0,
      }));

      return {
        items,
        meta: {
          dataset_version: DATASET_VERSION,
        },
      };
    },

    getMoodBySlug(slug: MoodSlug): Mood {
      const mood = moodRepo.findBySlug(slug);

      if (!mood) {
        throw new AppError({
          statusCode: 404,
          code: 'MOOD_NOT_FOUND',
          message: `Mood '${slug}' was not found.`,
        });
      }

      return mood;
    },
  };
}

export const moodService: MoodService = createMoodService();
