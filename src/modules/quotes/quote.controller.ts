import type { Request, Response } from 'express';
import { getValidated } from '../../common/middlewares/validate.middleware.js';
import { sendSuccess } from '../../common/utils/api-response.js';
import { renderQuoteCardSvg } from './quote-card.renderer.js';
import type {
  DailyQuoteCardQuery,
  DailyQuoteQuery,
  ListQuotesQuery,
  QuoteCardQuery,
  QuoteIdParam,
  RandomQuoteCardQuery,
  RandomQuoteQuery,
} from './quote.schema.js';
import { type QuoteService, quoteService } from './quote.service.js';

export interface QuoteController {
  list(req: Request, res: Response): void;
  getRandom(req: Request, res: Response): void;
  getRandomCard(req: Request, res: Response): void;
  getDaily(req: Request, res: Response): void;
  getDailyCard(req: Request, res: Response): void;
  getCardById(req: Request, res: Response): void;
  getById(req: Request, res: Response): void;
}

function sendSvgCard(res: Response, svg: string): void {
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.status(200).send(svg);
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

    getRandomCard(_req: Request, res: Response): void {
      res.setHeader('Cache-Control', 'no-store');
      const { query } = getValidated<RandomQuoteCardQuery>(res);
      const { item } = service.getRandomQuote({
        mood: query.mood,
        type: query.type,
        authenticity: query.authenticity,
        exclude: query.exclude,
      });
      const svg = renderQuoteCardSvg(item, {
        theme: query.theme,
        lang: query.lang,
        reflection: query.reflection,
        arabic: query.arabic,
        badge: query.badge,
        mood: query.mood,
      });
      sendSvgCard(res, svg);
    },

    getDaily(_req: Request, res: Response): void {
      const { query } = getValidated<DailyQuoteQuery>(res);
      const { item, meta } = service.getDailyQuote(query);
      sendSuccess(res, item, meta);
    },

    getDailyCard(_req: Request, res: Response): void {
      const { query } = getValidated<DailyQuoteCardQuery>(res);
      const { item } = service.getDailyQuote({
        mood: query.mood,
        date: query.date,
      });
      const svg = renderQuoteCardSvg(item, {
        theme: query.theme,
        lang: query.lang,
        reflection: query.reflection,
        arabic: query.arabic,
        badge: query.badge,
        mood: query.mood,
      });
      sendSvgCard(res, svg);
    },

    getCardById(_req: Request, res: Response): void {
      const { query, params } = getValidated<QuoteCardQuery, QuoteIdParam>(res);
      const { item } = service.getQuoteById(params.id);
      const svg = renderQuoteCardSvg(item, {
        theme: query.theme,
        lang: query.lang,
        reflection: query.reflection,
        arabic: query.arabic,
        badge: query.badge,
      });
      sendSvgCard(res, svg);
    },

    getById(_req: Request, res: Response): void {
      const { params } = getValidated<unknown, QuoteIdParam>(res);
      const { item, meta } = service.getQuoteById(params.id);
      sendSuccess(res, item, meta);
    },
  };
}

export const quoteController: QuoteController = createQuoteController();
