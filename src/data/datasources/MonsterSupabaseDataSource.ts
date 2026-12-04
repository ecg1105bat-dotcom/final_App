import { MonsterCan, MonsterCategory } from '../../domain/entities/MonsterCan';

import { supabase } from './supabaseClient';

interface MonsterCanRow {
  id: string;
  name: string;
  flavor: string;
  volume_ml: number;
  price: number;
  category: MonsterCategory;
  available: boolean;
  badge_emoji: string;
  image_uri: string | null;
}

export class MonsterSupabaseDataSource {
  async listCans(): Promise<MonsterCan[]> {
    const { data, error } = await supabase
      .from('monster_cans')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Error al cargar latas: ${error.message}`);
    }

    return ((data as MonsterCanRow[]) || []).map((row) => ({
      id: row.id,
      name: row.name,
      flavor: row.flavor,
      volumeMl: row.volume_ml,
      price: Number(row.price),
      category: row.category,
      available: row.available,
      badgeEmoji: row.badge_emoji,
      imageUri: row.image_uri ?? undefined,
    }));
  }

  async insertCan(can: Omit<MonsterCan, 'id'>): Promise<MonsterCan> {
    const { data, error } = await supabase
      .from('monster_cans')
      .insert({
        name: can.name,
        flavor: can.flavor,
        volume_ml: can.volumeMl,
        price: can.price,
        category: can.category,
        available: can.available,
        badge_emoji: can.badgeEmoji,
        image_uri: can.imageUri ?? null,
      })
      .select()
      .single();

    if (error || !data) {
      throw new Error(`Error al guardar lata: ${error?.message ?? 'sin respuesta'}`);
    }

    const row = data as MonsterCanRow;
    return {
      id: row.id,
      name: row.name,
      flavor: row.flavor,
      volumeMl: row.volume_ml,
      price: Number(row.price),
      category: row.category,
      available: row.available,
      badgeEmoji: row.badge_emoji,
      imageUri: row.image_uri ?? undefined,
    };
  }

  async removeCan(id: string): Promise<void> {
    const { error } = await supabase.from('monster_cans').delete().eq('id', id);
    if (error) {
      throw new Error(`Error al eliminar lata: ${error.message}`);
    }
  }
}

