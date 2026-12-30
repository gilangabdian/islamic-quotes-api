import { z } from '../../common/utils/zod.js';

export const MOOD_SLUGS = [
  'anxious',
  'heartbroken',
  'unmotivated',
  'grateful',
  'repentant',
  'tired',
  'angry',
  'lonely',
  'confused',
  'distracted',
  'empty',
] as const;

export const MoodSlugSchema = z.enum(MOOD_SLUGS).openapi({
  description: 'Canonical mood identifier',
  example: 'anxious',
});

export const BilingualTextSchema = z
  .object({
    id: z.string().trim().min(1).openapi({ example: 'Cemas' }),
    en: z.string().trim().min(1).openapi({ example: 'Anxious' }),
  })
  .openapi('BilingualText');

export const MoodSchema = z
  .object({
    slug: MoodSlugSchema,
    label: BilingualTextSchema,
    description: z.object({
      id: z
        .string()
        .trim()
        .min(1)
        .openapi({ example: 'Saat hati gelisah, khawatir, atau overthinking.' }),
      en: z
        .string()
        .trim()
        .min(1)
        .openapi({ example: 'When feeling worried, restless, or overwhelmed.' }),
    }),
  })
  .openapi('Mood');

export const MoodWithCountSchema = MoodSchema.extend({
  quote_count: z.number().int().min(0).openapi({ example: 54 }),
}).openapi('MoodWithCount');

export const MoodSlugParamSchema = z.object({
  slug: MoodSlugSchema,
});

export type MoodSlug = z.infer<typeof MoodSlugSchema>;
export type BilingualText = z.infer<typeof BilingualTextSchema>;
export type Mood = z.infer<typeof MoodSchema>;
export type MoodWithCount = z.infer<typeof MoodWithCountSchema>;
export type MoodSlugParam = z.infer<typeof MoodSlugParamSchema>;
