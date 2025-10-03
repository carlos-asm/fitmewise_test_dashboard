import type { User } from "../../domain/entities/User";

export type UserView = { id: string; email: string; name: string; roles: string[] };

export function toUserView(u: User): UserView {
    return { id: u.id, email: u.email.toString(), name: u.name, roles: [...u.roles] };
}
