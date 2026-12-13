import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import {
  DailyMetaSchema,
  DatasetMetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  createSuccessResponseSchema,
} from '../../common/schemas/envelope.schema';
import { z } from '../../common/utils/zod';
import {
  DailyQuoteCardQuerySchema,
  DailyQuoteQuerySchema,
  ListQuotesQuerySchema,
  QuoteCardQuerySchema,
  QuoteIdParamSchema,
  QuoteSchema,
  RandomQuoteCardQuerySchema,
  RandomQuoteQuerySchema,
} from './quote.schema';

const SvgCardResponseSchema = z.string().openapi({
  description: 'Self-contained SVG quote card markup ready for Markdown or HTML embedding',
  example: '<svg xmlns="http://www.w3.org/2000/svg" width="680" height="240">...</svg>',
});

export function registerQuoteOpenApi(registry: OpenAPIRegistry): void {
  registry.register('Quote', QuoteSchema);

  registry.registerPath({
    method: 'get',
    path: '/api/v1/quotes',
    tags: ['Quotes'],
    summary: 'List and filter verified quotes',
    description:
      'Returns a paginated collection of verified Islamic quotes filterable by mood, source type, authenticity grade, and keyword search.',
    request: {
      query: ListQuotesQuerySchema,
    },
    responses: {
      200: {
        description: 'Paginated list of verified quotes',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(QuoteSchema.array(), PaginatedMetaSchema),
          },
        },
      },
      422: {
        description: 'Validation failed for query parameters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
    },
  });

  registry.registerPath({
    method: 'get',
    path: '/api/v1/quotes/random',
    tags: ['Quotes'],
    summary: 'Get a random verified quote',
    description:
      'Returns one random quote optionally filtered by mood, type, or authenticity, supporting comma-separated IDs in `exclude` to avoid immediate repeats.',
    request: {
      query: RandomQuoteQuerySchema,
    },
    responses: {
      200: {
        description: 'Random verified quote',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(QuoteSchema, DatasetMetaSchema),
          },
        },
      },
      404: {
        description: 'No quotes match the specified filters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
      422: {
        description: 'Validation failed for query parameters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
    },
  });

  registry.registerPath({
    method: 'get',
    path: '/api/v1/quotes/daily',
    tags: ['Quotes'],
    summary: 'Get deterministic Quote of the Day',
    description:
      'Returns a consistent quote for a given UTC date (defaults to today) and optional mood without requiring a database.',
    request: {
      query: DailyQuoteQuerySchema,
    },
    responses: {
      200: {
        description: 'Deterministic daily quote',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(QuoteSchema, DailyMetaSchema),
          },
        },
      },
      404: {
        description: 'No quotes match the specified mood',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
      422: {
        description: 'Validation failed for date or mood parameters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
    },
  });

  registry.registerPath({
    method: 'get',
    path: '/api/v1/quotes/random/card.svg',
    tags: ['Quotes'],
    summary: 'Render a random quote as an embeddable SVG card',
    description:
      'Returns a self-contained SVG quote card (`image/svg+xml`) for a random verified quote with customizable theme, language, reflection, and optional Arabic script.',
    request: {
      query: RandomQuoteCardQuerySchema,
    },
    responses: {
      200: {
        description: 'SVG quote card markup',
        content: {
          'image/svg+xml': {
            schema: SvgCardResponseSchema,
          },
        },
      },
      404: {
        description: 'No quotes match the specified filters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
      422: {
        description: 'Validation failed for query parameters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
    },
  });

  registry.registerPath({
    method: 'get',
    path: '/api/v1/quotes/daily/card.svg',
    tags: ['Quotes'],
    summary: 'Render the daily quote as an embeddable SVG card',
    description:
      'Returns a deterministic Quote of the Day rendered as a portable SVG card (`image/svg+xml`) ideal for GitHub Profile READMEs, blogs, and Notion embeds.',
    request: {
      query: DailyQuoteCardQuerySchema,
    },
    responses: {
      200: {
        description: 'SVG quote card markup',
        content: {
          'image/svg+xml': {
            schema: SvgCardResponseSchema,
          },
        },
      },
      404: {
        description: 'No quotes match the specified mood',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
      422: {
        description: 'Validation failed for query parameters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
    },
  });

  registry.registerPath({
    method: 'get',
    path: '/api/v1/quotes/{id}/card.svg',
    tags: ['Quotes'],
    summary: 'Render a specific quote by ID as an embeddable SVG card',
    description:
      'Returns a portable SVG card (`image/svg+xml`) for a single verified quote identified by its ID (`q-xxx`, `h-xxx`, or `s-xxx`).',
    request: {
      params: QuoteIdParamSchema,
      query: QuoteCardQuerySchema,
    },
    responses: {
      200: {
        description: 'SVG quote card markup',
        content: {
          'image/svg+xml': {
            schema: SvgCardResponseSchema,
          },
        },
      },
      404: {
        description: 'Quote not found',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
      422: {
        description: 'Invalid quote ID or card query parameters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
    },
  });

  registry.registerPath({
    method: 'get',
    path: '/api/v1/quotes/{id}',
    tags: ['Quotes'],
    summary: 'Get quote by ID',
    description:
      'Returns a single verified quote by its unique identifier (`q-xxx` for Quran, `h-xxx` for Hadith, `s-xxx` for Scholar).',
    request: {
      params: QuoteIdParamSchema,
    },
    responses: {
      200: {
        description: 'Matching verified quote',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(QuoteSchema, DatasetMetaSchema),
          },
        },
      },
      404: {
        description: 'Quote not found',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
      422: {
        description: 'Invalid quote ID parameter',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
          },
        },
      },
    },
  });
}
