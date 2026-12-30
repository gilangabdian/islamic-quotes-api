import { z } from '../../common/utils/zod.js';

export const HealthStatusSchema = z
  .enum(['healthy', 'degraded', 'unhealthy'])
  .openapi('HealthStatus');

export const LivenessDataSchema = z
  .object({
    status: HealthStatusSchema.openapi({ example: 'healthy' }),
    app: z.string().openapi({ example: 'Islamic Quotes API' }),
    environment: z.string().openapi({ example: 'production' }),
    timestamp: z.iso.datetime().openapi({ example: '2026-12-09T01:45:00.000Z' }),
  })
  .openapi('LivenessData');

export const ReadinessDataSchema = LivenessDataSchema.extend({
  version: z.string().openapi({ example: '1.0.0' }),
  dataset_version: z.string().openapi({ example: '1.0.0' }),
  total_quotes: z.number().int().min(0).openapi({ example: 130 }),
  total_moods: z.number().int().min(0).openapi({ example: 11 }),
}).openapi('ReadinessData');

export type LivenessData = z.infer<typeof LivenessDataSchema>;
export type ReadinessData = z.infer<typeof ReadinessDataSchema>;
