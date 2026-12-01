import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class EditTextDto {
    @ApiProperty({
        description: 'The content of the Text',
        example: 'My First Blog Text',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(5, { message: 'Content must be at least 5 characters long' })
    content: string;
}