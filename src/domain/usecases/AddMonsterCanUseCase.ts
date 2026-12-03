import { MonsterCan, MonsterCategory } from '../entities/MonsterCan';
import { MonsterRepository } from '../repositories/MonsterRepository';

export interface NewMonsterCanInput {
  name: string;
  flavor: string;
  volumeMl: number;
  price: number;
  category: MonsterCategory;
  available: boolean;
  badgeEmoji?: string;
  imageUri?: string;
}

export class AddMonsterCanUseCase {
  constructor(private readonly repository: MonsterRepository) {}

  async execute(input: NewMonsterCanInput): Promise<MonsterCan> {
    const cleanName = input.name.trim();
    const cleanFlavor = input.flavor.trim();

    if (!cleanName) {
      throw new Error('El nombre de la lata es obligatorio.');
    }
    if (!cleanFlavor) {
      throw new Error('El sabor o variedad es obligatorio.');
    }
    if (Number.isNaN(input.price) || input.price <= 0) {
      throw new Error('El precio debe ser mayor a cero.');
    }
    if (Number.isNaN(input.volumeMl) || input.volumeMl <= 0) {
      throw new Error('El contenido en ml debe ser mayor a cero.');
    }

    return this.repository.addCan({
      name: cleanName,
      flavor: cleanFlavor,
      volumeMl: input.volumeMl,
      price: input.price,
      category: input.category,
      available: input.available,
      badgeEmoji: input.badgeEmoji || '⚡',
      imageUri: input.imageUri,
    });
  }
}