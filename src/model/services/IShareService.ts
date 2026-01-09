export interface IShareService {
  shareImage(uri: string): Promise<void>;
}
