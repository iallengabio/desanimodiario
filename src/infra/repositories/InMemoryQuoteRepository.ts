import { Quote } from '../../model/entities/Quote';
import { IQuoteRepository } from '../../model/repositories/IQuoteRepository';
import { PASTEL_COLORS, QUOTES } from '../data/quotesData';

export class InMemoryQuoteRepository implements IQuoteRepository {
  getRandomQuote(): Quote {
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    const randomColor = PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
    
    return {
      text: randomQuote,
      backgroundColor: randomColor,
    };
  }
}
