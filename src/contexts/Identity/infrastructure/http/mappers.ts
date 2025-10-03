import type { UserDTO } from "./types";
import { User, Role } from "../../domain/entities/User";
import { Email } from "../../domain/value-objects/Email";

export function mapUserDTOtoDomain(dto: UserDTO): User {
    return new User(
        dto.id, 
        Email.create(dto.email), 
        dto.name, 
        dto.roles.map(r => r as Role)
    );
}
