import express, { type Express } from 'express';
import { env } from './config/env';

export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json());

  app.get('/', (_req, res) => {
    res.status(200).json({
      data: {
        name: 'Islamic Quotes API',
        message: 'Islamic Quotes API is running',
        environment: env.NODE_ENV,
      },
      meta: null,
    });
  });

  app.get('/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      data: {
        status: 'healthy',
        app: 'Islamic Quotes API',
        environment: env.NODE_ENV,
        timestamp: new Date().toISOString(),
      },
      meta: null,
    });
  });

  return app;
}

export const app = createApp();
export default app;
