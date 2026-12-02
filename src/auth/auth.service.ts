import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { PasswordHasher } from "@nestjs/authentication";
import { JwtService } from "@nestjs/jwt";


@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly passwordHasher: PasswordHasher,
        private readonly jwtService: JwtService,
    ) {}

    async register(user: { email: string; password: string }): Promise<void> {
        const passwordHash = await this.passwordHasher.hash(user.password);
        this.userService.create({ email: user.email, passwordHash });
    }

    async login(user: { email: string; password: string }) {
        const foundUser = this.userService.findByEmail(user.email);
        const isPasswordValid = await this.passwordHasher.verify(user.password, foundUser?.passwordHash);
        if (!foundUser || !isPasswordValid) {
            throw new UnauthorizedException("Invalid email or password");
        }
        return this.jwtService.sign({ sub: foundUser.id, email: foundUser.email });
    }
}