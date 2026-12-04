import { ApiHideProperty, ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class PutPostInputDto {
    @ApiHideProperty()
    id: number;
    
    @ApiProperty({
        description: "The title of the post",
        example: "This is the title of the post."
    })
    @IsString()
    @IsNotEmpty()
    title: string;
}