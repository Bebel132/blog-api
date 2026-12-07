import { ApiProperty } from "@nestjs/swagger";

export class GetUserDataDto {
    @ApiProperty({
        description: "The id of the user",
        example: 1
    })
    id: number;

    @ApiProperty({
        description: "The email of the user",
        example: "john.doe@example.com"
    })
    email: string;

    @ApiProperty({
        description: "The password of the user",
        example: "securePassword123"
    })
    passwordHash: string;
}