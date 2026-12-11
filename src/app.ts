import express, { type Express } from 'express';
import { globalErrorMiddleware, notFoundMiddleware } from './common/middlewares/error.middleware';
import { rootRouter } from './routes';

export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json());

  app.use(rootRouter);

  app.use(notFoundMiddleware);
  app.use(globalErrorMiddleware);

  return app;
}

export const app = createApp();
export default app;
