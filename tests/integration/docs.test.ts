import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../../src/app.js';

describe('OpenAPI 3.1 Specification & Scalar Documentation UI', () => {
  it('GET /openapi.json returns a valid OpenAPI 3.1 document with all v1 paths and schemas', async () => {
    const res = await request(app).get('/openapi.json');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.headers['cache-control']).toBe('public, max-age=3600, s-maxage=86400');
    expect(res.body.openapi).toBe('3.1.0');
    expect(res.body.info.title).toBe('Islamic Quotes API');
    expect(res.body.info.license).toEqual({
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    });
    expect(res.body.info.description).toContain('### Quickstart');
    expect(res.body.info.description).toContain('### SVG Card Themes');
    expect(res.body.info.description).toContain('A preview of the card themes you can use');
    for (const themeLabel of [
      '**`cream`**',
      '**`matcha`**',
      '**`twilight`**',
      '**`emerald`**',
      '**`dark`**',
      '**`light`**',
      '**`clear`**',
      '**`ink`**',
      '**`paper`**',
    ]) {
      expect(res.body.info.description).toContain(themeLabel);
    }
    for (const cardPath of [
      '/api/v1/quotes/q-027/card.svg?theme=cream&lang=id&arabic=true',
      '/api/v1/quotes/q-018/card.svg?theme=matcha&lang=en&arabic=true&reflection=false',
      '/api/v1/quotes/h-021/card.svg?theme=twilight&lang=en&arabic=true',
      '/api/v1/quotes/h-024/card.svg?theme=emerald&lang=id&arabic=true',
      '/api/v1/quotes/q-001/card.svg?theme=dark&lang=en&reflection=false',
      '/api/v1/quotes/s-016/card.svg?theme=light&lang=id&arabic=true&reflection=false',
      '/api/v1/quotes/q-047/card.svg?theme=clear&lang=en&arabic=true&reflection=false',
      '/api/v1/quotes/q-041/card.svg?theme=ink&lang=en&arabic=true&reflection=false',
      '/api/v1/quotes/q-048/card.svg?theme=paper&lang=id&arabic=true&reflection=true',
    ]) {
      expect(res.body.info.description).toContain(cardPath);
    }

    const expectedPaths = [
      '/health',
      '/api/v1/health',
      '/api/v1/quotes',
      '/api/v1/quotes/random',
      '/api/v1/quotes/random/card.svg',
      '/api/v1/quotes/daily',
      '/api/v1/quotes/daily/card.svg',
      '/api/v1/quotes/{id}/card.svg',
      '/api/v1/quotes/{id}',
      '/api/v1/moods',
      '/api/v1/moods/{slug}/quotes',
      '/api/v1/stats',
    ];

    for (const pathKey of expectedPaths) {
      expect(res.body.paths, `Missing OpenAPI path "${pathKey}"`).toHaveProperty(pathKey);
    }

    for (const schemaName of ['Quote', 'MoodWithCount', 'StatsData', 'ErrorResponse']) {
      expect(res.body.components?.schemas, `Missing schema "${schemaName}"`).toHaveProperty(
        schemaName,
      );
    }

    const pathsWithOptionalQueries = [
      '/api/v1/quotes',
      '/api/v1/quotes/random',
      '/api/v1/quotes/daily',
      '/api/v1/quotes/random/card.svg',
      '/api/v1/quotes/daily/card.svg',
      '/api/v1/quotes/{id}/card.svg',
      '/api/v1/moods/{slug}/quotes',
    ];

    for (const pathKey of pathsWithOptionalQueries) {
      const params = res.body.paths[pathKey].get.parameters as Array<{
        name: string;
        in: string;
        description?: string;
        schema?: { example?: unknown };
        example?: unknown;
      }>;

      for (const param of params.filter((p) => p.in === 'query')) {
        expect(
          param.schema?.example,
          `Optional query "${param.name}" on "${pathKey}" should not force schema.example`,
        ).toBeUndefined();
        expect(
          param.example,
          `Optional query "${param.name}" on "${pathKey}" should not force example`,
        ).toBeUndefined();
      }
    }

    const randomCardParams = res.body.paths['/api/v1/quotes/random/card.svg'].get
      .parameters as Array<{
      name: string;
      description?: string;
    }>;
    const authenticityParam = randomCardParams.find((p) => p.name === 'authenticity');
    expect(authenticityParam?.description).toContain('scholar_verified');
    expect(authenticityParam?.description).toContain('sahih');
    const badgeParam = randomCardParams.find((p) => p.name === 'badge');
    expect(badgeParam?.description).toContain('clear');

    // Required path params and response models must still preserve examples
    const quoteByIdParams = res.body.paths['/api/v1/quotes/{id}'].get.parameters as Array<{
      name: string;
      in: string;
      schema?: { example?: unknown };
    }>;
    expect(quoteByIdParams.find((p) => p.name === 'id')?.schema?.example).toBe('q-001');

    const moodQuotesParams = res.body.paths['/api/v1/moods/{slug}/quotes'].get.parameters as Array<{
      name: string;
      in: string;
      schema?: { example?: unknown };
    }>;
    expect(moodQuotesParams.find((p) => p.name === 'slug')?.schema?.example).toBe('anxious');
    expect(res.body.components.schemas.Quote.properties.type.example).toBe('quran');
    expect(res.body.components.schemas.Quote.properties).not.toHaveProperty('media');
    expect(res.body.components.schemas).not.toHaveProperty('QuoteMedia');
    expect(JSON.stringify(res.body)).not.toContain('audio_url');
    expect(res.body.components.schemas.Mood.properties.slug.example).toBe('anxious');

    // Verify Quote.translation uses a real verse example (not mood label "Cemas"/"Anxious")
    expect(res.body.components.schemas.QuoteTranslation.properties.id.example).toContain(
      'kesulitan',
    );
    expect(res.body.components.schemas.QuoteTranslation.properties.en.example).toContain(
      'hardship',
    );

    // Verify named OpenAPI 3.1 examples on 200, 404, and 422 responses
    const randomQuoteResponses = res.body.paths['/api/v1/quotes/random'].get.responses;
    expect(randomQuoteResponses['200'].content['application/json'].examples).toHaveProperty(
      'quran',
    );
    expect(randomQuoteResponses['200'].content['application/json'].examples).toHaveProperty(
      'hadith',
    );
    expect(randomQuoteResponses['200'].content['application/json'].examples).toHaveProperty(
      'scholar',
    );
    expect(
      randomQuoteResponses['404'].content['application/json'].examples.noMatch.value.error.code,
    ).toBe('QUOTE_NOT_FOUND');
    expect(
      randomQuoteResponses['422'].content['application/json'].examples.invalidQuery.value.error
        .code,
    ).toBe('VALIDATION_ERROR');

    const moodQuotesResponses = res.body.paths['/api/v1/moods/{slug}/quotes'].get.responses;
    expect(moodQuotesResponses['200'].content['application/json'].examples).toHaveProperty(
      'anxiousQuotes',
    );
    expect(
      moodQuotesResponses['404'].content['application/json'].examples.moodNotFound.value.error.code,
    ).toBe('MOOD_NOT_FOUND');

    // Verify named response examples on /health, /api/v1/health, /api/v1/moods, and /api/v1/stats
    expect(
      res.body.paths['/health'].get.responses['200'].content['application/json'].examples,
    ).toHaveProperty('healthy');
    expect(
      res.body.paths['/api/v1/health'].get.responses['200'].content['application/json'].examples,
    ).toHaveProperty('ready');
    expect(
      res.body.paths['/api/v1/health'].get.responses['503'].content['application/json'].examples,
    ).toHaveProperty('unhealthy');
    expect(
      res.body.paths['/api/v1/moods'].get.responses['200'].content['application/json'].examples
        .allMoods.value.data,
    ).toHaveLength(11);
    expect(
      res.body.paths['/api/v1/stats'].get.responses['200'].content['application/json'].examples
        .summary.value.data.total_quotes,
    ).toBe(130);
    const moodWithCountSchema = res.body.components.schemas.MoodWithCount as {
      allOf?: Array<{ properties?: { quote_count?: { example?: number } } }>;
      properties?: { quote_count?: { example?: number } };
    };
    const quoteCountExample =
      moodWithCountSchema.properties?.quote_count?.example ??
      moodWithCountSchema.allOf?.find((part) => part.properties?.quote_count)?.properties
        ?.quote_count?.example;
    expect(quoteCountExample).toBe(54);
  });

  it('GET /docs renders the interactive Scalar API Reference HTML with moon theme, Emerald accent, and SVG favicon', async () => {
    const res = await request(app).get('/docs');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
    expect(res.text).toContain('/openapi.json');
    expect(res.text).toContain('Islamic Quotes API');
    expect(res.text).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg" />');
    expect(res.text).toMatch(/"theme"\s*:\s*"moon"/);
    expect(res.text).toMatch(/"favicon"\s*:\s*"\/favicon\.svg"/);
    expect(res.text).toContain('--scalar-color-accent: #0f6b4e');
    expect(res.text).toContain('img[src*="/card.svg"]');
    expect(res.text).toContain('margin: 6px 0 24px');
    expect(res.text).toContain('transform: scale(1.02)');
    expect(res.text).not.toContain('box-shadow');
    expect(res.text).not.toMatch(/"showDeveloperTools"\s*:\s*"never"/);
  });

  it('GET /favicon.svg and /favicon.ico serve the custom SVG favicon with stable caching', async () => {
    for (const path of ['/favicon.svg', '/favicon.ico']) {
      const res = await request(app).get(path);
      const body = Buffer.isBuffer(res.body) ? res.body.toString('utf8') : res.text;

      expect(res.status).toBe(200);
      expect(res.headers['content-type']).toMatch(/image\/svg\+xml/);
      expect(res.headers['cross-origin-resource-policy']).toBe('cross-origin');
      expect(res.headers['cache-control']).toBe('public, max-age=3600, s-maxage=86400');
      expect(body.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
      expect(body.endsWith('</svg>')).toBe(true);
    }
  });
});
