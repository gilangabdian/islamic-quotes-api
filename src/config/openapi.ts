import { OpenApiGeneratorV31, OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';
import {
  DailyMetaSchema,
  DatasetMetaSchema,
  ErrorDetailSchema,
  ErrorResponseSchema,
  PaginatedMetaSchema,
  PaginationMetaSchema,
} from '../common/schemas/envelope.schema.js';
import { registerHealthOpenApi } from '../modules/health/health.openapi.js';
import { registerMoodOpenApi } from '../modules/moods/mood.openapi.js';
import { registerQuoteOpenApi } from '../modules/quotes/quote.openapi.js';
import { registerStatsOpenApi } from '../modules/stats/stats.openapi.js';
import { APP_NAME, APP_VERSION } from './constants.js';

type OpenApiDocument = ReturnType<OpenApiGeneratorV31['generateDocument']>;

let cachedDocument: OpenApiDocument | null = null;

const OPENAPI_DESCRIPTION = `Mood-first, verified-source Islamic Quotes public REST API serving Al-Qur'an verses, Sahih/Hasan Hadith, and classical scholar quotes with bilingual translations (\`id\` & \`en\`) and short reflections.

### Quickstart

- **Quote of the Day**: \`GET /api/v1/quotes/daily\`
- **Random by Mood**: \`GET /api/v1/quotes/random?mood=anxious\`
- **Embeddable SVG Card**: \`GET /api/v1/quotes/daily/card.svg?theme=matcha&lang=id&arabic=true\`

### Highlights

- **Canonical Moods**: \`anxious\`, \`heartbroken\`, \`unmotivated\`, \`grateful\`, \`repentant\`, \`tired\`, \`angry\`, \`lonely\`, \`confused\`, \`distracted\`, \`empty\`
- **Verified Sources**: Al-Qur'an (LPMQ Kemenag RI 2019 & Saheeh International), Sahih/Hasan Hadith (Sunnah.com), and primary classical books.
- **No Auth Required**: Free public read-only API with standardized \`{ data, meta }\` / \`{ error }\` responses and rate limiting.

### SVG Card Themes

A preview of the card themes you can use.

**\`cream\`**

[![Theme: cream — Doa Nabi Yunus (QS. Al-Anbiya': 87)](/api/v1/quotes/q-027/card.svg?theme=cream&lang=id&arabic=true)](/api/v1/quotes/q-027/card.svg?theme=cream&lang=id&arabic=true)

**\`matcha\`**

[![Theme: matcha — QS. Al-Baqarah: 152](/api/v1/quotes/q-018/card.svg?theme=matcha&lang=en&arabic=true&reflection=false)](/api/v1/quotes/q-018/card.svg?theme=matcha&lang=en&arabic=true&reflection=false)

**\`twilight\`**

[![Theme: twilight — HR. Bukhari No. 6416](/api/v1/quotes/h-021/card.svg?theme=twilight&lang=en&arabic=true)](/api/v1/quotes/h-021/card.svg?theme=twilight&lang=en&arabic=true)

**\`emerald\`**

[![Theme: emerald — HR. Bukhari No. 7404](/api/v1/quotes/h-024/card.svg?theme=emerald&lang=id&arabic=true)](/api/v1/quotes/h-024/card.svg?theme=emerald&lang=id&arabic=true)

**\`dark\`**

[![Theme: dark — QS. Al-Insyirah: 5](/api/v1/quotes/q-001/card.svg?theme=dark&lang=en&reflection=false)](/api/v1/quotes/q-001/card.svg?theme=dark&lang=en&reflection=false)

**\`light\`**

[![Theme: light — Ibnu 'Atha'illah (Al-Hikam #83)](/api/v1/quotes/s-016/card.svg?theme=light&lang=id&arabic=true&reflection=false)](/api/v1/quotes/s-016/card.svg?theme=light&lang=id&arabic=true&reflection=false)

**\`clear\`**

[![Theme: clear — QS. Al-Anfal: 30](/api/v1/quotes/q-047/card.svg?theme=clear&lang=en&arabic=true&reflection=false)](/api/v1/quotes/q-047/card.svg?theme=clear&lang=en&arabic=true&reflection=false)

**\`ink\`**

[![Theme: ink — QS. At-Takasur: 1](/api/v1/quotes/q-041/card.svg?theme=ink&lang=en&arabic=true&reflection=false)](/api/v1/quotes/q-041/card.svg?theme=ink&lang=en&arabic=true&reflection=false)

**\`paper\`**

[![Theme: paper — HR. Bukhari No. 6463](/api/v1/quotes/h-042/card.svg?theme=paper&lang=id&arabic=true&reflection=true)](/api/v1/quotes/h-042/card.svg?theme=paper&lang=id&arabic=true&reflection=true)`;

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
