import cors from 'cors';
import express, { type Express, type RequestHandler } from 'express';
import helmetModule, { type HelmetOptions } from 'helmet';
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

type HelmetMiddlewareFactory = (options?: Readonly<HelmetOptions>) => RequestHandler;

// helmet@8 ships `"types": "./index.d.cts"` without a `"types"` condition in `"exports"`.
// When Vercel's TypeScript host resolves the CJS declaration under ESM, the default import
// is typed as a namespace (`{ default: Helmet }`) instead of a callable function.
const helmet: HelmetMiddlewareFactory =
  typeof helmetModule === 'function'
    ? (helmetModule as HelmetMiddlewareFactory)
    : (helmetModule as unknown as { default: HelmetMiddlewareFactory }).default;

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
