import { OpenApiGeneratorV31, OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import {
  DailyMetaSchema,
  DatasetMetaSchema,
  ErrorDetailSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  PaginationMetaSchema,
} from '../common/schemas/envelope.schema';
import { registerHealthOpenApi } from '../modules/health/health.openapi';
import { registerMoodOpenApi } from '../modules/moods/mood.openapi';
import { registerQuoteOpenApi } from '../modules/quotes/quote.openapi';
import { registerStatsOpenApi } from '../modules/stats/stats.openapi';
import { APP_NAME, APP_VERSION } from './constants';

type OpenApiDocument = ReturnType<OpenApiGeneratorV31['generateDocument']>;

let cachedDocument: OpenApiDocument | null = null;

export function generateOpenApiDocument(): OpenApiDocument {
  const registry = new OpenAPIRegistry();

  registry.register('PaginationMeta', PaginationMetaSchema);
  registry.register('DatasetMeta', DatasetMetaSchema);
  registry.register('PaginatedMeta', PaginatedMetaSchema);
  registry.register('DailyMeta', DailyMetaSchema);
  registry.register('ErrorDetail', ErrorDetailSchema);
  registry.register('ErrorResponse', ErrorResponseSchema);

  registerHealthOpenApi(registry);
  registerQuoteOpenApi(registry);
  registerMoodOpenApi(registry);
  registerStatsOpenApi(registry);

  const generator = new OpenApiGeneratorV31(registry.definitions);

  return generator.generateDocument({
    openapi: '3.1.0',
    info: {
      title: APP_NAME,
      version: APP_VERSION,
      description:
        'Mood-first, verified-source Islamic Quotes public REST API serving Al-Qur’an verses, Sahih/Hasan Hadith, and classical scholar quotes with bilingual translations and reflections.',
      license: {
        name: 'MIT',
      },
    },
    servers: [
      {
        url: '/',
        description: 'Current server',
      },
    ],
    tags: [
      { name: 'Health', description: 'Liveness and readiness health probes' },
      { name: 'Quotes', description: 'Verified Islamic quotes, randomizer, and Quote of the Day' },
      { name: 'Moods', description: 'Canonical mood categories and mood-filtered quote feeds' },
      { name: 'Stats', description: 'Dataset coverage and breakdown statistics' },
    ],
  });
}

export function getOpenApiDocument(): OpenApiDocument {
  if (!cachedDocument) {
    cachedDocument = generateOpenApiDocument();
  }
  return cachedDocument;
}
