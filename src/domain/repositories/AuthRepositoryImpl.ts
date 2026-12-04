import { AuthUser } from '../entities/AuthUser';
import { AuthRepository } from './AuthRepository';
import { supabase } from '../../data/datasources/supabaseClient';

export class AuthRepositoryImpl implements AuthRepository {
    signOut(): Promise<void> {
        return supabase.auth.signOut().then(({ error }) => {
            if (error) throw new Error(error.message);
        });
    }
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

        const response = await fetch(uri);

        const arrayBuffer = await response.arrayBuffer();

        const extMatch = uri.split('.').pop()?.toLowerCase();

        const ext = extMatch && ['jpg', 'jpeg', 'png', 'webp'].includes(extMatch) ? extMatch : 'jpg';

        const filePath = `profile-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;


        const { error: uploadError } = await supabase.storage
            .from('avatars')
            .upload(filePath, arrayBuffer, {
                contentType: `image/${ext === 'jpg' ? 'jpeg' : ext}`,
                upsert: false,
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
            throw new Error(error?.message || 'Credenciales invalidas');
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
            throw new Error(error.message || 'No se pudo registrar la cuenta');
        }

        const hasSession = Boolean(data.session);
        return {
            user: this.mapUser(data.user),
            requiresEmailConfirmation: !hasSession,
        };
    }
}

