import { Email } from "../value-objects/Email";
export type Role = "user" | "admin";

export class User {
    public readonly id: string;
    public readonly email: Email;
    public readonly name: string;
    public readonly roles: Role[];

    constructor(id: string, email: Email, name: string, roles: Role[]) {
        this.id = id; this.email = email; this.name = name; this.roles = roles;
    }
    hasRole(r: Role) { return this.roles.includes(r); }
}
