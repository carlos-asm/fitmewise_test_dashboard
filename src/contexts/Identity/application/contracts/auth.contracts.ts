import type { User } from "../../domain/entities/User";

export type LoginCommand = { email: string; password: string };
export type LoginResult = { token: string; user: User };
export type LogoutCommand = Record<string, never>;
export type GetCurrentUserQuery = Record<string, never>;
