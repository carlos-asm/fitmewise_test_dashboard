import type { UserRepository } from "../ports/UserRepository.port";
import type { TokenStore } from "../ports/TokenStore.port";

export class LogoutHandler {
    private readonly repo: UserRepository;
    private readonly tokenStore: TokenStore;
    constructor(deps: { repo: UserRepository; tokenStore: TokenStore }) {
        this.repo = deps.repo; this.tokenStore = deps.tokenStore;
    }
    async execute(): Promise<void> {
        await this.repo.logout();
        await this.tokenStore.clear();
    }
}
