import pino from 'pino';
import { pinoHttp } from 'pino-http';
import { env } from '../../config/env.js';

const isPrettyLocal = env.NODE_ENV === 'development' && !env.IS_VERCEL;

export const logger = pino({
  level: env.NODE_ENV === 'test' ? 'silent' : env.LOG_LEVEL,
  ...(isPrettyLocal
    ? {
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:standard',
            ignore: 'pid,hostname',
          },
        },
      }
    : {}),
});

export function createHttpLogger() {
  return pinoHttp({
    logger,
    autoLogging: env.NODE_ENV !== 'test',
  });
}
