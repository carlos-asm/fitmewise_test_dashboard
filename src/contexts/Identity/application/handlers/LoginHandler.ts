import type { LoginCommand, LoginResult } from "../contracts/auth.contracts";
import type { UserRepository } from "../ports/UserRepository.port";
import type { TokenStore } from "../ports/TokenStore.port";

export class LoginHandler {
    private readonly repo: UserRepository;
    private readonly tokenStore: TokenStore;
    constructor(deps: { repo: UserRepository; tokenStore: TokenStore }) {
        this.repo = deps.repo; this.tokenStore = deps.tokenStore;
    }
    async execute(cmd: LoginCommand): Promise<LoginResult> {
        const { token, user } = await this.repo.login(cmd);
        await this.tokenStore.set(token);
        return { token, user };
    }
}
