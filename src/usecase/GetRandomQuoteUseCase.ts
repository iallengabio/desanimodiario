import { Quote } from '../model/entities/Quote';
import { IQuoteRepository } from '../model/repositories/IQuoteRepository';

export class GetRandomQuoteUseCase {
  constructor(private readonly quoteRepository: IQuoteRepository) {}

  execute(): Quote {
    return this.quoteRepository.getRandomQuote();
  }
}
