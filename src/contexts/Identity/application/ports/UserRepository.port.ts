import type { User } from "../../domain/entities/User";
export type LoginInput = { email: string; password: string };

export interface UserRepository {
    login(input: LoginInput): Promise<{ token: string; user: User }>;
    current(): Promise<User>;
    logout(): Promise<void>;
}
