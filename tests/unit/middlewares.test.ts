import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import mainApp from '../../src/app.js';
import { AppError } from '../../src/common/errors/app-error.js';
import {
  globalErrorMiddleware,
  notFoundMiddleware,
} from '../../src/common/middlewares/error.middleware.js';
import { getValidated, validate } from '../../src/common/middlewares/validate.middleware.js';
import { sendSuccess } from '../../src/common/utils/api-response.js';
import { z } from '../../src/common/utils/zod.js';

function createTestApp() {
  const app = express();
  app.use(express.json());

  const querySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    mood: z.enum(['anxious', 'grateful']).optional(),
  });

  const paramsSchema = z.object({
    id: z.string().regex(/^q-\d+$/, 'ID must match pattern q-<number>'),
  });

  app.get('/items/:id', validate({ params: paramsSchema, query: querySchema }), (req, res) => {
    const { params, query } = getValidated<
      z.infer<typeof querySchema>,
      z.infer<typeof paramsSchema>
    >(res);

    sendSuccess(res, {
      params,
      query,
      rawQueryPageType: typeof req.query.page,
    });
  });

  app.post('/echo', (req, res) => {
    sendSuccess(res, { received: req.body });
  });

  app.get('/rate-limited', (_req, _res, next) => {
    next(
      new AppError({
        statusCode: 429,
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests, please try again later.',
        headers: {
          'Retry-After': '60',
          'X-RateLimit-Limit': '100',
        },
      }),
    );
  });

  app.get('/crash', () => {
    throw new Error('Sensitive database password leak');
  });

  app.use(notFoundMiddleware);
  app.use(globalErrorMiddleware);

  return app;
}

describe('Core Validation & Global Error Middlewares', () => {
  const testApp = createTestApp();

  it('stores validated query and params in res.locals.validated without mutating req.query', async () => {
    const res = await request(testApp).get('/items/q-001?page=2&mood=anxious');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      data: {
        params: { id: 'q-001' },
        query: { page: 2, mood: 'anxious' },
        rawQueryPageType: 'string',
      },
      meta: null,
    });
  });

  it('returns 422 VALIDATION_ERROR with flattened field errors when params and query are invalid', async () => {
    const res = await request(testApp).get('/items/bad-id?page=0&mood=unknown');

    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.message).toBe('Validation failed. Please review the highlighted fields.');
    expect(res.body.error.details).toMatchObject({
      id: 'ID must match pattern q-<number>',
    });
    expect(res.body.error.details.page).toBeDefined();
    expect(res.body.error.details.mood).toBeDefined();
  });

  it('preserves custom HTTP headers on AppError responses', async () => {
    const res = await request(testApp).get('/rate-limited');

    expect(res.status).toBe(429);
    expect(res.headers['retry-after']).toBe('60');
    expect(res.headers['x-ratelimit-limit']).toBe('100');
    expect(res.body).toEqual({
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests, please try again later.',
        details: null,
      },
    });
  });

  it('returns 400 INVALID_JSON when request body contains malformed JSON', async () => {
    const res = await request(testApp)
      .post('/echo')
      .set('Content-Type', 'application/json')
      .send('{"invalid": }');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON in request body.',
        details: null,
      },
    });
  });

  it('sanitizes uncaught exceptions into a 500 INTERNAL_SERVER_ERROR without leaking details', async () => {
    const res = await request(testApp).get('/crash');

    expect(res.status).toBe(500);
    expect(res.body).toEqual({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected internal server error occurred.',
        details: null,
      },
    });
    expect(JSON.stringify(res.body)).not.toContain('Sensitive');
  });

  it('returns 404 NOT_FOUND envelope on unknown routes in the main app', async () => {
    const res = await request(mainApp).get('/api/v1/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      error: {
        code: 'NOT_FOUND',
        message: 'Route GET /api/v1/does-not-exist not found.',
        details: null,
      },
    });
  });
});
