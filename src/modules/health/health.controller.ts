import type { Request, Response } from 'express';
import { sendSuccess } from '../../common/utils/api-response.js';
import { APP_NAME, APP_VERSION, DATASET_VERSION } from '../../config/constants.js';
import { env } from '../../config/env.js';
import { type IMoodRepository, moodRepository } from '../moods/mood.repository.js';
import { type IQuoteRepository, quoteRepository } from '../quotes/quote.repository.js';
import type { LivenessData, ReadinessData } from './health.schema.js';

export interface HealthController {
  getLiveness(req: Request, res: Response): void;
  getReadiness(req: Request, res: Response): void;
}

export function createHealthController(
  qRepo: IQuoteRepository = quoteRepository,
  mRepo: IMoodRepository = moodRepository,
): HealthController {
  return {
    getLiveness(_req: Request, res: Response): void {
      res.setHeader('Cache-Control', 'no-store');
      const payload: LivenessData = {
        status: 'healthy',
        app: APP_NAME,
        environment: env.NODE_ENV,
        timestamp: new Date().toISOString(),
      };
      sendSuccess(res, payload, null, 200);
    },

    getReadiness(_req: Request, res: Response): void {
      res.setHeader('Cache-Control', 'no-store');
      const totalQuotes = qRepo.findAll().length;
      const totalMoods = mRepo.findAll().length;
      const isHealthy = totalQuotes > 0 && totalMoods > 0;

      const payload: ReadinessData = {
        status: isHealthy ? 'healthy' : 'unhealthy',
        app: APP_NAME,
        version: APP_VERSION,
        dataset_version: DATASET_VERSION,
        total_quotes: totalQuotes,
        total_moods: totalMoods,
        environment: env.NODE_ENV,
        timestamp: new Date().toISOString(),
      };

      sendSuccess(res, payload, null, isHealthy ? 200 : 503);
    },
  };
}

export const healthController: HealthController = createHealthController();
