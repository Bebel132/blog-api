import { ApiProperty } from "@nestjs/swagger";

export class PostSectionOutputDto {
    @ApiProperty({
        description: "The id of the section created",
        example: 1
    })
    id: number;

}