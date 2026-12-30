import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import {
  DatasetMetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  createSuccessResponseSchema,
} from '../../common/schemas/envelope.schema.js';
import { buildPaginationMeta } from '../../common/utils/api-response.js';
import { DATASET_VERSION, DEFAULT_LIMIT, DEFAULT_PAGE } from '../../config/constants.js';
import { MOODS } from '../../data/moods.js';
import { ALL_QUOTES } from '../../data/quotes/index.js';
import { ListQuotesByMoodQuerySchema, QuoteSchema } from '../quotes/quote.schema.js';
import { MoodSlugParamSchema, MoodWithCountSchema } from './mood.schema.js';

export function registerMoodOpenApi(registry: OpenAPIRegistry): void {
  registry.register('MoodWithCount', MoodWithCountSchema);

  const moodsWithCountsExample = MOODS.map((mood) => ({
    ...mood,
    quote_count: ALL_QUOTES.filter((quote) => quote.moods.includes(mood.slug)).length,
  }));

  const anxiousQuotes = ALL_QUOTES.filter((quote) => quote.moods.includes('anxious'));
  const sampleAnxiousQuote = anxiousQuotes[0] ?? ALL_QUOTES[0]!;

  registry.registerPath({
    method: 'get',
    path: '/api/v1/moods',
    tags: ['Moods'],
    summary: 'List all available moods',
    description:
      'Returns all canonical mood slugs with Indonesian & English labels, descriptions, and dynamic quote counts.',
    responses: {
      200: {
        description: 'List of moods with quote counts',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(MoodWithCountSchema.array(), DatasetMetaSchema),
            examples: {
              allMoods: {
                summary: 'All canonical moods with live quote counts',
                value: {
                  data: moodsWithCountsExample,
                  meta: {
                    dataset_version: DATASET_VERSION,
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  registry.registerPath({
    method: 'get',
    path: '/api/v1/moods/{slug}/quotes',
    tags: ['Moods'],
    summary: 'List quotes by mood slug',
    description:
      'Returns paginated verified quotes matching the specified mood slug, with optional type, authenticity, and keyword filters.',
    request: {
      params: MoodSlugParamSchema,
      query: ListQuotesByMoodQuerySchema,
    },
    responses: {
      200: {
        description: 'Paginated quotes matching the requested mood',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(QuoteSchema.array(), PaginatedMetaSchema),
            examples: {
              anxiousQuotes: {
                summary: 'Paginated quotes for mood "anxious"',
                value: {
                  data: [sampleAnxiousQuote],
                  meta: {
                    dataset_version: DATASET_VERSION,
                    pagination: buildPaginationMeta(
                      DEFAULT_PAGE,
                      DEFAULT_LIMIT,
                      anxiousQuotes.length,
                    ),
                  },
                },
              },
            },
          },
        },
      },
      404: {
        description: 'Mood not found',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
            examples: {
              moodNotFound: {
                summary: 'Mood slug does not exist',
                value: {
                  error: {
                    code: 'MOOD_NOT_FOUND',
                    message: 'Mood "unknown" was not found.',
                    details: null,
                  },
                },
              },
            },
          },
        },
      },
      422: {
        description: 'Validation failed for slug or query parameters',
        content: {
          'application/json': {
            schema: ErrorResponseSchema,
            examples: {
              invalidSlug: {
                summary: 'Invalid mood slug or pagination parameter',
                value: {
                  error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Validation failed. Please review the highlighted fields.',
                    details: {
                      slug: 'Invalid option: expected one of "anxious"|"heartbroken"|"unmotivated"|"grateful"|"repentant"|"tired"|"angry"|"lonely"|"confused"|"distracted"|"empty"',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });
}
