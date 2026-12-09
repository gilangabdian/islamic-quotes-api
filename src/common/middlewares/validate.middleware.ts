import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { ZodError, type z } from 'zod';

export interface ValidationSchemas<
  TQuery extends z.ZodType = z.ZodType,
  TParams extends z.ZodType = z.ZodType,
  TBody extends z.ZodType = z.ZodType,
> {
  query?: TQuery;
  params?: TParams;
  body?: TBody;
}

export interface ValidatedData<TQuery = unknown, TParams = unknown, TBody = unknown> {
  query: TQuery;
  params: TParams;
  body: TBody;
}

export function validate<
  TQuery extends z.ZodType = z.ZodType,
  TParams extends z.ZodType = z.ZodType,
  TBody extends z.ZodType = z.ZodType,
>(schemas: ValidationSchemas<TQuery, TParams, TBody>): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    const validated: Partial<ValidatedData> = {};
    const issues: ZodError['issues'] = [];

    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (result.success) {
        validated.params = result.data;
      } else {
        issues.push(...result.error.issues);
      }
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (result.success) {
        validated.query = result.data;
      } else {
        issues.push(...result.error.issues);
      }
    }

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (result.success) {
        validated.body = result.data;
      } else {
        issues.push(...result.error.issues);
      }
    }

    if (issues.length > 0) {
      next(new ZodError(issues));
      return;
    }

    res.locals.validated = validated;
    next();
  };
}

export function getValidated<TQuery = unknown, TParams = unknown, TBody = unknown>(
  res: Response,
): ValidatedData<TQuery, TParams, TBody> {
  return (res.locals.validated ?? {}) as ValidatedData<TQuery, TParams, TBody>;
}
