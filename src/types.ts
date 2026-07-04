export interface RobloxGame {
  id: string;
  name: string;
  privateServerUrl: string;
  thumbnailUrl: string; // Base64 data URL or external URL
  description?: string;
  isFavorite: boolean;
  createdAt: number;
}
