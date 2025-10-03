import type { UserRepository, LoginInput } from "../../application/ports/UserRepository.port";
import type { User } from "../../domain/entities/User";
import { authApiMock } from "../http/auth.api.mock";
import { mapUserDTOtoDomain } from "../http/mappers";

export class MockUserRepository implements UserRepository {
    async login(input: LoginInput): Promise<{ token: string; user: User }> {
        const dto = await authApiMock.login(input);
        return { token: dto.token, user: mapUserDTOtoDomain(dto.user) };
    }
    async current(): Promise<User> {
        const dto = await authApiMock.me();
        return mapUserDTOtoDomain(dto);
    }
    async logout(): Promise<void> { await authApiMock.logout(); }
}
