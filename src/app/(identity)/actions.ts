"use server";

import { revalidateTag } from "next/cache";
import { TAGS } from "@/shared/cache/tags";
import { LoginHandler } from "@/contexts/Identity/application/handlers/LoginHandler";
import { LogoutHandler } from "@/contexts/Identity/application/handlers/LogoutHandler";
import { GetCurrentUserHandler } from "@/contexts/Identity/application/handlers/GetCurrentUserHandler";
import { MockUserRepository } from "@/contexts/Identity/infrastructure/repositories/UserRepository.mock";
import { CookieTokenStore } from "@/contexts/Identity/infrastructure/persistence/token-store.cookies";
import type { LoginCommand } from "@/contexts/Identity/application/contracts/auth.contracts";
import { toUserView, type LoginView, type UserView } from "@/contexts/Identity/application/contracts/auth.view";

const repo = new MockUserRepository();
const tokenStore = new CookieTokenStore();

export async function loginAction(data: LoginCommand): Promise<LoginView> {
    const handler = new LoginHandler({ repo, tokenStore });
    const result = await handler.execute(data); // { token, user: DomainUser }
    revalidateTag(TAGS.IDENTITY_ME);
    return { token: result.token, user: toUserView(result.user) }; // ← POJO
}

export async function logoutAction(): Promise<void> {
    const handler = new LogoutHandler({ repo, tokenStore });
    await handler.execute();
    revalidateTag(TAGS.IDENTITY_ME);
}

export async function getCurrentUserAction(): Promise<UserView> {
    const handler = new GetCurrentUserHandler({ repo });
    const user = await handler.execute(); // DomainUser
    return toUserView(user); // ← POJO
}
