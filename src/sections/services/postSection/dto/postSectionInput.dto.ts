import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class PostSectionInputDto {
    @ApiProperty({
        description: "The title of the section",
        example: "This is the title of the section."
    })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({
        description: "The id of the post",
        example: 1
    })
    @IsNotEmpty()
    postId: number;
}