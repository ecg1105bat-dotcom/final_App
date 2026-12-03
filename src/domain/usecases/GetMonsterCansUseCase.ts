import { MonsterCan } from '../entities/MonsterCan';
import { MonsterRepository } from '../repositories/MonsterRepository';

export class GetMonsterCansUseCase {
  constructor(private readonly repository: MonsterRepository) {}

  async execute(): Promise<MonsterCan[]> {
    const all = await this.repository.getCans();
    return all.filter((item) => item.available);
  }
}