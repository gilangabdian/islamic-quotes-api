import { Scalar } from '@scalar/express-api-reference';
import { Router } from 'express';
import { sendSuccess } from '../common/utils/api-response';
import { APP_NAME, APP_VERSION } from '../config/constants';
import { env } from '../config/env';
import { getOpenApiDocument } from '../config/openapi';
import { healthController } from '../modules/health/health.controller';
import { v1Router } from './v1.routes';

export const rootRouter: Router = Router();

rootRouter.get('/', (_req, res) => {
  sendSuccess(res, {
    name: APP_NAME,
    message: `${APP_NAME} is running`,
    version: APP_VERSION,
    environment: env.NODE_ENV,
    endpoints: {
      health: '/health',
      v1_health: '/api/v1/health',
      quotes: '/api/v1/quotes',
      random_quote: '/api/v1/quotes/random',
      daily_quote: '/api/v1/quotes/daily',
      moods: '/api/v1/moods',
      stats: '/api/v1/stats',
      docs: '/docs',
      openapi: '/openapi.json',
    },
  });
});

rootRouter.get('/health', (req, res) => healthController.getLiveness(req, res));

rootRouter.get('/openapi.json', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).json(getOpenApiDocument());
});

rootRouter.get(
  '/docs',
  Scalar({
    url: '/openapi.json',
    theme: 'purple',
    pageTitle: `${APP_NAME} — API Documentation`,
  }),
);

rootRouter.use('/api/v1', v1Router);
