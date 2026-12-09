import type { Quote } from '../../modules/quotes/quote.schema';
import { HADITH_QUOTES } from './hadith';
import { QURAN_QUOTES } from './quran';
import { SCHOLAR_QUOTES } from './scholars';

export const ALL_QUOTES: readonly Quote[] = [
  ...QURAN_QUOTES,
  ...HADITH_QUOTES,
  ...SCHOLAR_QUOTES,
] as const;

export { HADITH_QUOTES, QURAN_QUOTES, SCHOLAR_QUOTES };
