import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class PostLoginInputDto {
    @ApiProperty({
        description: "The email of the user",
        example: "john.doe@example.com"
    })
    @IsString()
    @IsNotEmpty()
    email: string;

    @ApiProperty({
        description: "The password of the user",
        example: "securePassword123"
    })
    @IsString()
    @IsNotEmpty()
    password: string;
}