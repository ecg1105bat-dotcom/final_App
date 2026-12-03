import { MonsterRepository } from '../repositories/MonsterRepository';

export class DeleteMonsterCanUseCase {
  constructor(private readonly repository: MonsterRepository) {}

  async execute(id: string): Promise<void> {
    if (!id.trim()) {
      throw new Error('Identificador de lata inválido.');
    }
    await this.repository.deleteCan(id);
  }
}