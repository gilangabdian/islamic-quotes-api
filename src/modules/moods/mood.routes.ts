import { Router } from 'express';
import { cacheControl } from '../../common/middlewares/cache.middleware';
import { validate } from '../../common/middlewares/validate.middleware';
import { CACHE_CONTROL } from '../../config/constants';
import { ListQuotesByMoodQuerySchema } from '../quotes/quote.schema';
import { moodController } from './mood.controller';
import { MoodSlugParamSchema } from './mood.schema';

export const moodRouter: Router = Router();

moodRouter.get('/', cacheControl(CACHE_CONTROL.STABLE), (req, res) =>
  moodController.listMoods(req, res),
);

moodRouter.get(
  '/:slug/quotes',
  validate({ params: MoodSlugParamSchema, query: ListQuotesByMoodQuerySchema }),
  cacheControl(CACHE_CONTROL.COLLECTION),
  (req, res) => moodController.listQuotesByMood(req, res),
);
