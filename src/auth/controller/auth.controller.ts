import { Body, Controller, Get, Post } from "@nestjs/common";
import { PostLoginInputDto } from "../services/postLogin/dto/postLoginInput.dto.js";
import { PostUserInputDto } from "../services/postUser/dto/postUserInput.dto.js";
import { PostLoginService } from "../services/postLogin/service/postLogin.service.js";
import { PostUserService } from "../services/postUser/service/postUser.service.js";

@Controller('auth')
export class AuthController {
    constructor(
        private readonly postLoginService: PostLoginService,
        private readonly postUserService: PostUserService
    ) {}
    
    @Post('login')
    login(@Body() user: PostLoginInputDto) {
        return this.postLoginService.execute(user);
    }

    @Post('register')
    register(@Body() user: PostUserInputDto) {
        return this.postUserService.execute(user);
    }
}