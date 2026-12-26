import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createSuccessResponseSchema } from '../../common/schemas/envelope.schema.js';
import { z } from '../../common/utils/zod.js';
import { StatsDataSchema } from './stats.schema.js';
import { statsService } from './stats.service.js';

export function registerStatsOpenApi(registry: OpenAPIRegistry): void {
  registry.register('StatsData', StatsDataSchema);

  registry.registerPath({
    method: 'get',
    path: '/api/v1/stats',
    tags: ['Stats'],
    summary: 'Get dataset coverage statistics',
    description:
      'Returns dataset version, total quote and mood counts, and breakdowns by source type, authenticity grade, and mood.',
    responses: {
      200: {
        description: 'Dataset statistics summary',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(StatsDataSchema, z.null()),
            examples: {
              summary: {
                summary: 'Live dataset coverage breakdown',
                value: {
                  data: statsService.getStats(),
                  meta: null,
                },
              },
            },
          },
        },
      },
    },
  });
}
