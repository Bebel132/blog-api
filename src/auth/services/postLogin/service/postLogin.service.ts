import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PasswordHasher } from "@nestjs/authentication";
import { JwtService } from "@nestjs/jwt";
import { GetUserRepository } from "../repository/getUser.repository.js";
import { PostLoginInputDto } from "../dto/postLoginInput.dto.js";


@Injectable()
export class PostLoginService {
    constructor(
        private readonly getUserRepository: GetUserRepository,
        private readonly passwordHasher: PasswordHasher,
        private readonly jwtService: JwtService,
    ) {}

    async execute(dto: PostLoginInputDto): Promise<string> {
        const foundUser = await this.getUserRepository.findUser(dto.email);
        const isPasswordValid = await this.passwordHasher.verify(dto.password, foundUser?.passwordHash);
        if (!foundUser || !isPasswordValid) {
            throw new UnauthorizedException("Invalid credentials");
        }

        return this.jwtService.sign({ sub: foundUser.id, email: foundUser.email });
    }
}