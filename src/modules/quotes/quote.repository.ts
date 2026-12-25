import { ALL_QUOTES } from '../../data/quotes/index.js';
import type { Quote } from './quote.schema.js';

export interface IQuoteRepository {
  findAll(): readonly Quote[];
  findById(id: string): Quote | undefined;
}

export class StaticQuoteRepository implements IQuoteRepository {
  private readonly quotes: readonly Quote[];
  private readonly quoteMap: ReadonlyMap<string, Quote>;

  constructor(quotes: readonly Quote[] = ALL_QUOTES) {
    this.quotes = quotes;
    this.quoteMap = new Map(quotes.map((quote) => [quote.id, quote]));
  }

  findAll(): readonly Quote[] {
    return this.quotes;
  }

  findById(id: string): Quote | undefined {
    return this.quoteMap.get(id);
  }
}

export const quoteRepository: IQuoteRepository = new StaticQuoteRepository();
