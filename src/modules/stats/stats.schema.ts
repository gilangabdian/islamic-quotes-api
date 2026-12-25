import { z } from '../../common/utils/zod.js';
import { MOOD_SLUGS } from '../moods/mood.schema.js';
import { AUTHENTICITY_LEVELS, QUOTE_TYPES } from '../quotes/quote.schema.js';

const countSchema = z.number().int().min(0);

export const StatsDataSchema = z
  .object({
    dataset_version: z.string().openapi({ example: '1.0.0' }),
    total_quotes: countSchema.openapi({ example: 72 }),
    total_moods: countSchema.openapi({ example: 6 }),
    by_type: z
      .object({
        [QUOTE_TYPES[0]]: countSchema,
        [QUOTE_TYPES[1]]: countSchema,
        [QUOTE_TYPES[2]]: countSchema,
      })
      .openapi({ example: { quran: 30, hadith: 24, scholar: 18 } }),
    by_authenticity: z
      .object({
        [AUTHENTICITY_LEVELS[0]]: countSchema,
        [AUTHENTICITY_LEVELS[1]]: countSchema,
        [AUTHENTICITY_LEVELS[2]]: countSchema,
        [AUTHENTICITY_LEVELS[3]]: countSchema,
      })
      .openapi({ example: { quran: 30, sahih: 23, hasan: 1, scholar_verified: 18 } }),
    by_mood: z
      .object({
        [MOOD_SLUGS[0]]: countSchema,
        [MOOD_SLUGS[1]]: countSchema,
        [MOOD_SLUGS[2]]: countSchema,
        [MOOD_SLUGS[3]]: countSchema,
        [MOOD_SLUGS[4]]: countSchema,
        [MOOD_SLUGS[5]]: countSchema,
      })
      .openapi({
        example: {
          anxious: 32,
          heartbroken: 28,
          unmotivated: 23,
          grateful: 18,
          repentant: 21,
          tired: 21,
        },
      }),
  })
  .openapi('StatsData');

export type StatsData = z.infer<typeof StatsDataSchema>;
