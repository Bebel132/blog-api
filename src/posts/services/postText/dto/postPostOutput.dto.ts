import { ApiProperty } from "@nestjs/swagger";

export class PostPostOutputDto {
    @ApiProperty({
        description: "The id of the post",
        example: "1"
    })
    id: string;
    
    @ApiProperty({
        description: "The title of the post",
        example: "This is the title of the post."
    })
    title: string;
    
    @ApiProperty({
        description: "The publication date of the post",
        example: "2023-01-01T00:00:00.000Z"
    })
    published_at: string;

    @ApiProperty({
        description: "The creation date of the post",
        example: "2023-01-01T00:00:00.000Z"
    })
    created_at: string;

    @ApiProperty({
        description: "The draft status of the post",
        example: true
    })
    is_draft: boolean;
}