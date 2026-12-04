import { ApiHideProperty, ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class PutTextInputDto {
    @ApiHideProperty()
    id: number;
    
    @ApiProperty({
        description: "The content of the text",
        example: "This is the content of the text."
    })
    @IsString()
    @IsNotEmpty()
    content: string;
}