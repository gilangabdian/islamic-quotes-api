import type { Quote } from '../../modules/quotes/quote.schema.js';
import { HADITH_QUOTES } from './hadith.js';
import { QURAN_QUOTES } from './quran.js';
import { SCHOLAR_QUOTES } from './scholars.js';

export const ALL_QUOTES: readonly Quote[] = [
  ...QURAN_QUOTES,
  ...HADITH_QUOTES,
  ...SCHOLAR_QUOTES,
] as const;

export { HADITH_QUOTES, QURAN_QUOTES, SCHOLAR_QUOTES };
