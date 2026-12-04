import { ApiProperty } from "@nestjs/swagger";
import { GetTextOutputDto } from "../../../../texts/services/getText/dto/getTextOutput.dto.js";

export class GetSectionDataDto {
    @ApiProperty({
        description: "The id of the section",
        example: "1"
    })
    id: number;

    @ApiProperty({
        description: "The id of the post",
        example: "1"
    })
    postId: number;
    
    @ApiProperty({
        description: "The title of the section",
        example: "This is the title of the section."
    })
    title: string;
    
    @ApiProperty({
        description: "The creation date of the section",
        example: "2023-01-01T00:00:00.000Z"
    })
    created_at: string;
}

export class GetSectionWithTextsDataDto extends GetSectionDataDto {
    texts: GetTextOutputDto[];
}