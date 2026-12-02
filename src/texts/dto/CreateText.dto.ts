import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateTextDto {
    @ApiProperty({
        description: 'The content of the Text',
        example: 'My First Blog Text',
    })  
    @IsString()
    @IsNotEmpty()
    @MinLength(5, { message: 'Content must be at least 5 characters long' })
    content: string;

    @ApiProperty({
        description: 'The ID of the post this Text belongs to',
        example: '1',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(1, { message: 'Section ID must be at least 1 character long' })
    sectionId: number;
}