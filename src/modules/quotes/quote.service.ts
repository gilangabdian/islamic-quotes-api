import { AppError } from '../../common/errors/app-error.js';
import {
  type DatasetMeta,
  type PaginatedMeta,
  buildPaginationMeta,
} from '../../common/utils/api-response.js';
import { DATASET_VERSION } from '../../config/constants.js';
import { type IQuoteRepository, quoteRepository } from './quote.repository.js';
import type { DailyQuoteQuery, ListQuotesQuery, Quote, RandomQuoteQuery } from './quote.schema.js';

export interface DailyMeta extends DatasetMeta {
  date: string;
}

export interface ListQuotesResult {
  items: Quote[];
  meta: PaginatedMeta;
}

export interface SingleQuoteResult {
  item: Quote;
  meta: DatasetMeta;
}

export interface DailyQuoteResult {
  item: Quote;
  meta: DailyMeta;
}

export interface QuoteService {
  listQuotes(query: ListQuotesQuery): ListQuotesResult;
  getQuoteById(id: string): SingleQuoteResult;
  getRandomQuote(query: RandomQuoteQuery): SingleQuoteResult;
  getDailyQuote(query: DailyQuoteQuery): DailyQuoteResult;
}

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;

  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }

  return hash >>> 0;
}

function matchesKeyword(quote: Quote, keywordLower: string): boolean {
  const searchableFields = [
    quote.translation.id,
    quote.translation.en,
    quote.reflection.id,
    quote.reflection.en ?? '',
    quote.source.reference,
    quote.source.book,
    quote.source.narrator ?? '',
    quote.transliteration ?? '',
    quote.arabic ?? '',
  ];

  return searchableFields.some((field) => field.toLowerCase().includes(keywordLower));
}

function filterQuotes(
  quotes: readonly Quote[],
  filters: Pick<ListQuotesQuery, 'mood' | 'type' | 'authenticity' | 'q'>,
): Quote[] {
  const keywordLower = filters.q?.toLowerCase();

  return quotes.filter((quote) => {
    if (filters.mood && !quote.moods.includes(filters.mood)) {
      return false;
    }

    if (filters.type && quote.type !== filters.type) {
      return false;
    }

    if (filters.authenticity && quote.source.authenticity !== filters.authenticity) {
      return false;
    }

    if (keywordLower && !matchesKeyword(quote, keywordLower)) {
      return false;
    }

    return true;
  });
}

export function createQuoteService(
  repo: IQuoteRepository = quoteRepository,
  randomFn: () => number = Math.random,
): QuoteService {
  return {
    listQuotes(query: ListQuotesQuery): ListQuotesResult {
      const filtered = filterQuotes(repo.findAll(), query);
      const offset = (query.page - 1) * query.limit;
      const items = filtered.slice(offset, offset + query.limit);

      return {
        items,
        meta: {
          dataset_version: DATASET_VERSION,
          pagination: buildPaginationMeta(query.page, query.limit, filtered.length),
        },
      };
    },

    getQuoteById(id: string): SingleQuoteResult {
      const item = repo.findById(id);

      if (!item) {
        throw new AppError({
          statusCode: 404,
          code: 'QUOTE_NOT_FOUND',
          message: `Quote with ID '${id}' was not found.`,
        });
      }

      return {
        item,
        meta: {
          dataset_version: DATASET_VERSION,
        },
      };
    },

    getRandomQuote(query: RandomQuoteQuery): SingleQuoteResult {
      const pool = filterQuotes(repo.findAll(), {
        mood: query.mood,
        type: query.type,
        authenticity: query.authenticity,
      });

      if (pool.length === 0) {
        throw new AppError({
          statusCode: 404,
          code: 'QUOTE_NOT_FOUND',
          message: 'No quotes match the specified filters.',
        });
      }

      const excludeSet = new Set(query.exclude);
      const eligible = pool.filter((quote) => !excludeSet.has(quote.id));
      const candidates = eligible.length > 0 ? eligible : pool;

      const rawIndex = Math.floor(randomFn() * candidates.length);
      const safeIndex = Math.min(Math.max(rawIndex, 0), candidates.length - 1);
      const selected = candidates[safeIndex];

      if (!selected) {
        throw new AppError({
          statusCode: 404,
          code: 'QUOTE_NOT_FOUND',
          message: 'No quotes match the specified filters.',
        });
      }

      return {
        item: selected,
        meta: {
          dataset_version: DATASET_VERSION,
        },
      };
    },

    getDailyQuote(query: DailyQuoteQuery): DailyQuoteResult {
      const pool = filterQuotes(repo.findAll(), { mood: query.mood });

      if (pool.length === 0) {
        throw new AppError({
          statusCode: 404,
          code: 'QUOTE_NOT_FOUND',
          message: 'No quotes match the specified mood.',
        });
      }

      const targetDate = query.date ?? new Date().toISOString().slice(0, 10);
      const hashKey = `${targetDate}:${query.mood ?? 'all'}`;
      const index = fnv1a32(hashKey) % pool.length;
      const selected = pool[index];

      if (!selected) {
        throw new AppError({
          statusCode: 404,
          code: 'QUOTE_NOT_FOUND',
          message: 'No quotes match the specified mood.',
        });
      }

      return {
        item: selected,
        meta: {
          dataset_version: DATASET_VERSION,
          date: targetDate,
        },
      };
    },
  };
}

export const quoteService: QuoteService = createQuoteService();
