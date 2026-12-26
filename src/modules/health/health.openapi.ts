import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createSuccessResponseSchema } from '../../common/schemas/envelope.schema.js';
import { z } from '../../common/utils/zod.js';
import { APP_NAME, APP_VERSION, DATASET_VERSION } from '../../config/constants.js';
import { MOODS } from '../../data/moods.js';
import { ALL_QUOTES } from '../../data/quotes/index.js';
import { LivenessDataSchema, ReadinessDataSchema } from './health.schema.js';

export function registerHealthOpenApi(registry: OpenAPIRegistry): void {
  registry.register('LivenessData', LivenessDataSchema);
  registry.register('ReadinessData', ReadinessDataSchema);

  registry.registerPath({
    method: 'get',
    path: '/health',
    tags: ['Health'],
    summary: 'Shallow liveness probe',
    description: 'Verifies that the HTTP runtime is alive and responsive.',
    responses: {
      200: {
        description: 'Service is alive',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(LivenessDataSchema, z.null()),
            examples: {
              healthy: {
                summary: 'Healthy runtime liveness probe',
                value: {
                  data: {
                    status: 'healthy',
                    app: APP_NAME,
                    environment: 'production',
                    timestamp: '2026-12-26T00:00:00.000Z',
                  },
                  meta: null,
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
    path: '/api/v1/health',
    tags: ['Health'],
    summary: 'Readiness & dataset metadata probe',
    description: 'Verifies that the verified quote and mood datasets are loaded and ready.',
    responses: {
      200: {
        description: 'Service is healthy and ready to serve traffic',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(ReadinessDataSchema, z.null()),
            examples: {
              ready: {
                summary: 'Service and datasets ready',
                value: {
                  data: {
                    status: 'healthy',
                    app: APP_NAME,
                    environment: 'production',
                    timestamp: '2026-12-26T00:00:00.000Z',
                    version: APP_VERSION,
                    dataset_version: DATASET_VERSION,
                    total_quotes: ALL_QUOTES.length,
                    total_moods: MOODS.length,
                  },
                  meta: null,
                },
              },
            },
          },
        },
      },
      503: {
        description: 'Service is unhealthy (datasets unavailable)',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(ReadinessDataSchema, z.null()),
            examples: {
              unhealthy: {
                summary: 'Datasets unavailable',
                value: {
                  data: {
                    status: 'unhealthy',
                    app: APP_NAME,
                    environment: 'production',
                    timestamp: '2026-12-26T00:00:00.000Z',
                    version: APP_VERSION,
                    dataset_version: DATASET_VERSION,
                    total_quotes: 0,
                    total_moods: 0,
                  },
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
