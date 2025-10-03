import { cookies } from "next/headers";
import { HttpError } from "./errors";

export async function serverFetch<T>(path: string, init?: RequestInit): Promise<T> {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3000";
    const token = (await cookies()).get("auth_token")?.value;
    const headers = new Headers(init?.headers ?? {});
    headers.set("Content-Type", "application/json");
    if (token) headers.set("Authorization", `Bearer ${token}`);

    const res = await fetch(`${base}${path}`, { ...init, headers, cache: "no-store" });
    if (!res.ok) throw new HttpError(await res.text(), res.status);
    return res.json() as Promise<T>;
}
