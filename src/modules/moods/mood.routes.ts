import { Router } from 'express';
import { cacheControl } from '../../common/middlewares/cache.middleware.js';
import { validate } from '../../common/middlewares/validate.middleware.js';
import { CACHE_CONTROL } from '../../config/constants.js';
import { ListQuotesByMoodQuerySchema } from '../quotes/quote.schema.js';
import { moodController } from './mood.controller.js';
import { MoodSlugParamSchema } from './mood.schema.js';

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
