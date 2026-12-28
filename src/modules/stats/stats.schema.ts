import { z } from '../../common/utils/zod.js';
import { MOOD_SLUGS } from '../moods/mood.schema.js';
import { AUTHENTICITY_LEVELS, QUOTE_TYPES } from '../quotes/quote.schema.js';

const countSchema = z.number().int().min(0);

export const StatsDataSchema = z
  .object({
    dataset_version: z.string().openapi({ example: '1.0.0' }),
    total_quotes: countSchema.openapi({ example: 111 }),
    total_moods: countSchema.openapi({ example: 10 }),
    by_type: z
      .object({
        [QUOTE_TYPES[0]]: countSchema,
        [QUOTE_TYPES[1]]: countSchema,
        [QUOTE_TYPES[2]]: countSchema,
      })
      .openapi({ example: { quran: 45, hadith: 37, scholar: 29 } }),
    by_authenticity: z
      .object({
        [AUTHENTICITY_LEVELS[0]]: countSchema,
        [AUTHENTICITY_LEVELS[1]]: countSchema,
        [AUTHENTICITY_LEVELS[2]]: countSchema,
        [AUTHENTICITY_LEVELS[3]]: countSchema,
      })
      .openapi({ example: { quran: 45, sahih: 34, hasan: 3, scholar_verified: 29 } }),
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
      })
      .openapi({
        example: {
          anxious: 42,
          heartbroken: 34,
          unmotivated: 29,
          grateful: 22,
          repentant: 36,
          tired: 25,
          angry: 13,
          lonely: 13,
          confused: 12,
          distracted: 16,
        },
      }),
  })
  .openapi('StatsData');

export type StatsData = z.infer<typeof StatsDataSchema>;
