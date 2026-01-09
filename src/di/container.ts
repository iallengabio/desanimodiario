import { InMemoryQuoteRepository } from '../infra/repositories/InMemoryQuoteRepository';
import { ExpoShareService } from '../infra/services/ExpoShareService';
import { IQuoteRepository } from '../model/repositories/IQuoteRepository';
import { IShareService } from '../model/services/IShareService';

class DIContainer {
  private static _quoteRepository: IQuoteRepository;
  private static _shareService: IShareService;

  static get quoteRepository(): IQuoteRepository {
    if (!this._quoteRepository) {
      this._quoteRepository = new InMemoryQuoteRepository();
    }
    return this._quoteRepository;
  }

  static get shareService(): IShareService {
    if (!this._shareService) {
      this._shareService = new ExpoShareService();
    }
    return this._shareService;
  }
}

export const container = DIContainer;
