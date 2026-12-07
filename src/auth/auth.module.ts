import { Module } from "@nestjs/common";
import { DatabaseModule } from "../shared/database/database.module.js";
import { AuthController } from "./controller/auth.controller.js";
import { PostLoginService } from "./services/postLogin/service/postLogin.service.js";
import { PostUserService } from "./services/postUser/service/postUser.service.js";
import { GetUserRepository } from "./services/postLogin/repository/getUser.repository.js";
import { PostUserRepository } from "./services/postUser/repository/postUser.repository.js";
import { PasswordHasher } from "@nestjs/authentication";
import { JwtModule, JwtService } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { JwtStrategy } from "./strategy/jwt.strategy.js";

@Module({
  imports: [
    DatabaseModule,
    PassportModule,
    JwtModule.register({
      secret: '...',
      signOptions: { expiresIn: "1h" },
    }),
  ],
  controllers: [AuthController],
  providers: [
    PostLoginService,
    PostUserService,
    GetUserRepository,
    PostUserRepository,
    PasswordHasher,
    JwtStrategy
  ],
})
export class AuthModule {}