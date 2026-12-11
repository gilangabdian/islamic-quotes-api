import { Router } from 'express';
import { validate } from '../../common/middlewares/validate.middleware';
import { quoteController } from './quote.controller';
import {
  DailyQuoteQuerySchema,
  ListQuotesQuerySchema,
  QuoteIdParamSchema,
  RandomQuoteQuerySchema,
} from './quote.schema';

export const quoteRouter: Router = Router();

quoteRouter.get('/', validate({ query: ListQuotesQuerySchema }), (req, res) =>
  quoteController.list(req, res),
);

quoteRouter.get('/random', validate({ query: RandomQuoteQuerySchema }), (req, res) =>
  quoteController.getRandom(req, res),
);

quoteRouter.get('/daily', validate({ query: DailyQuoteQuerySchema }), (req, res) =>
  quoteController.getDaily(req, res),
);

quoteRouter.get('/:id', validate({ params: QuoteIdParamSchema }), (req, res) =>
  quoteController.getById(req, res),
);
