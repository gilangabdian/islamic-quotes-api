import type { Request, Response } from 'express';
import { getValidated } from '../../common/middlewares/validate.middleware';
import { sendSuccess } from '../../common/utils/api-response';
import type {
  DailyQuoteQuery,
  ListQuotesQuery,
  QuoteIdParam,
  RandomQuoteQuery,
} from './quote.schema';
import { type QuoteService, quoteService } from './quote.service';

export interface QuoteController {
  list(req: Request, res: Response): void;
  getRandom(req: Request, res: Response): void;
  getDaily(req: Request, res: Response): void;
  getById(req: Request, res: Response): void;
}

export function createQuoteController(service: QuoteService = quoteService): QuoteController {
  return {
    list(_req: Request, res: Response): void {
      const { query } = getValidated<ListQuotesQuery>(res);
      const { items, meta } = service.listQuotes(query);
      sendSuccess(res, items, meta);
    },

    getRandom(_req: Request, res: Response): void {
      res.setHeader('Cache-Control', 'no-store');
      const { query } = getValidated<RandomQuoteQuery>(res);
      const { item, meta } = service.getRandomQuote(query);
      sendSuccess(res, item, meta);
    },

    getDaily(_req: Request, res: Response): void {
      const { query } = getValidated<DailyQuoteQuery>(res);
      const { item, meta } = service.getDailyQuote(query);
      sendSuccess(res, item, meta);
    },

    getById(_req: Request, res: Response): void {
      const { params } = getValidated<unknown, QuoteIdParam>(res);
      const { item, meta } = service.getQuoteById(params.id);
      sendSuccess(res, item, meta);
    },
  };
}

export const quoteController: QuoteController = createQuoteController();
