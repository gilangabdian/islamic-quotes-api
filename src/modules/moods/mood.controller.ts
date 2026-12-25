import type { Request, Response } from 'express';
import { getValidated } from '../../common/middlewares/validate.middleware.js';
import { sendSuccess } from '../../common/utils/api-response.js';
import type { ListQuotesByMoodQuery } from '../quotes/quote.schema.js';
import { type QuoteService, quoteService } from '../quotes/quote.service.js';
import type { MoodSlugParam } from './mood.schema.js';
import { type MoodService, moodService } from './mood.service.js';

export interface MoodController {
  listMoods(req: Request, res: Response): void;
  listQuotesByMood(req: Request, res: Response): void;
}

export function createMoodController(
  mService: MoodService = moodService,
  qService: QuoteService = quoteService,
): MoodController {
  return {
    listMoods(_req: Request, res: Response): void {
      const { items, meta } = mService.listMoods();
      sendSuccess(res, items, meta);
    },

    listQuotesByMood(_req: Request, res: Response): void {
      const { params, query } = getValidated<ListQuotesByMoodQuery, MoodSlugParam>(res);
      mService.getMoodBySlug(params.slug);
      const { items, meta } = qService.listQuotes({ ...query, mood: params.slug });
      sendSuccess(res, items, meta);
    },
  };
}

export const moodController: MoodController = createMoodController();
