import { describe, expect, it } from 'vitest';
import { ALL_QUOTES } from '../../src/data/quotes';
import {
  escapeXml,
  renderQuoteCardSvg,
  wrapText,
} from '../../src/modules/quotes/quote-card.renderer';
import type { Quote } from '../../src/modules/quotes/quote.schema';

const sampleQuran = ALL_QUOTES.find((q) => q.id === 'q-001')!;
const longHadith = ALL_QUOTES.find((q) => q.id === 'h-015')!;

describe('Quote Card SVG Renderer (Pure Unit Tests)', () => {
  it('escapes XML special characters to prevent SVG/XSS injection', () => {
    expect(escapeXml(`<script>alert("x" & 'y')</script>`)).toBe(
      '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;',
    );
  });

  it('wraps long text into bounded lines with an ellipsis when exceeding maxLines', () => {
    const lines = wrapText(longHadith.translation.en, 60, 8);
    expect(lines.length).toBe(8);
    expect(lines[7]!.endsWith('…')).toBe(true);
  });

  it('renders valid self-contained SVG across all 3 themes (emerald, dark, light)', () => {
    const emerald = renderQuoteCardSvg(sampleQuran, {
      theme: 'emerald',
      lang: 'en',
      reflection: true,
      arabic: false,
    });
    const dark = renderQuoteCardSvg(sampleQuran, {
      theme: 'dark',
      lang: 'en',
      reflection: true,
      arabic: false,
    });
    const light = renderQuoteCardSvg(sampleQuran, {
      theme: 'light',
      lang: 'en',
      reflection: true,
      arabic: false,
    });

    for (const svg of [emerald, dark, light]) {
      expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
      expect(svg.endsWith('</svg>')).toBe(true);
      expect(svg).not.toContain('<script');
      expect(svg).not.toContain('<foreignObject');
      expect(svg).toContain('QS. Al-Insyirah: 5');
      expect(svg).toContain('Verified · Islamic Quotes API');
    }

    expect(emerald).toContain('#062c22');
    expect(dark).toContain('#0d1117');
    expect(light).toContain('#ffffff');
  });

  it('supports bilingual (id/en), reflection toggle, and optional RTL Arabic text', () => {
    const idWithArabic = renderQuoteCardSvg(sampleQuran, {
      theme: 'emerald',
      lang: 'id',
      reflection: false,
      arabic: true,
    });

    expect(idWithArabic).toContain('Maka, sesungguhnya beserta kesulitan ada kemudahan.');
    expect(idWithArabic).toContain('Cemas');
    expect(idWithArabic).toContain('direction="rtl"');
    expect(idWithArabic).toContain(sampleQuran.arabic!);
    expect(idWithArabic).not.toContain('font-style="italic"');
  });

  it('sanitizes untrusted characters in quote fields safely', () => {
    const maliciousQuote: Quote = {
      ...sampleQuran,
      translation: {
        id: 'Aman <script>alert(1)</script> & tenang',
        en: 'Safe <img src=x onerror=alert(1)> & calm',
      },
    };

    const svg = renderQuoteCardSvg(maliciousQuote, {
      theme: 'dark',
      lang: 'en',
      reflection: true,
      arabic: false,
    });

    expect(svg).not.toContain('<img');
    expect(svg).toContain('&lt;img src=x onerror=alert(1)&gt; &amp; calm');
  });
});
