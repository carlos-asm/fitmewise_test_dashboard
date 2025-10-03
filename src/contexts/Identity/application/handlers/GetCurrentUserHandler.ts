import type { User } from "../../domain/entities/User";
import type { UserRepository } from "../ports/UserRepository.port";

export class GetCurrentUserHandler {
    private readonly repo: UserRepository;
    constructor(deps: { repo: UserRepository }) { this.repo = deps.repo; }
    async execute(): Promise<User> {
        return this.repo.current();
    }
}
