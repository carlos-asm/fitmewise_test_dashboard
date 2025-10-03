import type { TokenStore } from "../../application/ports/TokenStore.port";
import { setAuthToken, clearAuthToken, getAuthToken } from "@/shared/security/cookies";

export class CookieTokenStore implements TokenStore {
    async set(token: string): Promise<void> { await setAuthToken(token); }
    async get(): Promise<string | undefined> { return getAuthToken(); }
    async clear(): Promise<void> { await clearAuthToken(); }
}
