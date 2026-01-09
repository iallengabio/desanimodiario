import { IShareService } from '../model/services/IShareService';

export class ShareQuoteUseCase {
  constructor(private readonly shareService: IShareService) {}

  async execute(uri: string): Promise<void> {
    if (!uri) {
      throw new Error('URI da imagem é obrigatória para compartilhamento');
    }
    await this.shareService.shareImage(uri);
  }
}
