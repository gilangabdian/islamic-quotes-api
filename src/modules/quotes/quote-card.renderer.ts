import { MOODS } from '../../data/moods';
import type { Mood, MoodSlug } from '../moods/mood.schema';
import type { Authenticity, CardLang, CardTheme, Quote } from './quote.schema';

export interface RenderQuoteCardOptions {
  theme: CardTheme;
  lang: CardLang;
  reflection: boolean;
  arabic: boolean;
}

interface CardPalette {
  bgStart: string;
  bgEnd: string;
  border: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  moodBg: string;
  moodText: string;
  arabicText: string;
  quoteText: string;
  reflectionText: string;
  divider: string;
  footerRef: string;
  footerMeta: string;
  ornament: string;
}

const PALETTES: Record<CardTheme, CardPalette> = {
  emerald: {
    bgStart: '#062c22',
    bgEnd: '#0d4a38',
    border: '#1f6f57',
    accent: '#e2b857',
    badgeBg: '#125943',
    badgeText: '#f7df9c',
    moodBg: '#09382b',
    moodText: '#b7e2d1',
    arabicText: '#f8e6b4',
    quoteText: '#f4f9f6',
    reflectionText: '#b8d7ca',
    divider: '#1e634e',
    footerRef: '#e2b857',
    footerMeta: '#8ebaa9',
    ornament: '#e2b857',
  },
  dark: {
    bgStart: '#0d1117',
    bgEnd: '#161b22',
    border: '#30363d',
    accent: '#34d399',
    badgeBg: '#132f28',
    badgeText: '#6ee7b7',
    moodBg: '#21262d',
    moodText: '#c9d1d9',
    arabicText: '#a7f3d0',
    quoteText: '#f0f6fc',
    reflectionText: '#9ca8b6',
    divider: '#262c36',
    footerRef: '#34d399',
    footerMeta: '#7d8590',
    ornament: '#34d399',
  },
  light: {
    bgStart: '#ffffff',
    bgEnd: '#f4faf7',
    border: '#d3e5dc',
    accent: '#0f6b4f',
    badgeBg: '#e4f3ec',
    badgeText: '#0c5942',
    moodBg: '#edf4f0',
    moodText: '#355449',
    arabicText: '#0b4f3a',
    quoteText: '#13261f',
    reflectionText: '#4a6359',
    divider: '#dcebe3',
    footerRef: '#0f6b4f',
    footerMeta: '#6c847a',
    ornament: '#0f6b4f',
  },
};

const MOOD_BY_SLUG = new Map<MoodSlug, Mood>(MOODS.map((mood) => [mood.slug, mood]));

const AUTHENTICITY_LABELS: Record<Authenticity, Record<CardLang, string>> = {
  quran: { en: "AL-QUR'AN", id: "AL-QUR'AN" },
  sahih: { en: 'SAHIH HADITH', id: 'HADITS SHAHIH' },
  hasan: { en: 'HASAN HADITH', id: 'HADITS HASAN' },
  scholar_verified: { en: 'SCHOLAR VERIFIED', id: 'ULAMA TERVERIFIKASI' },
};

const CARD_WIDTH = 680;
const PADDING_X = 36;
const SANS_FONT =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";
const ARABIC_FONT = "'Amiri', 'Traditional Arabic', 'Geeza Pro', 'Tahoma', serif";

