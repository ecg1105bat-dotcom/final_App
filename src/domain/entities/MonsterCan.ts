export type MonsterCategory = 'Clásicas' | 'Ultra' | 'Frutales' | 'Bebidas';

export interface MonsterCan {
  id: string;
  name: string;
  flavor: string;
  volumeMl: number;
  price: number;
  category: MonsterCategory;
  available: boolean;
  badgeEmoji: string;
  imageUri?: string;
}