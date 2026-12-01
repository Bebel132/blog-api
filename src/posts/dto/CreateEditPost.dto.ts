import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateEditPostDto {
    @ApiProperty({
        description: 'The title of the post',
        example: 'My First Blog Post',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(5, { message: 'Title must be at least 5 characters long' })
    title: string;
}