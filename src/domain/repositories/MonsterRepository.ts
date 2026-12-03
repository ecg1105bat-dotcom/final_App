import { MonsterCan } from '../entities/MonsterCan';

export interface MonsterRepository {
  getCans(): Promise<MonsterCan[]>;
  addCan(can: Omit<MonsterCan, 'id'>): Promise<MonsterCan>;
  deleteCan(id: string): Promise<void>;
}