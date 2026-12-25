import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import {
  globalErrorMiddleware,
  notFoundMiddleware,
} from './common/middlewares/error.middleware.js';
import {
  type RateLimitOptions,
  createRateLimiter,
} from './common/middlewares/rate-limit.middleware.js';
import { createHttpLogger } from './common/utils/logger.js';
import { env } from './config/env.js';
import { rootRouter } from './routes/index.js';

export interface CreateAppOptions {
  rateLimit?: RateLimitOptions;
}

function parseCorsOrigin(rawOrigin: string): string | string[] {
  const trimmed = rawOrigin.trim();
  if (trimmed === '*') {
    return '*';
  }
  return trimmed
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);
}

export function createApp(options: CreateAppOptions = {}): Express {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(createHttpLogger());

  app.use(
    cors({
      origin: parseCorsOrigin(env.CORS_ORIGIN),
      methods: ['GET', 'HEAD', 'OPTIONS'],
      exposedHeaders: ['RateLimit-Limit', 'RateLimit-Remaining', 'RateLimit-Reset', 'Retry-After'],
    }),
  );

  const apiHelmet = helmet();
  const docsHelmet = helmet({ contentSecurityPolicy: false });

  app.use((req, res, next) => {
    if (req.path === '/docs' || req.path.startsWith('/docs/')) {
      docsHelmet(req, res, next);
      return;
    }
    apiHelmet(req, res, next);
  });

  app.use(express.json());
  app.use('/api', createRateLimiter(options.rateLimit));

  app.use(rootRouter);

  app.use(notFoundMiddleware);
  app.use(globalErrorMiddleware);

  return app;
}

export const app = createApp();
export default app;
