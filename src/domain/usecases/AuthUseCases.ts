import { AuthUser } from '../entities/AuthUser';
import { AuthRepository } from '../repositories/AuthRepository';

export class GetCurrentUserUseCase {
    constructor(private readonly repo: AuthRepository) { }
    execute(): Promise<AuthUser | null> {
        return this.repo.getCurrentUser();
    }

}

export class SignInUseCase {
    constructor(private readonly repo: AuthRepository) { }
    execute(email: string, password: string): Promise<AuthUser> {
        const cleanEmail = email.trim();
        if (!cleanEmail || !password) {
            throw new Error('Ingrese su correo y contraseña');
        }
        return this.repo.signIn(cleanEmail, password);
    }
}

export class SignUpUseCase {
    constructor(private readonly repo: AuthRepository) { }
    execute(email: string, password: string, avatarUri?: string) {
        const cleanEmail = email.trim();
        if (!cleanEmail || password.length < 6) {
            throw new Error('Usa un correo válido y contraseña de al menos 6 caracteres.');
        }
        return this.repo.signUp(cleanEmail, password, avatarUri);
    }
}

export class SignOutUseCase{
    constructor(private readonly repo: AuthRepository){}
    execute(): Promise<void>{
        return this.repo.signOut();
    }
}