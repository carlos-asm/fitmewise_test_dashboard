export type UserDTO = { id: string; email: string; name: string; roles: string[] };
export type LoginDTO = { token: string; user: UserDTO };
