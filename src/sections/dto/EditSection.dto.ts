import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class EditSectionDto {
    @ApiProperty({
        description: 'The title of the Section',
        example: 'My First Blog Section',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(5, { message: 'Title must be at least 5 characters long' })
    title: string;
}