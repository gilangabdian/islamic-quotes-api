import { MOODS } from '../../data/moods.js';
import type { Mood, MoodSlug } from '../moods/mood.schema.js';
import type { CardLang, CardTheme, Quote } from './quote.schema.js';

export interface RenderQuoteCardOptions {
  theme: CardTheme;
  lang: CardLang;
  reflection: boolean;
  arabic: boolean;
  badge?: boolean;
  mood?: MoodSlug;
}

type CardVariant = 'lofi' | 'modern' | 'minimal';

interface CardPalette {
  variant: CardVariant;
  bgStart: string;
  bgEnd: string;
  border: string;
  innerBorder: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  arabicText: string;
  quoteText: string;
  reflectionText: string;
  divider: string;
  footerRef: string;
  footerMeta: string;
  ornament: string;
  ornamentSoft: string;
  hillBackStart: string;
  hillBackEnd: string;
  hillFrontStart: string;
  hillFrontEnd: string;
}

const PALETTES: Record<CardTheme, CardPalette> = {
  cream: {
    variant: 'lofi',
    bgStart: '#F8F5EE',
    bgEnd: '#F4EFE4',
    border: '#DFD4BE',
    innerBorder: '#2C443B',
    accent: '#B8862B',
    badgeBg: '#EFE7D6',
    badgeText: '#4A6B5D',
    arabicText: '#2F4A3E',
    quoteText: '#1F2E28',
    reflectionText: '#53625B',
    divider: '#B8862B',
    footerRef: '#3C594D',
    footerMeta: '#21382E',
    ornament: '#D4A359',
    ornamentSoft: '#E8998D',
    hillBackStart: '#6B8E78',
    hillBackEnd: '#3E5C4B',
    hillFrontStart: '#4A6B5D',
    hillFrontEnd: '#2C443B',
  },
  matcha: {
    variant: 'lofi',
    bgStart: '#F4F8EE',
    bgEnd: '#EAF2DF',
    border: '#C6DAB5',
    innerBorder: '#47683B',
    accent: '#5E884B',
    badgeBg: '#E1EED3',
    badgeText: '#3A5E2F',
    arabicText: '#355A2B',
    quoteText: '#233524',
    reflectionText: '#4E654D',
    divider: '#79A263',
    footerRef: '#3F6634',
    footerMeta: '#243E1E',
    ornament: '#7BA364',
    ornamentSoft: '#F3C954',
    hillBackStart: '#96BE79',
    hillBackEnd: '#689352',
    hillFrontStart: '#6F9A58',
    hillFrontEnd: '#466B37',
  },
  twilight: {
    variant: 'lofi',
    bgStart: '#1B2642',
    bgEnd: '#24345A',
    border: '#3B4E7E',
    innerBorder: '#F2D58B',
    accent: '#F2D58B',
    badgeBg: '#2A3A63',
    badgeText: '#F6DE9D',
    arabicText: '#F7E1A5',
    quoteText: '#F6F0E4',
    reflectionText: '#C5CEE3',
    divider: '#E6C673',
    footerRef: '#F2D58B',
    footerMeta: '#D3DDF4',
    ornament: '#F2D58B',
    ornamentSoft: '#FFF6DB',
    hillBackStart: '#3D5388',
    hillBackEnd: '#26365E',
    hillFrontStart: '#141D36',
    hillFrontEnd: '#0D1426',
  },
  emerald: {
    variant: 'modern',
    bgStart: '#062c22',
    bgEnd: '#0d4a38',
    border: '#1f6f57',
    innerBorder: '#1f6f57',
    accent: '#e2b857',
    badgeBg: '#125943',
    badgeText: '#f7df9c',
    arabicText: '#f8e6b4',
    quoteText: '#f4f9f6',
    reflectionText: '#b8d7ca',
    divider: '#1e634e',
    footerRef: '#e2b857',
    footerMeta: '#9ec7b7',
    ornament: '#e2b857',
    ornamentSoft: '#125943',
    hillBackStart: '#125943',
    hillBackEnd: '#062c22',
    hillFrontStart: '#0d4a38',
    hillFrontEnd: '#062c22',
  },
  dark: {
    variant: 'modern',
    bgStart: '#0d1117',
    bgEnd: '#161b22',
    border: '#30363d',
    innerBorder: '#30363d',
    accent: '#34d399',
    badgeBg: '#132f28',
    badgeText: '#6ee7b7',
    arabicText: '#a7f3d0',
    quoteText: '#f0f6fc',
    reflectionText: '#9ca8b6',
    divider: '#262c36',
    footerRef: '#34d399',
    footerMeta: '#8b949e',
    ornament: '#34d399',
    ornamentSoft: '#132f28',
    hillBackStart: '#132f28',
    hillBackEnd: '#0d1117',
    hillFrontStart: '#161b22',
    hillFrontEnd: '#0d1117',
  },
  light: {
    variant: 'modern',
    bgStart: '#ffffff',
    bgEnd: '#f4faf7',
    border: '#d3e5dc',
    innerBorder: '#d3e5dc',
    accent: '#0f6b4f',
    badgeBg: '#e4f3ec',
    badgeText: '#0c5942',
    arabicText: '#0b4f3a',
    quoteText: '#13261f',
    reflectionText: '#4a6359',
    divider: '#dcebe3',
    footerRef: '#0f6b4f',
    footerMeta: '#5c756b',
    ornament: '#0f6b4f',
    ornamentSoft: '#e4f3ec',
    hillBackStart: '#e4f3ec',
    hillBackEnd: '#f4faf7',
    hillFrontStart: '#dcebe3',
    hillFrontEnd: '#f4faf7',
  },
  clear: {
    variant: 'minimal',
    bgStart: '#F7F7F7',
    bgEnd: '#F7F7F7',
    border: '#EAEAEA',
    innerBorder: '#EAEAEA',
    accent: '#1E2022',
    badgeBg: 'transparent',
    badgeText: '#686D73',
    arabicText: '#1A1C1E',
    quoteText: '#1E2022',
    reflectionText: '#5C6166',
    divider: '#E2E4E7',
    footerRef: '#2B2E31',
    footerMeta: '#8B9096',
    ornament: '#1E2022',
    ornamentSoft: '#EAEAEA',
    hillBackStart: '#F7F7F7',
    hillBackEnd: '#F7F7F7',
    hillFrontStart: '#F7F7F7',
    hillFrontEnd: '#F7F7F7',
  },
  ink: {
    variant: 'minimal',
    bgStart: '#121417',
    bgEnd: '#121417',
    border: '#242830',
    innerBorder: '#242830',
    accent: '#ECEFF1',
    badgeBg: 'transparent',
    badgeText: '#9AA3AE',
    arabicText: '#F4F6F8',
    quoteText: '#ECEFF1',
    reflectionText: '#A8B1BC',
    divider: '#2B303A',
    footerRef: '#D0D6DD',
    footerMeta: '#747D88',
    ornament: '#ECEFF1',
    ornamentSoft: '#242830',
    hillBackStart: '#121417',
    hillBackEnd: '#121417',
    hillFrontStart: '#121417',
    hillFrontEnd: '#121417',
  },
  paper: {
    variant: 'minimal',
    bgStart: '#F6F1E8',
    bgEnd: '#F2ECE1',
    border: '#E3DACB',
    innerBorder: '#E3DACB',
    accent: '#25211C',
    badgeBg: 'transparent',
    badgeText: '#756A5D',
    arabicText: '#211D18',
    quoteText: '#25211C',
    reflectionText: '#5E554B',
    divider: '#DDD3C2',
    footerRef: '#3B342C',
    footerMeta: '#8A7F72',
    ornament: '#25211C',
    ornamentSoft: '#E3DACB',
    hillBackStart: '#F6F1E8',
    hillBackEnd: '#F2ECE1',
    hillFrontStart: '#F6F1E8',
    hillFrontEnd: '#F2ECE1',
  },
};

