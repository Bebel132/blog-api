import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class PostPostInputDto {
    @ApiProperty({
        description: "The title of the post",
        example: "This is the title of the post."
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(5)
    title: string;

}