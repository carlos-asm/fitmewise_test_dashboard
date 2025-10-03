import type { User } from "../../domain/entities/User";

export type UserView = {
    id: string;
    email: string;
    name: string;
    roles: string[];
};

export type LoginView = {
    token: string;
    user: UserView;
};

export const toUserView = (u: User): UserView => ({
    id: u.id,
    email: u.email.toString(),
    name: u.name,
    roles: [...u.roles],
});
