import app from './app';
import { env } from './config/env';

if (!env.IS_VERCEL) {
  const server = app.listen(env.PORT, () => {
    console.log(
      `[islamic-quotes-api] Server listening on http://localhost:${env.PORT} (${env.NODE_ENV})`,
    );
  });

  const shutdown = (signal: NodeJS.Signals) => {
    console.log(`[islamic-quotes-api] Received ${signal}, shutting down gracefully...`);
    server.close((err) => {
      if (err) {
        console.error('[islamic-quotes-api] Error during server shutdown:', err);
        process.exit(1);
      }
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}
