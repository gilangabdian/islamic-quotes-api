import { Router } from 'express';
import { cacheControl } from '../../common/middlewares/cache.middleware.js';
import { validate } from '../../common/middlewares/validate.middleware.js';
import { CACHE_CONTROL } from '../../config/constants.js';
import { quoteController } from './quote.controller.js';
import {
  DailyQuoteCardQuerySchema,
  DailyQuoteQuerySchema,
  ListQuotesQuerySchema,
  QuoteCardQuerySchema,
  QuoteIdParamSchema,
  RandomQuoteCardQuerySchema,
  RandomQuoteQuerySchema,
} from './quote.schema.js';

export const quoteRouter: Router = Router();

quoteRouter.get(
  '/',
  validate({ query: ListQuotesQuerySchema }),
  cacheControl(CACHE_CONTROL.COLLECTION),
  (req, res) => quoteController.list(req, res),
);

quoteRouter.get(
  '/random',
  validate({ query: RandomQuoteQuerySchema }),
  cacheControl(CACHE_CONTROL.NO_STORE),
  (req, res) => quoteController.getRandom(req, res),
);

quoteRouter.get(
  '/random/card.svg',
  validate({ query: RandomQuoteCardQuerySchema }),
  cacheControl(CACHE_CONTROL.NO_STORE),
  (req, res) => quoteController.getRandomCard(req, res),
);

quoteRouter.get(
  '/daily',
  validate({ query: DailyQuoteQuerySchema }),
  cacheControl(CACHE_CONTROL.DAILY),
  (req, res) => quoteController.getDaily(req, res),
);

quoteRouter.get(
  '/daily/card.svg',
  validate({ query: DailyQuoteCardQuerySchema }),
  cacheControl(CACHE_CONTROL.DAILY),
  (req, res) => quoteController.getDailyCard(req, res),
);

quoteRouter.get(
  '/:id/card.svg',
  validate({ params: QuoteIdParamSchema, query: QuoteCardQuerySchema }),
  cacheControl(CACHE_CONTROL.STABLE),
  (req, res) => quoteController.getCardById(req, res),
);

quoteRouter.get(
  '/:id',
  validate({ params: QuoteIdParamSchema }),
  cacheControl(CACHE_CONTROL.STABLE),
  (req, res) => quoteController.getById(req, res),
);
