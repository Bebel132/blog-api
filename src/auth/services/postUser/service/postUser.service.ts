import { Injectable } from "@nestjs/common";
import { PostUserRepository } from "../repository/postUser.repository.js";
import { PostUserInputDto } from "../dto/postUserInput.dto.js";
import { PasswordHasher } from "@nestjs/authentication";

@Injectable()
export class PostUserService {
    constructor(
        private readonly postUserRepository: PostUserRepository,
        private readonly passwordHasher: PasswordHasher,
    ) {}

    async execute(dto: PostUserInputDto): Promise<void> {
        dto.password = await this.passwordHasher.hash(dto.password);
        await this.postUserRepository.createUser(dto);
    }
}