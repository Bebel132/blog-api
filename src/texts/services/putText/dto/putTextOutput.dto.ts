import { ApiProperty } from "@nestjs/swagger";

export class PutTextOutputDto {
    @ApiProperty({
        description: "The id of the text created",
        example: 1
    })
    id: number;

    @ApiProperty({
        description: "The content of the text",
        example: "This is the content of the text."
    })
    content: string;
}