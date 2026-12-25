import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import {
  DatasetMetaSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  createSuccessResponseSchema,
} from '../../common/schemas/envelope.schema.js';
import { ListQuotesByMoodQuerySchema, QuoteSchema } from '../quotes/quote.schema.js';
import { MoodSlugParamSchema, MoodWithCountSchema } from './mood.schema.js';

export function registerMoodOpenApi(registry: OpenAPIRegistry): void {
  registry.register('MoodWithCount', MoodWithCountSchema);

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
                      slug: 'Invalid option: expected one of "anxious"|"heartbroken"|"unmotivated"|"grateful"|"repentant"|"tired"',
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
