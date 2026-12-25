import type { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { CACHE_CONTROL } from '../../config/constants.js';
import { AppError } from '../errors/app-error.js';
import { logger } from '../utils/logger.js';

const TRANSPORT_PREFIXES = new Set(['body', 'query', 'params', 'path']);

function formatZodIssues(error: ZodError): Record<string, string> {
  const details: Record<string, string> = {};

  for (const issue of error.issues) {
    const rawParts = issue.path.map(String);
    const cleanedParts =
      rawParts.length > 1 && rawParts[0] && TRANSPORT_PREFIXES.has(rawParts[0])
        ? rawParts.slice(1)
        : rawParts;
    const key = cleanedParts.length > 0 ? cleanedParts.join('.') : '_general';

    if (!(key in details)) {
      details[key] = issue.message;
    }
  }

  return details;
}

function isMalformedJsonError(err: unknown): err is SyntaxError & { status: number } {
  return (
    err instanceof SyntaxError &&
    'status' in err &&
    (err as { status?: unknown }).status === 400 &&
    'body' in err
  );
}

export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction): void {
  next(
    new AppError({
      statusCode: 404,
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found.`,
    }),
  );
}

export const globalErrorMiddleware: ErrorRequestHandler = (err, _req, res, _next) => {
  res.setHeader('Cache-Control', CACHE_CONTROL.NO_STORE);

  if (err instanceof AppError) {
    if (err.headers) {
      for (const [header, value] of Object.entries(err.headers)) {
        res.setHeader(header, value);
      }
    }

    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(422).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed. Please review the highlighted fields.',
        details: formatZodIssues(err),
      },
    });
    return;
  }

  if (isMalformedJsonError(err)) {
    res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON in request body.',
        details: null,
      },
    });
    return;
  }

  logger.error({ err }, 'Unhandled server exception');

  res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected internal server error occurred.',
      details: null,
    },
  });
};