export function escapeXml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function truncateLineWithEllipsis(line: string, maxChars: number): string {
  const trimmed = line.trim();
  if (trimmed.length <= maxChars - 1) {
    return `${trimmed}…`;
  }
  return `${trimmed.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

export function wrapText(input: string, maxCharsPerLine: number, maxLines: number): string[] {
  const normalized = input.replace(/\s+/g, ' ').trim();
  if (normalized.length === 0) {
    return [];
  }

  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';
  let truncated = false;

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i]!;
    const candidate = current.length === 0 ? word : `${current} ${word}`;

    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
      continue;
    }

    if (current.length > 0) {
      lines.push(current);
      if (lines.length === maxLines) {
        truncated = true;
        current = '';
        break;
      }
      current = word;
    } else {
      lines.push(word.slice(0, maxCharsPerLine));
      if (lines.length === maxLines) {
        truncated = true;
        current = '';
        break;
      }
      current = word.slice(maxCharsPerLine);
    }
  }

  if (current.length > 0 && lines.length < maxLines) {
    lines.push(current);
  } else if (current.length > 0) {
    truncated = true;
  }

  if (truncated && lines.length > 0) {
    const lastIndex = lines.length - 1;
    lines[lastIndex] = truncateLineWithEllipsis(lines[lastIndex]!, maxCharsPerLine);
  }

  return lines;
}

function resolveMoodLabel(quote: Quote, lang: CardLang): string {
  const primaryMood = quote.moods[0];
  if (!primaryMood) {
    return '';
  }

  const entry = MOOD_BY_SLUG.get(primaryMood);
  if (entry) {
    return entry.label[lang];
  }

  return primaryMood.charAt(0).toUpperCase() + primaryMood.slice(1);
}

export function renderQuoteCardSvg(quote: Quote, options: RenderQuoteCardOptions): string {
  const palette = PALETTES[options.theme];
  const badgeLabel = AUTHENTICITY_LABELS[quote.source.authenticity][options.lang];
  const moodLabel = resolveMoodLabel(quote, options.lang);

  const arabicLines = options.arabic && quote.arabic ? wrapText(quote.arabic, 46, 4) : [];

  const mainTranslation = quote.translation[options.lang];
  const quoteLines = wrapText(`“${mainTranslation}”`, 60, 8);

  const reflectionSource =
    options.lang === 'en' ? (quote.reflection.en ?? quote.reflection.id) : quote.reflection.id;
  const reflectionLines = options.reflection ? wrapText(reflectionSource, 74, 3) : [];

  // Calculate vertical coordinates dynamically so short and long quotes stay cleanly balanced
  const headerY = 26;
  const badgeHeight = 26;
  let cursorY = headerY + badgeHeight + 28;

  const arabicStartY = cursorY + 18;
  const arabicLineHeight = 32;
  if (arabicLines.length > 0) {
    cursorY += arabicLines.length * arabicLineHeight + 16;
  }

  const quoteStartY = cursorY + 16;
  const quoteLineHeight = 27;
  const quoteBarTop = cursorY - 2;
  const quoteBarHeight = Math.max(24, quoteLines.length * quoteLineHeight + 2);
  cursorY += quoteLines.length * quoteLineHeight + 22;

  const dividerY = cursorY;
  let reflectionStartY = 0;
  const reflectionLineHeight = 21;
  if (reflectionLines.length > 0) {
    cursorY += 20;
    reflectionStartY = cursorY + 11;
    cursorY += reflectionLines.length * reflectionLineHeight + 20;
  } else {
    cursorY += 16;
  }

  const footerTextY = cursorY + 12;
  const cardHeight = footerTextY + 26;

  const badgeWidth = Math.max(96, Math.round(badgeLabel.length * 7.2 + 26));
  const moodWidth =
    moodLabel.length > 0 ? Math.max(76, Math.round(moodLabel.length * 7.4 + 24)) : 0;
  const moodX = CARD_WIDTH - PADDING_X - moodWidth;

  const titleText = escapeXml(`${quote.source.reference} — Islamic Quotes API`);
  const descText = escapeXml(mainTranslation);

  const arabicBlock =
    arabicLines.length > 0
      ? `  <text x="${CARD_WIDTH - PADDING_X}" y="${arabicStartY}" text-anchor="end" direction="rtl" unicode-bidi="plaintext" fill="${palette.arabicText}" font-family="${ARABIC_FONT}" font-size="21" font-weight="500">
${arabicLines
  .map(
    (line, idx) =>
      `    <tspan x="${CARD_WIDTH - PADDING_X}" dy="${idx === 0 ? 0 : arabicLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>\n`
      : '';

  const quoteBlock = `  <rect x="${PADDING_X}" y="${quoteBarTop}" width="3.5" height="${quoteBarHeight}" rx="1.75" fill="${palette.accent}" />
  <text x="${PADDING_X + 18}" y="${quoteStartY}" fill="${palette.quoteText}" font-family="${SANS_FONT}" font-size="17" font-weight="500">
${quoteLines
  .map(
    (line, idx) =>
      `    <tspan x="${PADDING_X + 18}" dy="${idx === 0 ? 0 : quoteLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>`;

  const dividerBlock = `  <line x1="${PADDING_X}" y1="${dividerY}" x2="${CARD_WIDTH - PADDING_X}" y2="${dividerY}" stroke="${palette.divider}" stroke-width="1" />`;

  const reflectionBlock =
    reflectionLines.length > 0
      ? `\n  <text x="${PADDING_X}" y="${reflectionStartY}" fill="${palette.reflectionText}" font-family="${SANS_FONT}" font-size="13.5" font-style="italic">
${reflectionLines
  .map(
    (line, idx) =>
      `    <tspan x="${PADDING_X}" dy="${idx === 0 ? 0 : reflectionLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>`
      : '';

  const moodBadgeBlock =
    moodLabel.length > 0
      ? `  <rect x="${moodX}" y="${headerY}" width="${moodWidth}" height="${badgeHeight}" rx="13" fill="${palette.moodBg}" />
  <text x="${moodX + moodWidth / 2}" y="${headerY + 17}" text-anchor="middle" fill="${palette.moodText}" font-family="${SANS_FONT}" font-size="11.5" font-weight="600">${escapeXml(moodLabel)}</text>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${cardHeight}" viewBox="0 0 ${CARD_WIDTH} ${cardHeight}" role="img" aria-label="${titleText}">
  <title>${titleText}</title>
  <desc>${descText}</desc>
  <defs>
    <linearGradient id="card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bgStart}" />
      <stop offset="100%" stop-color="${palette.bgEnd}" />
    </linearGradient>
    <clipPath id="card-clip">
      <rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${cardHeight - 1}" rx="16" />
    </clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="${CARD_WIDTH - 1}" height="${cardHeight - 1}" rx="16" fill="url(#card-bg)" stroke="${palette.border}" stroke-width="1" />
  <g clip-path="url(#card-clip)" opacity="0.07" fill="none" stroke="${palette.ornament}" stroke-width="1.5">
    <rect x="576" y="-26" width="88" height="88" rx="4" />
    <rect x="576" y="-26" width="88" height="88" rx="4" transform="rotate(45 620 18)" />
    <circle cx="620" cy="18" r="26" />
  </g>
  <rect x="${PADDING_X}" y="${headerY}" width="${badgeWidth}" height="${badgeHeight}" rx="13" fill="${palette.badgeBg}" />
  <text x="${PADDING_X + badgeWidth / 2}" y="${headerY + 17}" text-anchor="middle" fill="${palette.badgeText}" font-family="${SANS_FONT}" font-size="11" font-weight="700" letter-spacing="0.6">${escapeXml(badgeLabel)}</text>
${moodBadgeBlock}
${arabicBlock}${quoteBlock}
${dividerBlock}${reflectionBlock}
  <text x="${PADDING_X}" y="${footerTextY}" fill="${palette.footerRef}" font-family="${SANS_FONT}" font-size="13" font-weight="600">${escapeXml(quote.source.reference)}</text>
  <text x="${CARD_WIDTH - PADDING_X}" y="${footerTextY}" text-anchor="end" fill="${palette.footerMeta}" font-family="${SANS_FONT}" font-size="12">Verified · Islamic Quotes API</text>
</svg>`;
}
