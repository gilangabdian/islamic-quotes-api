import { z } from '../../common/utils/zod.js';
import { DEFAULT_LIMIT, DEFAULT_PAGE, MAX_LIMIT } from '../../config/constants.js';
import { MOOD_SLUGS, MoodSlugSchema } from '../moods/mood.schema.js';

export const QUOTE_TYPES = ['quran', 'hadith', 'scholar'] as const;
export const AUTHENTICITY_LEVELS = ['quran', 'sahih', 'hasan', 'scholar_verified'] as const;
export const CARD_THEMES = [
  'cream',
  'matcha',
  'twilight',
  'emerald',
  'dark',
  'light',
  'clear',
  'ink',
  'paper',
] as const;
export const CARD_LANGS = ['en', 'id'] as const;

export const QuoteTypeSchema = z.enum(QUOTE_TYPES).openapi({
  description: 'Category of Islamic quote source',
  example: 'quran',
});

export const AuthenticitySchema = z.enum(AUTHENTICITY_LEVELS).openapi({
  description: 'Authenticity grading of the source',
  example: 'quran',
});

export const QuoteTranslationSchema = z
  .object({
    id: z
      .string()
      .trim()
      .min(1)
      .openapi({ example: 'Maka, sesungguhnya beserta kesulitan ada kemudahan.' }),
    en: z.string().trim().min(1).openapi({ example: 'For indeed, with hardship [will be] ease.' }),
  })
  .openapi('QuoteTranslation');

export const QuoteReflectionSchema = z
  .object({
    id: z.string().trim().min(1).openapi({
      example:
        'Kesulitanmu saat ini tidak datang sendirian; Allah sudah menyiapkan jalan keluar bersamanya.',
    }),
    en: z.string().trim().min(1).nullable().optional().openapi({
      example:
        'Your current hardship does not arrive alone; Allah has already paired ease right alongside it.',
    }),
  })
  .openapi('QuoteReflection');

export const QuoteSourceSchema = z
  .object({
    reference: z.string().trim().min(1).openapi({ example: 'QS. Al-Insyirah: 5' }),
    book: z.string().trim().min(1).openapi({ example: 'Al-Quran' }),
    chapter: z.string().trim().min(1).nullable().openapi({ example: 'Al-Insyirah' }),
    number: z.string().trim().min(1).nullable().openapi({ example: '5' }),
    narrator: z.string().trim().min(1).nullable().openapi({ example: null }),
    authenticity: AuthenticitySchema,
  })
  .openapi('QuoteSource');

export const QuoteVerificationSchema = z
  .object({
    status: z.literal('verified').openapi({ example: 'verified' }),
    reference_url: z.url().openapi({ example: 'https://quran.com/94/5' }),
    translation_source: z.object({
      id: z.string().trim().min(1).openapi({ example: 'Kemenag RI (2019)' }),
      en: z.string().trim().min(1).openapi({ example: 'Saheeh International' }),
    }),
  })
  .openapi('QuoteVerification');

