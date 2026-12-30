import { z } from '../../common/utils/zod.js';
import { MOOD_SLUGS } from '../moods/mood.schema.js';
import { AUTHENTICITY_LEVELS, QUOTE_TYPES } from '../quotes/quote.schema.js';

const countSchema = z.number().int().min(0);

export const StatsDataSchema = z
  .object({
    dataset_version: z.string().openapi({ example: '1.0.0' }),
    total_quotes: countSchema.openapi({ example: 130 }),
    total_moods: countSchema.openapi({ example: 11 }),
    by_type: z
      .object({
        [QUOTE_TYPES[0]]: countSchema,
        [QUOTE_TYPES[1]]: countSchema,
        [QUOTE_TYPES[2]]: countSchema,
      })
      .openapi({ example: { quran: 53, hadith: 44, scholar: 33 } }),
    by_authenticity: z
      .object({
        [AUTHENTICITY_LEVELS[0]]: countSchema,
        [AUTHENTICITY_LEVELS[1]]: countSchema,
        [AUTHENTICITY_LEVELS[2]]: countSchema,
        [AUTHENTICITY_LEVELS[3]]: countSchema,
      })
      .openapi({ example: { quran: 53, sahih: 39, hasan: 5, scholar_verified: 33 } }),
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
        [MOOD_SLUGS[9]]: countSchema,
        [MOOD_SLUGS[10]]: countSchema,
      })
      .openapi({
        example: {
          anxious: 54,
          heartbroken: 46,
          unmotivated: 31,
          grateful: 26,
          repentant: 39,
          tired: 27,
          angry: 14,
          lonely: 16,
          confused: 20,
          distracted: 16,
          empty: 15,
        },
      }),
  })
  .openapi('StatsData');

export type StatsData = z.infer<typeof StatsDataSchema>;
