import { OpenApiGeneratorV31, OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { describe, expect, it } from 'vitest';
import {
  DailyMetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  createSuccessResponseSchema,
} from '../../src/common/schemas/envelope.schema.js';
import { buildPaginationMeta } from '../../src/common/utils/api-response.js';
import { LivenessDataSchema, ReadinessDataSchema } from '../../src/modules/health/health.schema.js';
import { MoodWithCountSchema } from '../../src/modules/moods/mood.schema.js';
import {
  DailyQuoteQuerySchema,
  ListQuotesQuerySchema,
  QuoteSchema,
  RandomQuoteQuerySchema,
} from '../../src/modules/quotes/quote.schema.js';
import { StatsDataSchema } from '../../src/modules/stats/stats.schema.js';

describe('Domain Schemas & Response Helpers', () => {
  it('calculates pagination metadata accurately including zero-total and last-page boundaries', () => {
    expect(buildPaginationMeta(1, 10, 0)).toEqual({
      page: 1,
      limit: 10,
      total: 0,
      total_pages: 0,
      has_next: false,
      has_prev: false,
    });

    expect(buildPaginationMeta(1, 10, 25)).toEqual({
      page: 1,
      limit: 10,
      total: 25,
      total_pages: 3,
      has_next: true,
      has_prev: false,
    });

    expect(buildPaginationMeta(3, 10, 25)).toEqual({
      page: 3,
      limit: 10,
      total: 25,
      total_pages: 3,
      has_next: false,
      has_prev: true,
    });
  });

  it('applies defaults and validates pagination boundaries in ListQuotesQuerySchema', () => {
    expect(ListQuotesQuerySchema.parse({})).toEqual({
      page: 1,
      limit: 10,
    });

    expect(ListQuotesQuerySchema.safeParse({ limit: '51' }).success).toBe(false);
    expect(ListQuotesQuerySchema.safeParse({ page: '0' }).success).toBe(false);
    expect(ListQuotesQuerySchema.safeParse({ mood: 'invalid-mood' }).success).toBe(false);
  });

  it('parses, trims, and deduplicates exclude IDs in RandomQuoteQuerySchema', () => {
    const parsed = RandomQuoteQuerySchema.parse({
      mood: 'anxious',
      exclude: ' q-001, q-002 , , q-001 ',
    });

    expect(parsed).toEqual({
      mood: 'anxious',
      exclude: ['q-001', 'q-002'],
    });
  });

  it('validates real calendar dates in DailyQuoteQuerySchema', () => {
    expect(DailyQuoteQuerySchema.safeParse({ date: '2026-12-09' }).success).toBe(true);
    expect(DailyQuoteQuerySchema.safeParse({ date: '2024-02-29' }).success).toBe(true);
    expect(DailyQuoteQuerySchema.safeParse({ date: '2026-02-29' }).success).toBe(false);
    expect(DailyQuoteQuerySchema.safeParse({ date: '2026-02-30' }).success).toBe(false);
    expect(DailyQuoteQuerySchema.safeParse({ date: 'not-a-date' }).success).toBe(false);
  });

  it('validates a verified Quote with optional English reflection', () => {
    const sampleQuote = {
      id: 'q-001',
      type: 'quran',
      moods: ['anxious', 'tired'],
      arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
      transliteration: "Fa inna ma'al 'usri yusra",
      translation: {
        id: 'Maka sesungguhnya bersama kesulitan ada kemudahan.',
        en: 'For indeed, with hardship will be ease.',
      },
      reflection: {
        id: 'Kesulitanmu saat ini tidak datang sendirian; Allah sudah menyiapkan jalan keluar bersamanya.',
      },
      source: {
        reference: 'QS. Al-Insyirah: 5',
        book: 'Al-Quran',
        chapter: 'Al-Insyirah',
        number: '5',
        narrator: null,
        authenticity: 'quran',
      },
      verification: {
        status: 'verified',
        reference_url: 'https://quran.com/94/5',
        translation_source: {
          id: 'Kemenag RI',
          en: 'Saheeh International',
        },
      },
      media: {
        audio_url: null,
        image_bg: null,
      },
    };

    expect(QuoteSchema.safeParse(sampleQuote).success).toBe(true);
  });

  it('generates an OpenAPI 3.1 document cleanly from all shared and module schemas', () => {
    const registry = new OpenAPIRegistry();

    registry.register('Quote', QuoteSchema);
    registry.register('MoodWithCount', MoodWithCountSchema);
    registry.register('LivenessData', LivenessDataSchema);
    registry.register('ReadinessData', ReadinessDataSchema);
    registry.register('StatsData', StatsDataSchema);
    registry.register('ErrorResponse', ErrorResponseSchema);
    registry.register(
      'PaginatedQuotesResponse',
      createSuccessResponseSchema(QuoteSchema.array(), PaginatedMetaSchema),
    );
    registry.register(
      'DailyQuoteResponse',
      createSuccessResponseSchema(QuoteSchema, DailyMetaSchema),
    );

    const generator = new OpenApiGeneratorV31(registry.definitions);
    const doc = generator.generateDocument({
      openapi: '3.1.0',
      info: { title: 'Islamic Quotes API', version: '1.0.0' },
    });

    expect(doc.openapi).toBe('3.1.0');
    expect(doc.components?.schemas).toHaveProperty('Quote');
    expect(doc.components?.schemas).toHaveProperty('ErrorResponse');
    expect(doc.components?.schemas).toHaveProperty('PaginatedQuotesResponse');
  });
});
