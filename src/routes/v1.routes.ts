import { Router } from 'express';
import { healthRouter } from '../modules/health/health.routes';
import { moodRouter } from '../modules/moods/mood.routes';
import { quoteRouter } from '../modules/quotes/quote.routes';
import { statsRouter } from '../modules/stats/stats.routes';

export const v1Router: Router = Router();

v1Router.use('/health', healthRouter);
v1Router.use('/quotes', quoteRouter);
v1Router.use('/moods', moodRouter);
v1Router.use('/stats', statsRouter);
