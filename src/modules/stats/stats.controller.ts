import type { Request, Response } from 'express';
import { sendSuccess } from '../../common/utils/api-response.js';
import { type StatsService, statsService } from './stats.service.js';

export interface StatsController {
  getStats(req: Request, res: Response): void;
}

export function createStatsController(service: StatsService = statsService): StatsController {
  return {
    getStats(_req: Request, res: Response): void {
      const stats = service.getStats();
      sendSuccess(res, stats, null);
    },
  };
}

export const statsController: StatsController = createStatsController();
