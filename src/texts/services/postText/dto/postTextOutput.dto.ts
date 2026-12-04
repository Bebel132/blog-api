import { ApiProperty } from "@nestjs/swagger";

export class PostTextOutputDto {
    @ApiProperty({
        description: "The id of the text created",
        example: 1
    })
    id: number;

}