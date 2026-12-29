import { describe, expect, it } from 'vitest';
import { ALL_QUOTES } from '../../src/data/quotes/index.js';
import {
  escapeXml,
  getArabicVisualLength,
  renderQuoteCardSvg,
  wrapArabicText,
  wrapText,
} from '../../src/modules/quotes/quote-card.renderer.js';
import { CARD_THEMES, type Quote } from '../../src/modules/quotes/quote.schema.js';

const sampleQuran = ALL_QUOTES.find((q) => q.id === 'q-001')!;
const mediumQuran = ALL_QUOTES.find((q) => q.id === 'q-004')!;
const longQuran = ALL_QUOTES.find((q) => q.id === 'q-005')!;
const longHadith = ALL_QUOTES.find((q) => q.id === 'h-015')!;
const sahihHadith = ALL_QUOTES.find((q) => q.id === 'h-019')!;
const hasanHadith = ALL_QUOTES.find((q) => q.id === 'h-017')!;

function extractSvgHeight(svg: string): number {
  const match = /height="(\d+)"/.exec(svg);
  expect(match, 'SVG must declare an integer height attribute').not.toBeNull();
  return Number(match![1]);
}

describe('Quote Card SVG Renderer (Exhaustive Unit Tests)', () => {
  describe('escapeXml & XSS safety', () => {
    it('escapes all XML special characters to prevent SVG/XSS injection', () => {
      expect(escapeXml(`<script>alert("x" & 'y')</script>`)).toBe(
        '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;',
      );
    });

    it('sanitizes untrusted characters across translation, reflection, reference, and arabic fields', () => {
      const maliciousQuote: Quote = {
        ...sampleQuran,
        arabic: 'نَصٌّ <script>evil()</script>',
        translation: {
          id: 'Aman <script>alert(1)</script> & tenang',
          en: 'Safe <img src=x onerror=alert(1)> & calm',
        },
        reflection: {
          id: 'Refleksi "aman" & <svg/onload=1>',
          en: 'Reflection "safe" & <svg/onload=1>',
        },
        source: {
          ...sampleQuran.source,
          reference: 'QS. Test <1 & 2>',
        },
      };

      const svg = renderQuoteCardSvg(maliciousQuote, {
        theme: 'cream',
        lang: 'en',
        reflection: true,
        arabic: true,
      });

      expect(svg).not.toContain('<script');
      expect(svg).not.toContain('<img');
      expect(svg).not.toContain('<svg/onload');
      expect(svg).toContain('&lt;img src=x onerror=alert(1)&gt; &amp; calm');
      expect(svg).toContain('&lt;script&gt;evil()&lt;/script&gt;');
      expect(svg).toContain('QS. TEST &lt;1 &amp; 2&gt;');
    });
  });

  describe('wrapText & harakat-aware wrapArabicText', () => {
    it('returns empty array for blank input or invalid limits', () => {
      expect(wrapText('', 50, 5)).toEqual([]);
      expect(wrapText('   \n\t  ', 50, 5)).toEqual([]);
      expect(wrapText('hello', 0, 5)).toEqual([]);
      expect(wrapText('hello', 50, 0)).toEqual([]);
      expect(wrapArabicText('', 40)).toEqual([]);
      expect(wrapArabicText('فَإِنَّ', 0)).toEqual([]);
    });

    it('normalizes extra whitespace and never truncates when maxLines is omitted', () => {
      const lines = wrapText(longQuran.translation.en, 56);
      expect(lines.length).toBeGreaterThan(8);
      expect(lines.join(' ')).toBe(longQuran.translation.en);
      expect(lines[lines.length - 1]!.endsWith('…')).toBe(false);
    });

    it('splits single unbreakable long tokens safely without hanging when maxLines is bounded', () => {
      const longToken = 'a'.repeat(120);
      const lines = wrapText(longToken, 20, 3);
      expect(lines).toHaveLength(3);
      expect(lines[0]).toHaveLength(20);
      expect(lines[2]!.endsWith('…')).toBe(true);
    });

    it('measures Arabic visual base-letter length ignoring harakat while preserving 100% of harakat', () => {
      const arabic = mediumQuran.arabic!;
      expect(getArabicVisualLength(arabic)).toBeLessThan(arabic.length);

      const lines = wrapArabicText(arabic, 40);
      expect(lines.length).toBeLessThanOrEqual(3);
      expect(lines.join(' ')).toBe(arabic.replace(/\s+/g, ' ').trim());
      for (const line of lines) {
        expect(line.includes('…')).toBe(false);
        expect(line.includes('...')).toBe(false);
      }
    });
  });

  describe('Themes, Mood-First Header, Clean Footer & Dynamic Layout', () => {
    it('renders valid self-contained SVG across all 9 themes with theme-aware badge defaults and clean footer', () => {
      const expectedPaletteMarker = {
        cream: '#F8F5EE',
        matcha: '#F4F8EE',
        twilight: '#1B2642',
        emerald: '#062c22',
        dark: '#0d1117',
        light: '#ffffff',
        clear: '#F7F7F7',
        ink: '#121417',
        paper: '#F6F1E8',
      } as const;
      const minimalThemes = new Set(['clear', 'ink', 'paper']);

      for (const theme of CARD_THEMES) {
        const svg = renderQuoteCardSvg(sampleQuran, {
          theme,
          lang: 'en',
          reflection: true,
          arabic: false,
        });

        expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
        expect(svg.endsWith('</svg>')).toBe(true);
        expect(svg).not.toContain('<script');
        expect(svg).not.toContain('<foreignObject');
        expect(svg).toContain(expectedPaletteMarker[theme]);
        expect(svg).not.toContain('AL-QUR&#39;AN');
        expect(svg).not.toContain('Al-Qur&#39;an');
        // Clean footer without "verified ·"
        expect(svg).toContain('>islamic quotes api</text>');
        expect(svg.toLowerCase()).not.toContain('verified ·');

        if (minimalThemes.has(theme)) {
          // Minimalist themes hide mood badge by default and render italic bracketed reference
          expect(svg).not.toContain('✦  Anxious');
          expect(svg).toContain('[QS. Al-Insyirah: 5]');
        } else {
          // Cozy & Modern themes show Mood-First pill by default
          expect(svg).toContain('✦  Anxious');
        }
      }
    });

    it('renders safe paper grain on paper theme only and excludes hills/grain on clear and ink', () => {
      const clearSvg = renderQuoteCardSvg(sampleQuran, {
        theme: 'clear',
        lang: 'en',
        reflection: false,
        arabic: true,
      });
      const inkSvg = renderQuoteCardSvg(sampleQuran, {
        theme: 'ink',
        lang: 'id',
        reflection: false,
        arabic: true,
      });
      const paperSvg = renderQuoteCardSvg(sampleQuran, {
        theme: 'paper',
        lang: 'id',
        reflection: true,
        arabic: true,
      });

      expect(clearSvg).not.toContain('paper-grain');
      expect(clearSvg).not.toContain('hill-back');
      expect(inkSvg).not.toContain('paper-grain');
      expect(inkSvg).not.toContain('hill-back');
      expect(paperSvg).toContain('<feTurbulence');
      expect(paperSvg).toContain('fill="transparent" filter="url(#paper-grain)"');
      expect(paperSvg).not.toContain('hill-back');
    });

    it('supports universal badge=true|false override across cozy, modern, and minimalist themes', () => {
      const creamHidden = renderQuoteCardSvg(sampleQuran, {
        theme: 'cream',
        lang: 'en',
        reflection: false,
        arabic: false,
        badge: false,
      });
      const creamShown = renderQuoteCardSvg(sampleQuran, {
        theme: 'cream',
        lang: 'en',
        reflection: false,
        arabic: false,
        badge: true,
      });
      const emeraldHidden = renderQuoteCardSvg(sampleQuran, {
        theme: 'emerald',
        lang: 'en',
        reflection: false,
        arabic: false,
        badge: false,
      });
      const emeraldShown = renderQuoteCardSvg(sampleQuran, {
        theme: 'emerald',
        lang: 'en',
        reflection: false,
        arabic: false,
        badge: true,
      });
      const clearShown = renderQuoteCardSvg(sampleQuran, {
        theme: 'clear',
        lang: 'id',
        reflection: false,
        arabic: false,
        badge: true,
      });

      expect(creamHidden).not.toContain('✦  Anxious');
      expect(creamShown).toContain('✦  Anxious');
      expect(emeraldHidden).not.toContain('✦  Anxious');
      expect(emeraldShown).toContain('✦  Anxious');
      expect(extractSvgHeight(emeraldShown)).toBeGreaterThan(extractSvgHeight(emeraldHidden));
      expect(clearShown).toContain('✦  Cemas');
    });

    it('uses safe transparent paper-grain, layered hills, and clean twilight horizon (no silhouette)', () => {
      for (const theme of ['cream', 'matcha', 'twilight'] as const) {
        const svg = renderQuoteCardSvg(sampleQuran, {
          theme,
          lang: 'en',
          reflection: true,
          arabic: false,
        });

        expect(svg).toContain('<feTurbulence');
        expect(svg).toContain('fill="transparent" filter="url(#paper-grain)"');
        expect(svg).not.toContain('fill="#000000" filter="url(#paper-grain)"');
        expect(svg).toContain('fill="url(#hill-back)"');
        expect(svg).toContain('fill="url(#hill-front)"');
      }

      const twilight = renderQuoteCardSvg(sampleQuran, {
        theme: 'twilight',
        lang: 'en',
        reflection: true,
        arabic: false,
      });
      expect(twilight).not.toContain('#0F172D');

      const matcha = renderQuoteCardSvg(sahihHadith, {
        theme: 'matcha',
        lang: 'id',
        reflection: true,
        arabic: true,
      });
      expect(matcha).not.toContain('stroke-dasharray="3 2.5"');
      expect(matcha).toContain('transform="rotate(45 714 46)"');
      expect(matcha).toContain('fill="#C89E44"');
    });

    it('renders Hadith authenticity grades consistently across Sahih and Hasan narrations', () => {
      const bukhariId = renderQuoteCardSvg(sahihHadith, {
        theme: 'matcha',
        lang: 'id',
        reflection: false,
        arabic: false,
      });
      const bukhariEn = renderQuoteCardSvg(sahihHadith, {
        theme: 'matcha',
        lang: 'en',
        reflection: false,
        arabic: false,
      });
      const tirmidhiHasan = renderQuoteCardSvg(hasanHadith, {
        theme: 'cream',
        lang: 'id',
        reflection: false,
        arabic: false,
      });

      expect(bukhariId).toContain('HR. BUKHARI NO. 6446 · SHAHIH');
      expect(bukhariEn).toContain('HR. BUKHARI NO. 6446 · SAHIH');
      expect(tirmidhiHasan).toContain('HR. TIRMIDZI NO. 3540 · HASAN');
    });

    it('prioritizes requested mood filter over quote.moods[0] in both cozy and modern themes', () => {
      // h-019 has moods: ['grateful', 'anxious'] -> moods[0] is 'grateful'
      const lofiFiltered = renderQuoteCardSvg(sahihHadith, {
        theme: 'twilight',
        lang: 'en',
        reflection: false,
        arabic: false,
        mood: 'anxious',
      });
      const modernFiltered = renderQuoteCardSvg(sahihHadith, {
        theme: 'emerald',
        lang: 'id',
        reflection: false,
        arabic: false,
        mood: 'anxious',
      });
      const unfiltered = renderQuoteCardSvg(sahihHadith, {
        theme: 'twilight',
        lang: 'en',
        reflection: false,
        arabic: false,
      });

      expect(lofiFiltered).toContain('✦  Anxious');
      expect(lofiFiltered).not.toContain('✦  Grateful');
      expect(modernFiltered).toContain('✦  Cemas');
      expect(modernFiltered).not.toContain('✦  Bersyukur');
      expect(unfiltered).toContain('✦  Grateful');
    });

    it('scales height dynamically for long quotes, Arabic toggle, and reflection toggle', () => {
      const shortNoArabic = renderQuoteCardSvg(sampleQuran, {
        theme: 'cream',
        lang: 'en',
        reflection: true,
        arabic: false,
      });
      const shortWithArabic = renderQuoteCardSvg(sampleQuran, {
        theme: 'cream',
        lang: 'en',
        reflection: true,
        arabic: true,
      });
      const shortNoReflection = renderQuoteCardSvg(sampleQuran, {
        theme: 'emerald',
        lang: 'en',
        reflection: false,
        arabic: false,
      });
      const shortWithReflection = renderQuoteCardSvg(sampleQuran, {
        theme: 'emerald',
        lang: 'en',
        reflection: true,
        arabic: false,
      });
      const longCard = renderQuoteCardSvg(longHadith, {
        theme: 'cream',
        lang: 'en',
        reflection: true,
        arabic: true,
      });

      expect(extractSvgHeight(shortWithArabic)).toBeGreaterThanOrEqual(
        extractSvgHeight(shortNoArabic),
      );
      expect(extractSvgHeight(shortWithReflection)).toBeGreaterThan(
        extractSvgHeight(shortNoReflection),
      );
      expect(extractSvgHeight(longCard)).toBeGreaterThan(extractSvgHeight(shortWithArabic));
    });
  });

  describe('Isolated RTL Arabic Lines, Fallbacks & Full 120-Quote Dataset Sweep', () => {
    it('renders each Arabic line as an isolated <text> element (centered on cozy/modern, left-aligned on minimal)', () => {
      const minimalThemes = new Set(['clear', 'ink', 'paper']);

      for (const theme of CARD_THEMES) {
        const svg = renderQuoteCardSvg(mediumQuran, {
          theme,
          lang: 'id',
          reflection: false,
          arabic: true,
        });

        const expectedAnchor = minimalThemes.has(theme) ? 'end' : 'middle';
        const isolatedPattern = new RegExp(
          `<text [^>]*text-anchor="${expectedAnchor}" direction="rtl" unicode-bidi="isolate"[^>]*>[^<]+<\\/text>`,
          'g',
        );
        const isolatedMatches = svg.match(isolatedPattern);
        expect(
          isolatedMatches,
          `Expected isolated Arabic <text> lines with anchor="${expectedAnchor}" for ${theme}`,
        ).not.toBeNull();
        expect(isolatedMatches!.length).toBeGreaterThanOrEqual(2);
      }
    });

    it('handles null arabic and null English reflection gracefully without crashing', () => {
      const fallbackQuote: Quote = {
        ...sampleQuran,
        arabic: null,
        reflection: {
          id: 'Refleksi Bahasa Indonesia saja.',
          en: null,
        },
      };

      const svg = renderQuoteCardSvg(fallbackQuote, {
        theme: 'matcha',
        lang: 'en',
        reflection: true,
        arabic: true,
      });

      expect(svg).not.toContain('direction="rtl"');
      expect(svg).toContain('Refleksi Bahasa Indonesia saja.');
      expect(svg).not.toContain('>null<');
      expect(svg).not.toContain('>undefined<');
    });

    it('renders all 120 quotes completely across cozy and minimal themes with zero truncation and zero NaN', () => {
      expect(ALL_QUOTES.length).toBeGreaterThanOrEqual(120);

      for (const quote of ALL_QUOTES) {
        const creamSvg = renderQuoteCardSvg(quote, {
          theme: 'cream',
          lang: 'id',
          reflection: true,
          arabic: true,
        });

        expect(creamSvg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
        expect(creamSvg.endsWith('</svg>')).toBe(true);
        expect(creamSvg).not.toContain('NaN');
        expect(creamSvg).not.toContain('undefined');
        expect(creamSvg).not.toContain('…');
        expect(creamSvg).not.toContain('...');
        expect(creamSvg).not.toContain('text-anchor="end" direction="rtl"');
        expect(extractSvgHeight(creamSvg)).toBeGreaterThanOrEqual(310);

        const paperSvg = renderQuoteCardSvg(quote, {
          theme: 'paper',
          lang: 'en',
          reflection: true,
          arabic: true,
        });

        expect(paperSvg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
        expect(paperSvg.endsWith('</svg>')).toBe(true);
        expect(paperSvg).not.toContain('NaN');
        expect(paperSvg).not.toContain('undefined');
        expect(paperSvg).not.toContain('…');
        expect(paperSvg).not.toContain('...');
        expect(extractSvgHeight(paperSvg)).toBeGreaterThanOrEqual(276);
      }
    });
  });
});
