import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class PostTextInputDto {
    @ApiProperty({
        description: "The content of the text",
        example: "This is the content of the text."
    })
    @IsString()
    @IsNotEmpty()
    content: string;

    @ApiProperty({
        description: "The id of the section",
        example: 1
    })
    @IsNotEmpty()
    sectionId: number;
}