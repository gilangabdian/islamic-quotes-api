import { z } from '../../common/utils/zod';
import { MOOD_SLUGS } from '../moods/mood.schema';
import { AUTHENTICITY_LEVELS, QUOTE_TYPES } from '../quotes/quote.schema';

const countSchema = z.number().int().min(0);

export const StatsDataSchema = z
  .object({
    dataset_version: z.string().openapi({ example: '1.0.0' }),
    total_quotes: countSchema.openapi({ example: 60 }),
    total_moods: countSchema.openapi({ example: 6 }),
    by_type: z
      .object({
        [QUOTE_TYPES[0]]: countSchema,
        [QUOTE_TYPES[1]]: countSchema,
        [QUOTE_TYPES[2]]: countSchema,
      })
      .openapi({ example: { quran: 24, hadith: 20, scholar: 16 } }),
    by_authenticity: z
      .object({
        [AUTHENTICITY_LEVELS[0]]: countSchema,
        [AUTHENTICITY_LEVELS[1]]: countSchema,
        [AUTHENTICITY_LEVELS[2]]: countSchema,
        [AUTHENTICITY_LEVELS[3]]: countSchema,
      })
      .openapi({ example: { quran: 24, sahih: 16, hasan: 4, scholar_verified: 16 } }),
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
          anxious: 12,
          heartbroken: 10,
          unmotivated: 10,
          grateful: 10,
          repentant: 9,
          tired: 9,
        },
      }),
  })
  .openapi('StatsData');

export type StatsData = z.infer<typeof StatsDataSchema>;
