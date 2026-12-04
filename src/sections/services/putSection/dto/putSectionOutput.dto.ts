import { ApiProperty } from "@nestjs/swagger";

export class PutSectionOutputDto {
    @ApiProperty({
        description: "The id of the section created",
        example: 1
    })
    id: number;

    @ApiProperty({
        description: "The title of the section",
        example: "This is the title of the section."
    })
    title: string;
}