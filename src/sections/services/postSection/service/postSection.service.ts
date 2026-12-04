import { Injectable } from "@nestjs/common";
import { PostSectionRepository } from "../repository/postSection.repository.js";
import { PostSectionInputDto } from "../dto/postSectionInput.dto.js";

@Injectable()
export class PostSectionService {
    constructor(private readonly postSectionRepository: PostSectionRepository) {}

    async execute(dto: PostSectionInputDto): Promise<number> {
        return await this.postSectionRepository.insertSection(dto);
    }
}