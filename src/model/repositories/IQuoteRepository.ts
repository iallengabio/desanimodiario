import { Quote } from '../entities/Quote';

export interface IQuoteRepository {
  getRandomQuote(): Quote;
}
