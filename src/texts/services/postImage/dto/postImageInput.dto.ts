import { ApiProperty } from "@nestjs/swagger";
import { IsNumberString, IsOptional } from "class-validator";

export class PostImageInputDto {
    @ApiProperty({
        description: "The width of the image",
        example: 800,
        required: false
    })
    @IsOptional()
    @IsNumberString()
    fileWidth?: number;

    @ApiProperty({
        description: "The height of the image",
        example: 600,
        required: false
    })
    @IsOptional()
    @IsNumberString()
    fileHeight?: number;
}