const MOOD_BY_SLUG = new Map<MoodSlug, Mood>(MOODS.map((mood) => [mood.slug, mood]));

// Arabic harakat, superscribed alef, and Quranic waqaf/annotation marks carry zero horizontal advance width
const ARABIC_DIACRITICS_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;

const LOFI_WIDTH = 760;
const LOFI_CENTER_X = LOFI_WIDTH / 2;
const MODERN_WIDTH = 680;
const MODERN_CENTER_X = MODERN_WIDTH / 2;
const MINIMAL_WIDTH = 720;

const SANS_FONT =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";
const SERIF_FONT = "Georgia, 'Palatino Linotype', 'Times New Roman', serif";
const ARABIC_FONT = "'Amiri', 'Traditional Arabic', 'Geeza Pro', 'Tahoma', serif";

export function escapeXml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function getArabicVisualLength(input: string): number {
  return input.replace(ARABIC_DIACRITICS_REGEX, '').length;
}

function truncateLineWithEllipsis(line: string, maxChars: number): string {
  const trimmed = line.trim();
  if (trimmed.length <= maxChars - 1) {
    return `${trimmed}…`;
  }
  return `${trimmed.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

export function wrapText(
  input: string,
  maxCharsPerLine: number,
  maxLines: number = Number.POSITIVE_INFINITY,
): string[] {
  const normalized = input.replace(/\s+/g, ' ').trim();
  if (normalized.length === 0 || maxCharsPerLine <= 0 || maxLines <= 0) {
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
      current = '';
    }

    if (word.length <= maxCharsPerLine) {
      current = word;
      continue;
    }

    let remaining = word;
    while (remaining.length > maxCharsPerLine) {
      lines.push(remaining.slice(0, maxCharsPerLine));
      remaining = remaining.slice(maxCharsPerLine);
      if (lines.length === maxLines) {
        truncated = true;
        remaining = '';
        break;
      }
    }
    if (truncated) {
      break;
    }
    current = remaining;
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

/**
 * Wraps Arabic text using visual base-letter width (ignoring harakat/waqaf combining marks)
 * and never truncates verses or hadiths with an ellipsis.
 */
export function wrapArabicText(input: string, maxVisualCharsPerLine: number): string[] {
  const normalized = input.replace(/\s+/g, ' ').trim();
  if (normalized.length === 0 || maxVisualCharsPerLine <= 0) {
    return [];
  }

  const words = normalized.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current.length === 0 ? word : `${current} ${word}`;
    if (getArabicVisualLength(candidate) <= maxVisualCharsPerLine || current.length === 0) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current.length > 0) {
    lines.push(current);
  }

  return lines;
}

function resolveMoodLabel(quote: Quote, lang: CardLang, requestedMood?: MoodSlug): string {
  const primaryMood = requestedMood ?? quote.moods[0];
  if (!primaryMood) {
    return '';
  }

  const entry = MOOD_BY_SLUG.get(primaryMood);
  if (entry) {
    return entry.label[lang];
  }

  return primaryMood.charAt(0).toUpperCase() + primaryMood.slice(1);
}

function formatSourceReference(quote: Quote, lang: CardLang): string {
  if (quote.type === 'hadith') {
    const grade =
      quote.source.authenticity === 'sahih' ? (lang === 'id' ? 'Shahih' : 'Sahih') : 'Hasan';
    return `${quote.source.reference} · ${grade}`;
  }

  return quote.source.reference;
}

function renderSparkle(cx: number, cy: number, r: number, color: string, opacity: number): string {
  const inner = r * 0.28;
  return `<path d="M${cx} ${cy - r} L${cx + inner} ${cy - inner} L${cx + r} ${cy} L${cx + inner} ${cy + inner} L${cx} ${cy + r} L${cx - inner} ${cy + inner} L${cx - r} ${cy} L${cx - inner} ${cy - inner} Z" fill="${color}" opacity="${opacity}" />`;
}

function renderDaisy(cx: number, cy: number, scale: number, outline: string): string {
  const r = 4.4 * scale;
  const dist = 5.2 * scale;
  return `<g transform="translate(${cx} ${cy})">
      <circle cx="0" cy="${-dist}" r="${r}" fill="#ffffff" stroke="${outline}" stroke-width="0.9" />
      <circle cx="${dist * 0.95}" cy="${-dist * 0.3}" r="${r}" fill="#ffffff" stroke="${outline}" stroke-width="0.9" />
      <circle cx="${dist * 0.58}" cy="${dist * 0.8}" r="${r}" fill="#ffffff" stroke="${outline}" stroke-width="0.9" />
      <circle cx="${-dist * 0.58}" cy="${dist * 0.8}" r="${r}" fill="#ffffff" stroke="${outline}" stroke-width="0.9" />
      <circle cx="${-dist * 0.95}" cy="${-dist * 0.3}" r="${r}" fill="#ffffff" stroke="${outline}" stroke-width="0.9" />
      <circle cx="0" cy="0" r="${3.4 * scale}" fill="#F3C954" />
    </g>`;
}

/**
 * Isolated background art helper per Cozy Lo-Fi theme.
 * Replace any theme branch here with Figma "Copy as SVG" paths without touching text/wrap/RTL logic.
 */
function renderLofiBackgroundArt(
  theme: CardTheme,
  palette: CardPalette,
  cardHeight: number,
  hillZoneTop: number,
): string {
  const backBase = hillZoneTop + 28;
  const frontBase = hillZoneTop + 44;

  const layeredHills = `    <path d="M0 ${backBase} Q165 ${hillZoneTop} 350 ${backBase - 6} T620 ${hillZoneTop + 8} T${LOFI_WIDTH} ${backBase - 10} L${LOFI_WIDTH} ${cardHeight} L0 ${cardHeight} Z" fill="url(#hill-back)" />
    <path d="M0 ${frontBase} Q215 ${hillZoneTop + 20} 430 ${frontBase - 2} T${LOFI_WIDTH} ${hillZoneTop + 28} L${LOFI_WIDTH} ${cardHeight} L0 ${cardHeight} Z" fill="url(#hill-front)" />`;

  if (theme === 'cream') {
    return `  <g clip-path="url(#card-clip)">
${layeredHills}
    <g stroke="#B8862B" stroke-opacity="0.58" stroke-width="1.4" stroke-linecap="round">
      <line x1="674" y1="12" x2="674" y2="56" />
      <line x1="712" y1="12" x2="712" y2="40" />
    </g>
    <polygon points="674,56 666,66 668,85 680,85 682,66" fill="${palette.ornament}" fill-opacity="0.72" />
    <circle cx="674" cy="74" r="3" fill="#FFF8E7" />
    <path d="M712 40 A11 11 0 1 0 722 56 A8.5 8.5 0 1 1 712 40 Z" fill="${palette.ornament}" fill-opacity="0.78" />
    ${renderSparkle(648, 46, 3.8, palette.ornament, 0.52)}
    <g fill="none">
      <path d="M12 78 Q64 66 116 24" stroke="#6B4F3B" stroke-opacity="0.45" stroke-width="1.9" stroke-linecap="round" />
      <path d="M52 62 Q40 48 54 44 Q62 54 52 62 Z" fill="#7A9A7E" fill-opacity="0.5" />
      <path d="M84 44 Q98 46 94 34 Q82 34 84 44 Z" fill="#7A9A7E" fill-opacity="0.48" />
      <circle cx="66" cy="52" r="5" fill="${palette.ornamentSoft}" fill-opacity="0.68" />
      <circle cx="90" cy="40" r="4" fill="${palette.ornamentSoft}" fill-opacity="0.58" />
      <circle cx="44" cy="66" r="4.4" fill="${palette.ornamentSoft}" fill-opacity="0.62" />
      <circle cx="66" cy="52" r="1.6" fill="#F8E7B8" fill-opacity="0.9" />
      <circle cx="90" cy="40" r="1.3" fill="#F8E7B8" fill-opacity="0.9" />
    </g>
  </g>`;
  }

  if (theme === 'matcha') {
    return `  <g clip-path="url(#card-clip)">
${layeredHills}
    <g fill="none">
      <path d="M12 78 Q62 68 112 28" stroke="#537645" stroke-opacity="0.48" stroke-width="1.8" stroke-linecap="round" />
      <path d="M36 70 Q50 56 64 60 Q52 74 36 70 Z" fill="#9BC07F" fill-opacity="0.7" />
      <path d="M74 52 Q88 44 98 54 Q84 62 74 52 Z" fill="#88B16D" fill-opacity="0.68" />
      ${renderDaisy(58, 48, 0.96, '#81A868')}
      ${renderDaisy(88, 38, 0.72, '#81A868')}
      ${renderDaisy(40, 66, 0.66, '#81A868')}
    </g>
    <g fill="none">
      <g stroke="#7CA463" stroke-opacity="0.24" stroke-width="1.1">
        <rect x="702" y="34" width="24" height="24" rx="2" />
        <rect x="702" y="34" width="24" height="24" rx="2" transform="rotate(45 714 46)" />
      </g>
      <path d="M713 37 A10 10 0 1 0 722.5 51.5 A7.8 7.8 0 1 1 713 37 Z" fill="#C89E44" fill-opacity="0.82" />
      <path d="M748 76 Q712 72 674 48" stroke="#537645" stroke-opacity="0.45" stroke-width="1.7" stroke-linecap="round" />
      <path d="M726 71 Q714 58 702 63 Q712 75 726 71 Z" fill="#9BC07F" fill-opacity="0.7" />
      <path d="M695 60 Q682 52 675 61 Q687 68 695 60 Z" fill="#88B16D" fill-opacity="0.68" />
      ${renderDaisy(672, 46, 0.68, '#81A868')}
      ${renderSparkle(689, 32, 3.2, '#C89E44', 0.62)}
      ${renderSparkle(735, 31, 2.3, '#81A868', 0.52)}
    </g>
  </g>`;
  }

  // twilight: clean layered midnight dunes + golden lantern & crescent moon + soft starlight
  return `  <g clip-path="url(#card-clip)">
${layeredHills}
    <g stroke="${palette.ornament}" stroke-opacity="0.52" stroke-width="1.35" stroke-linecap="round">
      <line x1="674" y1="12" x2="674" y2="54" />
    </g>
    <polygon points="674,54 667,64 669,82 679,82 681,64" fill="${palette.ornament}" fill-opacity="0.72" />
    <circle cx="674" cy="72" r="3" fill="${palette.ornamentSoft}" />
    <path d="M712 38 A12 12 0 1 0 723 55 A9.2 9.2 0 1 1 712 38 Z" fill="${palette.ornament}" fill-opacity="0.88" />
    ${renderSparkle(648, 42, 4.4, palette.ornament, 0.72)}
    ${renderSparkle(54, 44, 5.2, palette.ornament, 0.7)}
    ${renderSparkle(86, 60, 3.6, palette.ornament, 0.5)}
    <circle cx="106" cy="36" r="1.5" fill="${palette.ornament}" opacity="0.45" />
    <circle cx="634" cy="58" r="1.4" fill="${palette.ornament}" opacity="0.42" />
    <circle cx="728" cy="68" r="1.4" fill="${palette.ornament}" opacity="0.38" />
  </g>`;
}

/**
 * Renders each Arabic line as an isolated <text> element (never multi-<tspan> inside one RTL <text>)
 * to prevent Chromium BiDi horizontal drift across Uthmani waqaf marks.
 */
function renderIsolatedArabicLines(
  arabicLines: string[],
  anchorX: number,
  startY: number,
  lineHeight: number,
  fontSize: number,
  color: string,
  textAnchor: 'middle' | 'end' = 'middle',
): string {
  if (arabicLines.length === 0) {
    return '';
  }

  return `${arabicLines
    .map(
      (line, idx) =>
        `  <text x="${anchorX}" y="${startY + idx * lineHeight}" text-anchor="${textAnchor}" direction="rtl" unicode-bidi="isolate" fill="${color}" font-family="${ARABIC_FONT}" font-size="${fontSize}" font-weight="500">${escapeXml(line)}</text>`,
    )
    .join('\n')}\n`;
}

function renderLofiCard(
  quote: Quote,
  options: RenderQuoteCardOptions,
  palette: CardPalette,
): string {
  const showBadge = options.badge ?? true;
  const moodLabel = showBadge ? resolveMoodLabel(quote, options.lang, options.mood) : '';
  const moodPillText = moodLabel.length > 0 ? `✦  ${moodLabel}` : '';
  const sourceReference = formatSourceReference(quote, options.lang);

  const arabicLines = options.arabic && quote.arabic ? wrapArabicText(quote.arabic, 40) : [];
  const mainTranslation = quote.translation[options.lang];
  const quoteLines = wrapText(`“${mainTranslation}”`, 56);

  const reflectionSource =
    options.lang === 'en' ? (quote.reflection.en ?? quote.reflection.id) : quote.reflection.id;
  const reflectionLines = options.reflection ? wrapText(reflectionSource, 70) : [];

  const headerY = 34;
  const pillHeight = 26;
  let cursorY = moodPillText.length > 0 ? headerY + pillHeight + 34 : 58;

  const arabicStartY = cursorY + 18;
  const arabicLineHeight = 40;
  if (arabicLines.length > 0) {
    cursorY += arabicLines.length * arabicLineHeight + 18;
  }

  const quoteStartY = cursorY + 16;
  const quoteLineHeight = 32;
  cursorY += quoteLines.length * quoteLineHeight + 16;

  const dividerY = cursorY;
  cursorY += 22;

  const refLineY = cursorY + 10;
  cursorY += 24;

  let reflectionStartY = 0;
  const reflectionLineHeight = 21;
  if (reflectionLines.length > 0) {
    reflectionStartY = cursorY + 12;
    cursorY += reflectionLines.length * reflectionLineHeight + 16;
  }

  // Guarantee clean paper space above the watercolor hills so reflection never overlaps hills
  const hillZoneTop = Math.max(cursorY + 22, 232);
  const footerMetaY = hillZoneTop + 58;
  const cardHeight = footerMetaY + 24;

  const pillWidth =
    moodPillText.length > 0 ? Math.max(108, Math.round(moodPillText.length * 7.8 + 28)) : 0;
  const pillX = Math.round(LOFI_CENTER_X - pillWidth / 2);

  const titleText = escapeXml(`${quote.source.reference} — Islamic Quotes API`);
  const descText = escapeXml(mainTranslation);

  const moodPillBlock =
    moodPillText.length > 0
      ? `  <rect x="${pillX}" y="${headerY}" width="${pillWidth}" height="${pillHeight}" rx="13" fill="${palette.badgeBg}" />
  <text x="${LOFI_CENTER_X}" y="${headerY + 17}" text-anchor="middle" fill="${palette.badgeText}" font-family="${SANS_FONT}" font-size="11.5" font-weight="600" letter-spacing="0.4">${escapeXml(moodPillText)}</text>\n`
      : '';

  const arabicBlock = renderIsolatedArabicLines(
    arabicLines,
    LOFI_CENTER_X,
    arabicStartY,
    arabicLineHeight,
    24,
    palette.arabicText,
  );

  const quoteBlock = `  <text x="${LOFI_CENTER_X}" y="${quoteStartY}" text-anchor="middle" fill="${palette.quoteText}" font-family="${SERIF_FONT}" font-size="21" font-style="italic" font-weight="400">
${quoteLines
  .map(
    (line, idx) =>
      `    <tspan x="${LOFI_CENTER_X}" dy="${idx === 0 ? 0 : quoteLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>`;

  const dividerBlock = `  <g>
    <line x1="304" y1="${dividerY}" x2="366" y2="${dividerY}" stroke="${palette.divider}" stroke-opacity="0.48" stroke-width="1" stroke-linecap="round" />
    ${renderSparkle(LOFI_CENTER_X, dividerY, 4.2, palette.accent, 0.8)}
    <line x1="394" y1="${dividerY}" x2="456" y2="${dividerY}" stroke="${palette.divider}" stroke-opacity="0.48" stroke-width="1" stroke-linecap="round" />
  </g>`;

  const reflectionBlock =
    reflectionLines.length > 0
      ? `\n  <text x="${LOFI_CENTER_X}" y="${reflectionStartY}" text-anchor="middle" fill="${palette.reflectionText}" font-family="${SANS_FONT}" font-size="13.5">
${reflectionLines
  .map(
    (line, idx) =>
      `    <tspan x="${LOFI_CENTER_X}" dy="${idx === 0 ? 0 : reflectionLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>`
      : '';

  const isDarkLofi = options.theme === 'twilight';
  const grainOpacity = isDarkLofi ? '0.035' : '0.045';
  const innerStrokeOpacity = isDarkLofi ? '0.2' : '0.16';
  const innerDashAttr = options.theme === 'matcha' ? ' stroke-dasharray="4 6"' : '';
  const hillBackTopOpacity = isDarkLofi ? '0.26' : '0.14';
  const hillBackBottomOpacity = isDarkLofi ? '0.42' : '0.25';
  const hillFrontTopOpacity = isDarkLofi ? '0.38' : '0.2';
  const hillFrontBottomOpacity = isDarkLofi ? '0.62' : '0.34';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${LOFI_WIDTH}" height="${cardHeight}" viewBox="0 0 ${LOFI_WIDTH} ${cardHeight}" fill="none" role="img" aria-label="${titleText}">
  <title>${titleText}</title>
  <desc>${descText}</desc>
  <defs>
    <linearGradient id="card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bgStart}" />
      <stop offset="100%" stop-color="${palette.bgEnd}" />
    </linearGradient>
    <linearGradient id="hill-back" x1="${LOFI_CENTER_X}" y1="${hillZoneTop}" x2="${LOFI_CENTER_X}" y2="${cardHeight}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${palette.hillBackStart}" stop-opacity="${hillBackTopOpacity}" />
      <stop offset="100%" stop-color="${palette.hillBackEnd}" stop-opacity="${hillBackBottomOpacity}" />
    </linearGradient>
    <linearGradient id="hill-front" x1="${LOFI_CENTER_X}" y1="${hillZoneTop + 20}" x2="${LOFI_CENTER_X}" y2="${cardHeight}" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${palette.hillFrontStart}" stop-opacity="${hillFrontTopOpacity}" />
      <stop offset="100%" stop-color="${palette.hillFrontEnd}" stop-opacity="${hillFrontBottomOpacity}" />
    </linearGradient>
    <filter id="paper-grain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" stitchTiles="stitch" result="noise" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.22 0 0 0 0 0.18 0 0 0 ${grainOpacity} 0" in="noise" />
    </filter>
    <clipPath id="card-clip">
      <rect x="0.5" y="0.5" width="${LOFI_WIDTH - 1}" height="${cardHeight - 1}" rx="24" />
    </clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="${LOFI_WIDTH - 1}" height="${cardHeight - 1}" rx="24" fill="url(#card-bg)" stroke="${palette.border}" stroke-width="1" />
  <rect x="12" y="12" width="${LOFI_WIDTH - 24}" height="${cardHeight - 24}" rx="18" fill="none" stroke="${palette.innerBorder}" stroke-opacity="${innerStrokeOpacity}" stroke-width="1.3"${innerDashAttr} />
${renderLofiBackgroundArt(options.theme, palette, cardHeight, hillZoneTop)}
${moodPillBlock}${arabicBlock}${quoteBlock}
${dividerBlock}
  <text x="${LOFI_CENTER_X}" y="${refLineY}" text-anchor="middle" fill="${palette.footerRef}" font-family="${SANS_FONT}" font-size="12.5" font-weight="600" letter-spacing="1.4">${escapeXml(sourceReference.toUpperCase())}</text>${reflectionBlock}
  <text x="${LOFI_CENTER_X}" y="${footerMetaY}" text-anchor="middle" fill="${palette.footerMeta}" font-family="${SANS_FONT}" font-size="11.5" font-weight="500" letter-spacing="0.8">islamic quotes api</text>
  <rect width="${LOFI_WIDTH}" height="${cardHeight}" rx="24" fill="transparent" filter="url(#paper-grain)" clip-path="url(#card-clip)" pointer-events="none" />
</svg>`;
}

function renderModernCard(
  quote: Quote,
  options: RenderQuoteCardOptions,
  palette: CardPalette,
): string {
  const paddingX = 36;
  const showBadge = options.badge ?? true;
  const moodLabel = showBadge ? resolveMoodLabel(quote, options.lang, options.mood) : '';
  const moodPillText = moodLabel.length > 0 ? `✦  ${moodLabel}` : '';
  const sourceReference = formatSourceReference(quote, options.lang);

  const arabicLines = options.arabic && quote.arabic ? wrapArabicText(quote.arabic, 36) : [];
  const mainTranslation = quote.translation[options.lang];
  const quoteLines = wrapText(`“${mainTranslation}”`, 60);

  const reflectionSource =
    options.lang === 'en' ? (quote.reflection.en ?? quote.reflection.id) : quote.reflection.id;
  const reflectionLines = options.reflection ? wrapText(reflectionSource, 74) : [];

  const headerY = 26;
  const badgeHeight = 26;
  let cursorY = moodPillText.length > 0 ? headerY + badgeHeight + 28 : 42;

  const arabicStartY = cursorY + 18;
  const arabicLineHeight = 38;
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

  const pillWidth =
    moodPillText.length > 0 ? Math.max(96, Math.round(moodPillText.length * 7.6 + 26)) : 0;

  const titleText = escapeXml(`${quote.source.reference} — Islamic Quotes API`);
  const descText = escapeXml(mainTranslation);

  const moodBadgeBlock =
    moodPillText.length > 0
      ? `  <rect x="${paddingX}" y="${headerY}" width="${pillWidth}" height="${badgeHeight}" rx="13" fill="${palette.badgeBg}" />
  <text x="${paddingX + pillWidth / 2}" y="${headerY + 17}" text-anchor="middle" fill="${palette.badgeText}" font-family="${SANS_FONT}" font-size="11.5" font-weight="600" letter-spacing="0.4">${escapeXml(moodPillText)}</text>\n`
      : '';

  const arabicBlock = renderIsolatedArabicLines(
    arabicLines,
    MODERN_CENTER_X,
    arabicStartY,
    arabicLineHeight,
    22,
    palette.arabicText,
  );

  const quoteBlock = `  <rect x="${paddingX}" y="${quoteBarTop}" width="3.5" height="${quoteBarHeight}" rx="1.75" fill="${palette.accent}" />
  <text x="${paddingX + 18}" y="${quoteStartY}" fill="${palette.quoteText}" font-family="${SANS_FONT}" font-size="17" font-weight="500">
${quoteLines
  .map(
    (line, idx) =>
      `    <tspan x="${paddingX + 18}" dy="${idx === 0 ? 0 : quoteLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>`;

  const dividerBlock = `  <line x1="${paddingX}" y1="${dividerY}" x2="${MODERN_WIDTH - paddingX}" y2="${dividerY}" stroke="${palette.divider}" stroke-width="1" />`;

  const reflectionBlock =
    reflectionLines.length > 0
      ? `\n  <text x="${paddingX}" y="${reflectionStartY}" fill="${palette.reflectionText}" font-family="${SANS_FONT}" font-size="13.5" font-style="italic">
${reflectionLines
  .map(
    (line, idx) =>
      `    <tspan x="${paddingX}" dy="${idx === 0 ? 0 : reflectionLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${MODERN_WIDTH}" height="${cardHeight}" viewBox="0 0 ${MODERN_WIDTH} ${cardHeight}" fill="none" role="img" aria-label="${titleText}">
  <title>${titleText}</title>
  <desc>${descText}</desc>
  <defs>
    <linearGradient id="card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bgStart}" />
      <stop offset="100%" stop-color="${palette.bgEnd}" />
    </linearGradient>
    <clipPath id="card-clip">
      <rect x="0.5" y="0.5" width="${MODERN_WIDTH - 1}" height="${cardHeight - 1}" rx="16" />
    </clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="${MODERN_WIDTH - 1}" height="${cardHeight - 1}" rx="16" fill="url(#card-bg)" stroke="${palette.border}" stroke-width="1" />
  <g clip-path="url(#card-clip)" opacity="0.07" fill="none" stroke="${palette.ornament}" stroke-width="1.5">
    <rect x="576" y="-26" width="88" height="88" rx="4" />
    <rect x="576" y="-26" width="88" height="88" rx="4" transform="rotate(45 620 18)" />
    <circle cx="620" cy="18" r="26" />
  </g>
${moodBadgeBlock}${arabicBlock}${quoteBlock}
${dividerBlock}${reflectionBlock}
  <text x="${paddingX}" y="${footerTextY}" fill="${palette.footerRef}" font-family="${SANS_FONT}" font-size="13" font-weight="600">${escapeXml(sourceReference)}</text>
  <text x="${MODERN_WIDTH - paddingX}" y="${footerTextY}" text-anchor="end" fill="${palette.footerMeta}" font-family="${SANS_FONT}" font-size="12">islamic quotes api</text>
</svg>`;
}

function renderMinimalCard(
  quote: Quote,
  options: RenderQuoteCardOptions,
  palette: CardPalette,
): string {
  const paddingX = 80;
  const showBadge = options.badge ?? false;
  const moodLabel = showBadge ? resolveMoodLabel(quote, options.lang, options.mood) : '';
  const moodEyebrowText = moodLabel.length > 0 ? `✦  ${moodLabel}` : '';
  const sourceReference = `[${formatSourceReference(quote, options.lang)}]`;

  const arabicLines = options.arabic && quote.arabic ? wrapArabicText(quote.arabic, 34) : [];
  const mainTranslation = quote.translation[options.lang];
  const quoteLines = wrapText(mainTranslation, 52);

  const reflectionSource =
    options.lang === 'en' ? (quote.reflection.en ?? quote.reflection.id) : quote.reflection.id;
  const reflectionLines = options.reflection ? wrapText(reflectionSource, 66) : [];

  const eyebrowY = 52;
  let cursorY = moodEyebrowText.length > 0 ? eyebrowY + 34 : 68;

  const arabicStartY = cursorY + 20;
  const arabicLineHeight = 40;
  if (arabicLines.length > 0) {
    cursorY += arabicLines.length * arabicLineHeight + 24;
  }

  const quoteStartY = cursorY + 18;
  const quoteLineHeight = 32;
  cursorY += quoteLines.length * quoteLineHeight + 20;

  const refLineY = cursorY + 14;
  cursorY += 28;

  let reflectionStartY = 0;
  const reflectionLineHeight = 22;
  if (reflectionLines.length > 0) {
    reflectionStartY = cursorY + 18;
    cursorY += reflectionLines.length * reflectionLineHeight + 24;
  }

  const footerMetaY = Math.max(cursorY + 34, 240);
  const cardHeight = footerMetaY + 36;

  const titleText = escapeXml(`${quote.source.reference} — Islamic Quotes API`);
  const descText = escapeXml(mainTranslation);

  const hasPaperGrain = options.theme === 'paper';

  const defsBlock = hasPaperGrain
    ? `  <defs>
    <linearGradient id="card-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bgStart}" />
      <stop offset="100%" stop-color="${palette.bgEnd}" />
    </linearGradient>
    <filter id="paper-grain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" result="noise" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.22 0 0 0 0 0.18 0 0 0 0.048 0" in="noise" />
    </filter>
    <clipPath id="card-clip">
      <rect x="0.5" y="0.5" width="${MINIMAL_WIDTH - 1}" height="${cardHeight - 1}" rx="16" />
    </clipPath>
  </defs>`
    : '';

  const bgFill = hasPaperGrain ? 'url(#card-bg)' : palette.bgStart;

  const moodEyebrowBlock =
    moodEyebrowText.length > 0
      ? `  <text x="${paddingX}" y="${eyebrowY}" fill="${palette.badgeText}" font-family="${SANS_FONT}" font-size="11.5" font-weight="600" letter-spacing="0.9">${escapeXml(moodEyebrowText)}</text>\n`
      : '';

  // In SVG RTL, text-anchor="end" anchors the physical LEFT edge at x=paddingX,
  // aligning Arabic lines cleanly with the left-aligned italic serif quote below.
  const arabicBlock = renderIsolatedArabicLines(
    arabicLines,
    paddingX,
    arabicStartY,
    arabicLineHeight,
    24,
    palette.arabicText,
    'end',
  );

  const quoteBlock = `  <text x="${paddingX}" y="${quoteStartY}" fill="${palette.quoteText}" font-family="${SERIF_FONT}" font-size="20" font-style="italic" font-weight="400">
${quoteLines
  .map(
    (line, idx) =>
      `    <tspan x="${paddingX}" dy="${idx === 0 ? 0 : quoteLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>`;

  const reflectionBlock =
    reflectionLines.length > 0
      ? `\n  <text x="${paddingX}" y="${reflectionStartY}" fill="${palette.reflectionText}" font-family="${SANS_FONT}" font-size="13.5">
${reflectionLines
  .map(
    (line, idx) =>
      `    <tspan x="${paddingX}" dy="${idx === 0 ? 0 : reflectionLineHeight}">${escapeXml(line)}</tspan>`,
  )
  .join('\n')}
  </text>`
      : '';

  const grainOverlay = hasPaperGrain
    ? `\n  <rect width="${MINIMAL_WIDTH}" height="${cardHeight}" rx="16" fill="transparent" filter="url(#paper-grain)" clip-path="url(#card-clip)" pointer-events="none" />`
    : '';

  const defsSection = defsBlock.length > 0 ? `\n${defsBlock}` : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${MINIMAL_WIDTH}" height="${cardHeight}" viewBox="0 0 ${MINIMAL_WIDTH} ${cardHeight}" fill="none" role="img" aria-label="${titleText}">
  <title>${titleText}</title>
  <desc>${descText}</desc>${defsSection}
  <rect x="0.5" y="0.5" width="${MINIMAL_WIDTH - 1}" height="${cardHeight - 1}" rx="16" fill="${bgFill}" stroke="${palette.border}" stroke-width="1" />
${moodEyebrowBlock}${arabicBlock}${quoteBlock}
  <text x="${paddingX}" y="${refLineY}" fill="${palette.footerRef}" font-family="${SERIF_FONT}" font-size="17" font-style="italic" font-weight="400">${escapeXml(sourceReference)}</text>${reflectionBlock}
  <text x="${paddingX}" y="${footerMetaY}" fill="${palette.footerMeta}" font-family="${SANS_FONT}" font-size="11" letter-spacing="0.8">islamic quotes api</text>${grainOverlay}
</svg>`;
}

export function renderQuoteCardSvg(quote: Quote, options: RenderQuoteCardOptions): string {
  const palette = PALETTES[options.theme];
  if (palette.variant === 'lofi') {
    return renderLofiCard(quote, options, palette);
  }
  if (palette.variant === 'minimal') {
    return renderMinimalCard(quote, options, palette);
  }
  return renderModernCard(quote, options, palette);
}
