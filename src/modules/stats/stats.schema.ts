import { z } from '../../common/utils/zod.js';
import { MOOD_SLUGS } from '../moods/mood.schema.js';
import { AUTHENTICITY_LEVELS, QUOTE_TYPES } from '../quotes/quote.schema.js';

const countSchema = z.number().int().min(0);

export const StatsDataSchema = z
  .object({
    dataset_version: z.string().openapi({ example: '1.0.0' }),
    total_quotes: countSchema.openapi({ example: 100 }),
    total_moods: countSchema.openapi({ example: 9 }),
    by_type: z
      .object({
        [QUOTE_TYPES[0]]: countSchema,
        [QUOTE_TYPES[1]]: countSchema,
        [QUOTE_TYPES[2]]: countSchema,
      })
      .openapi({ example: { quran: 40, hadith: 34, scholar: 26 } }),
    by_authenticity: z
      .object({
        [AUTHENTICITY_LEVELS[0]]: countSchema,
        [AUTHENTICITY_LEVELS[1]]: countSchema,
        [AUTHENTICITY_LEVELS[2]]: countSchema,
        [AUTHENTICITY_LEVELS[3]]: countSchema,
      })
      .openapi({ example: { quran: 40, sahih: 32, hasan: 2, scholar_verified: 26 } }),
    by_mood: z
      .object({
        [MOOD_SLUGS[0]]: countSchema,
        [MOOD_SLUGS[1]]: countSchema,
        [MOOD_SLUGS[2]]: countSchema,
        [MOOD_SLUGS[3]]: countSchema,
        [MOOD_SLUGS[4]]: countSchema,
        [MOOD_SLUGS[5]]: countSchema,
        [MOOD_SLUGS[6]]: countSchema,
        [MOOD_SLUGS[7]]: countSchema,
        [MOOD_SLUGS[8]]: countSchema,
      })
      .openapi({
        example: {
          anxious: 42,
          heartbroken: 33,
          unmotivated: 26,
          grateful: 18,
          repentant: 29,
          tired: 24,
          angry: 13,
          lonely: 13,
          confused: 12,
        },
      }),
  })
  .openapi('StatsData');

export type StatsData = z.infer<typeof StatsDataSchema>;
