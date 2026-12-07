import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class userDataDto {
    @ApiProperty({
        description: "The id of the user",
        example: 1
    })
    id: number;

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