export const QuoteSchema = z
  .object({
    id: z.string().trim().min(1).openapi({ example: 'q-001' }),
    type: QuoteTypeSchema,
    moods: z
      .array(MoodSlugSchema)
      .min(1)
      .openapi({ example: ['anxious', 'tired'] }),
    arabic: z.string().trim().min(1).nullable().openapi({ example: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا' }),
    transliteration: z
      .string()
      .trim()
      .min(1)
      .nullable()
      .openapi({ example: "Fa'inna ma‘al-‘usri yusrā(n)." }),
    translation: QuoteTranslationSchema,
    reflection: QuoteReflectionSchema,
    source: QuoteSourceSchema,
    verification: QuoteVerificationSchema,
  })
  .openapi('Quote');

function isValidCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

const MoodFilterQuerySchema = z.enum(MOOD_SLUGS).optional().openapi({
  description: 'Filter by canonical mood slug (e.g. anxious, grateful)',
});

const QuoteTypeFilterQuerySchema = z.enum(QUOTE_TYPES).optional().openapi({
  description: 'Filter by source category (quran, hadith, or scholar)',
});

const AuthenticityFilterQuerySchema = z.enum(AUTHENTICITY_LEVELS).optional().openapi({
  description:
    "Filter by source authenticity grade. Must match 'type' when both are set: 'quran' for quran, 'sahih' or 'hasan' for hadith, 'scholar_verified' for scholar. Leave unchecked/empty when filtering by 'type' alone.",
});

const BaseFilterQuerySchema = z.object({
  type: QuoteTypeFilterQuerySchema,
  authenticity: AuthenticityFilterQuerySchema,
  q: z
    .string()
    .trim()
    .min(1, 'Search query must not be empty')
    .max(100, 'Search query must be at most 100 characters')
    .optional()
    .openapi({ description: 'Case-insensitive keyword search (e.g. kemudahan)' }),
  page: z.coerce
    .number()
    .int('Page must be an integer')
    .min(1, 'Page must be at least 1')
    .default(DEFAULT_PAGE)
    .openapi({ description: `Page number (1-indexed, default: ${DEFAULT_PAGE})` }),
  limit: z.coerce
    .number()
    .int('Limit must be an integer')
    .min(1, 'Limit must be at least 1')
    .max(MAX_LIMIT, `Limit must be at most ${MAX_LIMIT}`)
    .default(DEFAULT_LIMIT)
    .openapi({ description: `Items per page (default: ${DEFAULT_LIMIT}, max ${MAX_LIMIT})` }),
});

export const ListQuotesQuerySchema = BaseFilterQuerySchema.extend({
  mood: MoodFilterQuerySchema,
});

export const ListQuotesByMoodQuerySchema = BaseFilterQuerySchema;

export const RandomQuoteQuerySchema = z.object({
  mood: MoodFilterQuerySchema,
  type: QuoteTypeFilterQuerySchema,
  authenticity: AuthenticityFilterQuerySchema,
  exclude: z
    .string()
    .optional()
    .transform((value): string[] => {
      if (!value) {
        return [];
      }

      const items = value
        .split(',')
        .map((id) => id.trim())
        .filter((id) => id.length > 0);

      return [...new Set(items)];
    })
    .openapi({
      type: 'string',
      description: 'Comma-separated quote IDs to exclude from random selection (e.g. q-001,q-002)',
    }),
});

export const DailyQuoteQuerySchema = z.object({
  mood: MoodFilterQuerySchema,
  date: z
    .string()
    .trim()
    .refine(isValidCalendarDate, 'Date must be a valid calendar date in YYYY-MM-DD format')
    .optional()
    .openapi({
      description: 'Target UTC date in YYYY-MM-DD format (e.g. 2026-12-26; defaults to today UTC)',
    }),
});

export const QuoteIdParamSchema = z.object({
  id: z.string().trim().min(1, 'Quote ID is required').openapi({
    description: 'Unique quote identifier',
    example: 'q-001',
  }),
});

export const CardThemeSchema = z.enum(CARD_THEMES).openapi({
  description:
    'Visual theme for the SVG quote card (default: cream; Cozy Lo-Fi: cream, matcha, twilight; Modern Clean: emerald, dark, light; Minimalist Editorial: clear, ink, paper)',
});

export const CardLangSchema = z.enum(CARD_LANGS).openapi({
  description: 'Display language for the SVG quote card (default: en)',
});

function createBooleanQuerySchema(defaultValue: boolean, description: string) {
  return z
    .enum(['true', 'false'])
    .optional()
    .transform((value): boolean => (value === undefined ? defaultValue : value === 'true'))
    .openapi({
      type: 'boolean',
      description,
    });
}

export const QuoteCardQuerySchema = z.object({
  theme: CardThemeSchema.default('cream'),
  lang: CardLangSchema.default('en'),
  reflection: createBooleanQuerySchema(
    true,
    'Include the short reflection beneath the quote (true or false, default: true)',
  ),
  arabic: createBooleanQuerySchema(
    false,
    'Include the original Arabic script above the translation (true or false, default: false)',
  ),
  badge: z
    .enum(['true', 'false'])
    .optional()
    .transform((value): boolean | undefined => (value === undefined ? undefined : value === 'true'))
    .openapi({
      type: 'boolean',
      description:
        'Show or hide the mood badge on the SVG card (true or false; defaults to true on cozy/modern themes and false on minimalist themes clear, ink, paper)',
    }),
});

export const DailyQuoteCardQuerySchema = DailyQuoteQuerySchema.extend(QuoteCardQuerySchema.shape);

export const RandomQuoteCardQuerySchema = RandomQuoteQuerySchema.extend(QuoteCardQuerySchema.shape);

export type QuoteType = z.infer<typeof QuoteTypeSchema>;
export type Authenticity = z.infer<typeof AuthenticitySchema>;
export type CardTheme = z.infer<typeof CardThemeSchema>;
export type CardLang = z.infer<typeof CardLangSchema>;
export type Quote = z.infer<typeof QuoteSchema>;
export type ListQuotesQuery = z.infer<typeof ListQuotesQuerySchema>;
export type ListQuotesByMoodQuery = z.infer<typeof ListQuotesByMoodQuerySchema>;
export type RandomQuoteQuery = z.infer<typeof RandomQuoteQuerySchema>;
export type DailyQuoteQuery = z.infer<typeof DailyQuoteQuerySchema>;
export type QuoteIdParam = z.infer<typeof QuoteIdParamSchema>;
export type QuoteCardQuery = z.infer<typeof QuoteCardQuerySchema>;
export type DailyQuoteCardQuery = z.infer<typeof DailyQuoteCardQuerySchema>;
export type RandomQuoteCardQuery = z.infer<typeof RandomQuoteCardQuerySchema>;
