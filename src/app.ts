import express, { type Express } from 'express';
import { globalErrorMiddleware, notFoundMiddleware } from './common/middlewares/error.middleware';
import { sendSuccess } from './common/utils/api-response';
import { APP_NAME } from './config/constants';
import { env } from './config/env';

export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json());

  app.get('/', (_req, res) => {
    sendSuccess(res, {
      name: APP_NAME,
      message: `${APP_NAME} is running`,
      environment: env.NODE_ENV,
    });
  });

  app.get('/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    sendSuccess(res, {
      status: 'healthy',
      app: APP_NAME,
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    });
  });

  app.use(notFoundMiddleware);
  app.use(globalErrorMiddleware);

  return app;
}

export const app = createApp();
export default app;
