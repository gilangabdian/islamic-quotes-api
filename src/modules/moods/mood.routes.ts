import { Router } from 'express';
import { validate } from '../../common/middlewares/validate.middleware';
import { ListQuotesByMoodQuerySchema } from '../quotes/quote.schema';
import { moodController } from './mood.controller';
import { MoodSlugParamSchema } from './mood.schema';

export const moodRouter: Router = Router();

moodRouter.get('/', (req, res) => moodController.listMoods(req, res));

moodRouter.get(
  '/:slug/quotes',
  validate({ params: MoodSlugParamSchema, query: ListQuotesByMoodQuerySchema }),
  (req, res) => moodController.listQuotesByMood(req, res),
);
