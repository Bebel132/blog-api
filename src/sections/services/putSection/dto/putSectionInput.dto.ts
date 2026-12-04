import { ApiHideProperty, ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class PutSectionInputDto {
    @ApiHideProperty()
    id: number;
    
    @ApiProperty({
        description: "The title of the section",
        example: "This is the title of the section."
    })
    @IsString()
    @IsNotEmpty()
    title: string;
}