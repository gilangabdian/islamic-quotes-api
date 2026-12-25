import { Scalar } from '@scalar/express-api-reference';
import { type Request, type Response, Router } from 'express';
import { cacheControl } from '../common/middlewares/cache.middleware.js';
import { sendSuccess } from '../common/utils/api-response.js';
import { APP_NAME, APP_VERSION, CACHE_CONTROL } from '../config/constants.js';
import { env } from '../config/env.js';
import { FAVICON_SVG } from '../config/favicon.js';
import { getOpenApiDocument } from '../config/openapi.js';
import { healthController } from '../modules/health/health.controller.js';
import { v1Router } from './v1.routes.js';

export const rootRouter: Router = Router();

function sendFavicon(_req: Request, res: Response): void {
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.status(200).send(FAVICON_SVG);
}

const SCALAR_CUSTOM_CSS = `
  .light-mode {
    --scalar-color-accent: #0f6b4e;
    --scalar-button-1: #0b3f30;
    --scalar-button-1-hover: #14604a;
    --scalar-button-1-color: #ffffff;
  }
  .dark-mode {
    --scalar-color-accent: #34d399;
    --scalar-button-1: #14604a;
    --scalar-button-1-hover: #1b7a5e;
    --scalar-button-1-color: #ffffff;
  }
  img[src*="/card.svg"] {
    display: block;
    width: 100%;
    height: auto;
    margin: 6px 0 24px;
    border-radius: 14px;
    transition: transform 0.2s ease;
  }
  img[src*="/card.svg"]:hover {
    transform: scale(1.02);
  }
`;

const scalarDocsHandler = Scalar({
  url: '/openapi.json',
  theme: 'moon',
  favicon: '/favicon.svg',
  customCss: SCALAR_CUSTOM_CSS,
  pageTitle: `${APP_NAME} | API Documentation`,
});

rootRouter.get('/', cacheControl(CACHE_CONTROL.STABLE), (_req, res) => {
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
      daily_card: '/api/v1/quotes/daily/card.svg',
      moods: '/api/v1/moods',
      stats: '/api/v1/stats',
      docs: '/docs',
      openapi: '/openapi.json',
    },
  });
});

rootRouter.get('/favicon.svg', cacheControl(CACHE_CONTROL.STABLE), sendFavicon);
rootRouter.get('/favicon.ico', cacheControl(CACHE_CONTROL.STABLE), sendFavicon);

rootRouter.get('/health', (req, res) => healthController.getLiveness(req, res));

rootRouter.get('/openapi.json', cacheControl(CACHE_CONTROL.STABLE), (_req, res) => {
  res.status(200).json(getOpenApiDocument());
});

rootRouter.get(
  '/docs',
  cacheControl(CACHE_CONTROL.STABLE),
  (_req, res, next) => {
    const originalSend = res.send.bind(res);
    res.send = ((body?: unknown) => {
      if (typeof body === 'string' && body.includes('</head>')) {
        return originalSend(
          body.replace(
            '</head>',
            '    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />\n  </head>',
          ),
        );
      }
      return originalSend(body);
    }) as typeof res.send;
    next();
  },
  scalarDocsHandler,
);

rootRouter.use('/api/v1', v1Router);
