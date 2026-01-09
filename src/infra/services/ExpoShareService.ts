import * as Sharing from 'expo-sharing';
import { IShareService } from '../../model/services/IShareService';

export class ExpoShareService implements IShareService {
  async shareImage(uri: string): Promise<void> {
    if (!(await Sharing.isAvailableAsync())) {
      alert('O compartilhamento não está disponível neste dispositivo');
      return;
    }

    await Sharing.shareAsync(uri);
  }
}
