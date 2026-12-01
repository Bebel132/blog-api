import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateSectionDto {
    @ApiProperty({
        description: 'The title of the Section',
        example: 'My First Blog Section',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(5, { message: 'Title must be at least 5 characters long' })
    title: string;

    @ApiProperty({
        description: 'The ID of the post this section belongs to',
        example: '1',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(1, { message: 'Post ID must be at least 1 character long' })
    postId: string;
}