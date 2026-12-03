import { MonsterCan } from '../../domain/entities/MonsterCan';

export class MonsterMockDataSource {
  private cans: MonsterCan[] = [
    {
      id: 'm-01',
      name: 'Monster Original',
      flavor: 'Clásica energética',
      volumeMl: 473,
      price: 42,
      category: 'Clásicas',
      available: true,
      badgeEmoji: '💚',
    },
    {
      id: 'm-02',
      name: 'Monster Mango Loco',
      flavor: 'Mango y cítricos tropicales',
      volumeMl: 473,
      price: 45,
      category: 'Frutales',
      available: true,
      badgeEmoji: '🥭',
    },
    {
      id: 'm-03',
      name: 'Monster Ultra Zero',
      flavor: 'Sin azúcar · Cítrica ligera',
      volumeMl: 473,
      price: 44,
      category: 'Ultra',
      available: true,
      badgeEmoji: '🤍',
    },
    {
      id: 'm-04',
      name: 'Monster Pipeline Punch',
      flavor: 'Guayaba, maracuyá y naranja',
      volumeMl: 473,
      price: 45,
      category: 'Frutales',
      available: true,
      badgeEmoji: '🌺',
    },
  ];

  async listCans(): Promise<MonsterCan[]> {
    return [...this.cans];
  }

  async insertCan(data: Omit<MonsterCan, 'id'>): Promise<MonsterCan> {

    const created: MonsterCan = {
      ...data,
      id: `m-${Date.now()}`,
    };

    this.cans = [created, ...this.cans];
    return created;
  }

  async removeCan(id: string): Promise<void> {
    this.cans = this.cans.filter((item) => item.id !== id);
  }
}