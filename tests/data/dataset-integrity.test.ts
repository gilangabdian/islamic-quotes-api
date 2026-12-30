import { describe, expect, it } from 'vitest';
import { MOODS } from '../../src/data/moods.js';
import {
  ALL_QUOTES,
  HADITH_QUOTES,
  QURAN_QUOTES,
  SCHOLAR_QUOTES,
} from '../../src/data/quotes/index.js';
import { MOOD_SLUGS, MoodSchema } from '../../src/modules/moods/mood.schema.js';
import { QuoteSchema } from '../../src/modules/quotes/quote.schema.js';

describe('Dataset Integrity Guard (Sanad & Schema Compliance)', () => {
  it('validates all moods against MoodSchema with full coverage and zero duplicate slugs', () => {
    const seen = new Set<string>();

    for (const mood of MOODS) {
      const parsed = MoodSchema.safeParse(mood);
      expect(parsed.success, `Mood "${mood.slug}" failed schema validation`).toBe(true);
      expect(seen.has(mood.slug), `Duplicate mood slug "${mood.slug}"`).toBe(false);
      seen.add(mood.slug);
    }

    expect(MOODS).toHaveLength(MOOD_SLUGS.length);
    for (const slug of MOOD_SLUGS) {
      expect(seen.has(slug), `Missing canonical mood slug "${slug}"`).toBe(true);
    }
  });

  it('meets expanded dataset volume (137 quotes across Quran, Hadith, and Scholar categories)', () => {
    expect(QURAN_QUOTES.length).toBeGreaterThanOrEqual(57);
    expect(HADITH_QUOTES.length).toBeGreaterThanOrEqual(45);
    expect(SCHOLAR_QUOTES.length).toBeGreaterThanOrEqual(35);
    expect(ALL_QUOTES.length).toBeGreaterThanOrEqual(137);
  });

  it('validates every quote against QuoteSchema with unique IDs and category prefixes', () => {
    const seenIds = new Set<string>();
    const validMoods = new Set<string>(MOOD_SLUGS);
    const prefixPatterns = {
      quran: /^q-\d{3}$/,
      hadith: /^h-\d{3}$/,
      scholar: /^s-\d{3}$/,
    } as const;

    for (const quote of ALL_QUOTES) {
      const parsed = QuoteSchema.safeParse(quote);
      expect(
        parsed.success,
        `Quote "${quote.id}" failed QuoteSchema: ${parsed.success ? '' : JSON.stringify(parsed.error.issues)}`,
      ).toBe(true);

      expect(seenIds.has(quote.id), `Duplicate quote ID "${quote.id}"`).toBe(false);
      seenIds.add(quote.id);

      expect(
        prefixPatterns[quote.type].test(quote.id),
        `Quote "${quote.id}" does not match prefix rule for type "${quote.type}"`,
      ).toBe(true);

      const moodSet = new Set(quote.moods);
      expect(moodSet.size, `Quote "${quote.id}" contains duplicate mood tags`).toBe(
        quote.moods.length,
      );
      for (const mood of quote.moods) {
        expect(validMoods.has(mood), `Quote "${quote.id}" has unknown mood "${mood}"`).toBe(true);
      }
    }
  });

  it('ensures every mood has balanced quote coverage (>= 12 quotes per mood)', () => {
    const counts = new Map<string, number>(MOOD_SLUGS.map((slug) => [slug, 0]));

    for (const quote of ALL_QUOTES) {
      for (const mood of quote.moods) {
        counts.set(mood, (counts.get(mood) ?? 0) + 1);
      }
    }

    for (const slug of MOOD_SLUGS) {
      const count = counts.get(slug) ?? 0;
      expect(
        count,
        `Mood "${slug}" only has ${count} quotes (expected >= 12)`,
      ).toBeGreaterThanOrEqual(12);
    }
  });

  it('enforces strict source verification rules (Sanad) per quote category', () => {
    for (const quote of ALL_QUOTES) {
      expect(quote.verification.status).toBe('verified');
      expect(quote.verification.reference_url.startsWith('https://')).toBe(true);

      if (quote.type === 'quran') {
        expect(quote.source.authenticity).toBe('quran');
        expect(quote.arabic, `Quran quote "${quote.id}" must include Arabic text`).toBeTruthy();
        expect(
          quote.verification.reference_url.startsWith('https://quran.com/'),
          `Quran quote "${quote.id}" must link to quran.com`,
        ).toBe(true);
      }

      if (quote.type === 'hadith') {
        expect(['sahih', 'hasan'], `Hadith "${quote.id}" must be Sahih or Hasan only`).toContain(
          quote.source.authenticity,
        );
        expect(quote.arabic, `Hadith "${quote.id}" must include Arabic text`).toBeTruthy();
        expect(quote.source.narrator, `Hadith "${quote.id}" must include narrator`).toBeTruthy();
        expect(
          quote.verification.reference_url.startsWith('https://sunnah.com/') ||
            quote.verification.reference_url.startsWith('https://dorar.net/'),
          `Hadith "${quote.id}" must link to sunnah.com or dorar.net`,
        ).toBe(true);
      }

      if (quote.type === 'scholar') {
        expect(quote.source.authenticity).toBe('scholar_verified');
        expect(quote.source.book.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('assigns audited primary moods at moods[0] and covers every canonical mood as a primary mood', () => {
    const expectedPrimaryMoods = {
      'q-027': 'repentant',
      'q-007': 'heartbroken',
      'h-005': 'repentant',
      'h-008': 'angry',
      's-008': 'repentant',
      'q-031': 'angry',
      'q-035': 'lonely',
      'q-038': 'confused',
      'h-025': 'angry',
      'h-029': 'lonely',
      'h-032': 'confused',
      's-019': 'angry',
      's-022': 'lonely',
      's-025': 'confused',
      'q-041': 'distracted',
      'q-042': 'distracted',
      'q-046': 'anxious',
      'q-047': 'anxious',
      'q-048': 'anxious',
      'q-049': 'heartbroken',
      'q-050': 'empty',
      'q-051': 'empty',
      'q-052': 'empty',
      'q-053': 'empty',
      'q-054': 'tired',
      'q-055': 'heartbroken',
      'q-056': 'anxious',
      'q-057': 'anxious',
      'h-035': 'distracted',
      'h-036': 'grateful',
      'h-038': 'anxious',
      'h-039': 'confused',
      'h-040': 'anxious',
      'h-041': 'empty',
      'h-042': 'empty',
      'h-043': 'anxious',
      'h-044': 'empty',
      'h-045': 'empty',
      's-027': 'distracted',
      's-030': 'heartbroken',
      's-031': 'anxious',
      's-032': 'empty',
      's-033': 'empty',
      's-034': 'anxious',
      's-035': 'tired',
    } as const;

    for (const [id, expectedMood] of Object.entries(expectedPrimaryMoods)) {
      const quote = ALL_QUOTES.find((item) => item.id === id);
      expect(quote, `Missing audited quote "${id}"`).toBeDefined();
      expect(
        quote!.moods[0],
        `Expected primary mood "${expectedMood}" at moods[0] for "${id}"`,
      ).toBe(expectedMood);
    }

    const primaryMoodsPresent = new Set(ALL_QUOTES.map((quote) => quote.moods[0]));
    for (const slug of MOOD_SLUGS) {
      expect(
        primaryMoodsPresent.has(slug),
        `Canonical mood "${slug}" should appear as primary mood (moods[0]) in at least one quote`,
      ).toBe(true);
    }
  });
});
