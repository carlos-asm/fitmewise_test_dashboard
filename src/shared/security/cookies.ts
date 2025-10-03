import { cookies } from "next/headers";

const TOKEN_COOKIE = "auth_token";

export async function setAuthToken(token: string) {
    (await cookies()).set(TOKEN_COOKIE, token, { httpOnly: true, sameSite: "lax", path: "/" });
}
export async function clearAuthToken() {
    (await cookies()).delete(TOKEN_COOKIE);
}
export async function getAuthToken(): Promise<string | undefined> {
    return (await cookies()).get(TOKEN_COOKIE)?.value;
}
