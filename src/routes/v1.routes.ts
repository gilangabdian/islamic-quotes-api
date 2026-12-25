import { Router } from 'express';
import { healthRouter } from '../modules/health/health.routes.js';
import { moodRouter } from '../modules/moods/mood.routes.js';
import { quoteRouter } from '../modules/quotes/quote.routes.js';
import { statsRouter } from '../modules/stats/stats.routes.js';

export const v1Router: Router = Router();

v1Router.use('/health', healthRouter);
v1Router.use('/quotes', quoteRouter);
v1Router.use('/moods', moodRouter);
v1Router.use('/stats', statsRouter);
