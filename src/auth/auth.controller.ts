import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { SignupDto, SigninDto } from "./dto/user.dto.js";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}
    
    @Post('login')
    login(@Body() user: SigninDto) {
        return this.authService.login(user);
    }

    @Post('register')
    register(@Body() user: SignupDto) {
        return this.authService.register(user);
    }
}