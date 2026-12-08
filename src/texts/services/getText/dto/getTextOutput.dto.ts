import { ApiProperty } from "@nestjs/swagger";

export class GetTextOutputDto {
    @ApiProperty({
        description: "The id of the text",
        example: "1"
    })
    id: number;

    @ApiProperty({
        description: "The id of the section",
        example: "1"
    })
    sectionId: number;
    
    @ApiProperty({
        description: "The content of the text",
        example: "This is the content of the text."
    })
    content: string;
    
    @ApiProperty({
        description: "Whether the text has an image",
        example: false
    })
    withImage: boolean;
    
    @ApiProperty({
        description: "The creation date of the text",
        example: "2023-01-01T00:00:00.000Z"
    })
    created_at: string;

    @ApiProperty({
        description: "The width of the text's image",
        example: 800
    })
    fileWidth?: number;

    @ApiProperty({
        description: "The height of the text's image",
        example: 600
    })
    fileHeight?: number;
}