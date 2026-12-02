import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class SignupDto {
    @ApiProperty({
        description: "The email of the user",
        example: "john.doe@example.com"
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(10, { message: 'Email must be at least 10 characters long' })
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(5, { message: 'Password must be at least 5 characters long' })
    @ApiProperty({
        description: "The password of the user",
        example: "password123"
    })
    password: string;
}

export class SigninDto {
    @ApiProperty({
        description: "The email of the user",
        example: "john.doe@example.com"
    })
    @IsString()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(5, { message: 'Password must be at least 5 characters long' })
    @ApiProperty({
        description: "The password of the user",
        example: "password123"
    })
    password: string;
}