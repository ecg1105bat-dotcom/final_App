import { AuthUser } from '../entities/AuthUser';

export interface AuthRepository {
  getCurrentUser(): Promise<AuthUser | null>;
  signIn(email: string, password: string): Promise<AuthUser>;
  signUp(email: string, password: string, avatarUri?: string): Promise<{
    user: AuthUser | null;
    requiresEmailConfirmation: boolean;

  }>;

  signOut(): Promise<void>;
  
}