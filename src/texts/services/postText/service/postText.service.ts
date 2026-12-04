import { Injectable } from "@nestjs/common";
import { PostTextInputDto } from "../dto/postTextInput.dto.js";
import { PostTextRepository } from "../repository/postText.repository.js";

@Injectable()
export class PostTextService {
    constructor(private readonly postTextRepository: PostTextRepository) {}

    async execute(dto: PostTextInputDto): Promise<number> {
        return await this.postTextRepository.insertText(dto);
    }
}