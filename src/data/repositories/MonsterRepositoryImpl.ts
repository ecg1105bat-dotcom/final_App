import { MonsterCan } from '../../domain/entities/MonsterCan';
import { MonsterRepository } from '../../domain/repositories/MonsterRepository';
import { MonsterSupabaseDataSource } from '../datasources/MonsterSupabaseDataSource';


export class MonsterRepositoryImpl implements MonsterRepository {
  constructor(private readonly dataSource: MonsterSupabaseDataSource) {}

  async getCans(): Promise<MonsterCan[]> {
    return this.dataSource.listCans();
  }

  async addCan(can: Omit<MonsterCan, 'id'>): Promise<MonsterCan> {
    return this.dataSource.insertCan(can);
  }

  async deleteCan(id: string): Promise<void> {
    return this.dataSource.removeCan(id);
  }
}