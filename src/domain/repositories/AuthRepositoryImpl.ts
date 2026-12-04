import * as FileSystem from 'expo-file-system/legacy';
import { supabase } from '../../data/datasources/supabaseClient';
import { AuthUser } from '../entities/AuthUser';
import { AuthRepository } from './AuthRepository';

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

  const clean = base64.replace(/[^A-Za-z0-9+/=]/g, '');

  const len = clean.length;

  let bufferLength = (len * 3) / 4;
  if (clean[len - 1] === '=') bufferLength--;
  if (clean[len - 2] === '=') bufferLength--;

  const bytes = new Uint8Array(bufferLength);
  let p = 0;

  for (let i = 0; i < len; i += 4) {
    const e1 = chars.indexOf(clean[i]);

    const e2 = chars.indexOf(clean[i + 1]);

    const e3 = chars.indexOf(clean[i + 2]);

    const e4 = chars.indexOf(clean[i + 3]);

    bytes[p++] = (e1 << 2) | (e2 >> 4);
    if (e3 !== 64 && clean[i + 2] !== '=') {
      bytes[p++] = ((e2 & 15) << 4) | (e3 >> 2);
    }
    if (e4 !== 64 && clean[i + 3] !== '=') {
      bytes[p++] = ((e3 & 3) << 6) | e4;
    }
  }

  return bytes.buffer;
}

export class AuthRepositoryImpl implements AuthRepository {
  private mapUser(user: {
    id: string;
    email?: string | null;
    user_metadata?: Record<string, unknown>;
  } | null): AuthUser | null {
    if (!user || !user.email) return null;
    const avatarUrl =
      typeof user.user_metadata?.avatar_url === 'string'
        ? user.user_metadata.avatar_url
        : undefined;
    return {
      id: user.id,
      email: user.email,
      avatarUrl,
    };
  }

  private async uploadAvatarIfNeeded(uri?: string): Promise<string | undefined> {
    if (!uri) return undefined;

    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    const arrayBuffer = base64ToArrayBuffer(base64);

    const extMatch = uri.split('.').pop()?.toLowerCase();
    
    const ext = extMatch && ['jpg', 'jpeg', 'png', 'webp'].includes(extMatch) ? extMatch : 'jpg';

    const filePath = `profile-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;

    const { error: uploadError } = await supabase.storage
    
      .from('avatars')
      .upload(filePath, arrayBuffer, {
        contentType: `image/${ext === 'jpg' ? 'jpeg' : ext}`,
        upsert: true,
      });

    if (uploadError) {
      throw new Error(`No se pudo subir la foto de perfil: ${uploadError.message}`);
    }

    const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
    return data.publicUrl;
  }

  async getCurrentUser(): Promise<AuthUser | null> {
    const { data } = await supabase.auth.getUser();
    return this.mapUser(data.user);
  }

  async signIn(email: string, password: string): Promise<AuthUser> {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      throw new Error(error?.message || 'Credenciales inválidas.');
    }
    return this.mapUser(data.user)!;
  }

  async signUp(email: string, password: string, avatarUri?: string) {
    const uploadedAvatarUrl = await this.uploadAvatarIfNeeded(avatarUri);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: uploadedAvatarUrl ? { avatar_url: uploadedAvatarUrl } : {},
      },
    });

    if (error) {
      throw new Error(error.message || 'No se pudo registrar la cuenta.');
    }

    const hasSession = Boolean(data.session);
    return {
      user: this.mapUser(data.user),
      requiresEmailConfirmation: !hasSession,
    };
  }

  async signOut(): Promise<void> {
    await supabase.auth.signOut();
  }
}