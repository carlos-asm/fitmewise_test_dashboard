import type { LoginDTO, UserDTO } from "./types";
import { setAuthToken, getAuthToken, clearAuthToken } from "@/shared/security/cookies";

const user: UserDTO = { id: "1", email: "user@example.com", name: "Ada Lovelace", roles: ["user"] };

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

export const authApiMock = {
    async login(body: { email: string; password: string }): Promise<LoginDTO> {
        await sleep(200);
        const ok = body.email === "user@example.com" && body.password === "Passw0rd!";
        if (!ok) throw new Error("Invalid credentials");
        await setAuthToken("mock-token");
        return { token: "mock-token", user };
    },
    async me(): Promise<UserDTO> {
        await sleep(150);
        const token = await getAuthToken();
        if (!token) throw new Error("Unauthenticated");
        return user;
    },
    async logout(): Promise<void> {
        await sleep(100);
        await clearAuthToken();
    },
};
