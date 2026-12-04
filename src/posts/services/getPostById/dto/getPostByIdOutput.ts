import { ApiProperty } from "@nestjs/swagger";
import { GetPostDataDto } from "../../getPost/dto/getPostData.dto.js";
import { GetSectionWithTextsDataDto } from "../../../../sections/services/getSection/dto/getSectionData.dto.js";

export class GetPostByIdOutputDto extends GetPostDataDto {
    @ApiProperty({
        description: "The sections of the post",
        type: [GetSectionWithTextsDataDto]
    })
    sections: GetSectionWithTextsDataDto[];
}