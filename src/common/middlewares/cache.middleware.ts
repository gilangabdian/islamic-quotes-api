import type { NextFunction, Request, RequestHandler, Response } from 'express';

export function cacheControl(directive: string): RequestHandler {
  return (_req: Request, res: Response, next: NextFunction): void => {
    res.setHeader('Cache-Control', directive);
    next();
  };
}
