import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import { createSuccessResponseSchema } from '../../common/schemas/envelope.schema.js';
import { z } from '../../common/utils/zod.js';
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
          },
        },
      },
      503: {
        description: 'Service is unhealthy (datasets unavailable)',
        content: {
          'application/json': {
            schema: createSuccessResponseSchema(ReadinessDataSchema, z.null()),
          },
        },
      },
    },
  });
}
