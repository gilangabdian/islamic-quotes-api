import type { Request, RequestHandler, Response } from 'express';
import { rateLimit } from 'express-rate-limit';
import { CACHE_CONTROL } from '../../config/constants.js';
import { env } from '../../config/env.js';

export interface RateLimitOptions {
  windowMs?: number;
  limit?: number;
}

export function createRateLimiter(options: RateLimitOptions = {}): RequestHandler {
  return rateLimit({
    windowMs: options.windowMs ?? env.RATE_LIMIT_WINDOW_MS,
    limit: options.limit ?? env.RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', CACHE_CONTROL.NO_STORE);
      res.status(429).json({
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: 'Too many requests, please try again later.',
          details: null,
        },
      });
    },
  });
}
