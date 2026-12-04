import { ApiProperty } from "@nestjs/swagger";

export class PutPostOutputDto {
    @ApiProperty({
        description: "The id of the post created",
        example: 1
    })
    id: number;

    @ApiProperty({
        description: "The title of the post",
        example: "This is the title of the post."
    })
    title: string;
}