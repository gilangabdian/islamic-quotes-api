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

const OPENAPI_DESCRIPTION = `Mood-first, verified-source Islamic Quotes public REST API serving Al-Qur'an verses, Sahih/Hasan Hadith, and classical scholar quotes with bilingual translations (\`id\` & \`en\`) and short reflections.

![Daily Islamic Quote Card](/api/v1/quotes/daily/card.svg?theme=cream&lang=en)

### Quickstart

- **Quote of the Day**: \`GET /api/v1/quotes/daily\`
- **Random by Mood**: \`GET /api/v1/quotes/random?mood=anxious\`
- **Embeddable SVG Card**: \`GET /api/v1/quotes/daily/card.svg?theme=matcha&lang=id&arabic=true\`

### Highlights

- **Canonical Moods**: \`anxious\`, \`heartbroken\`, \`unmotivated\`, \`grateful\`, \`repentant\`, \`tired\`
- **Verified Sources**: Al-Qur'an (LPMQ Kemenag RI 2019 & Saheeh International), Sahih/Hasan Hadith (Sunnah.com), and primary classical books.
- **No Auth Required**: Free public read-only API with standardized \`{ data, meta }\` / \`{ error }\` responses and rate limiting.`;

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
      description: OPENAPI_DESCRIPTION,
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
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
