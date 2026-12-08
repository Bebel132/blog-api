import { Injectable } from "@nestjs/common";
import { PostImageRepository } from "../repository/postImage.repository.js";
import { PostImageInputDto } from "../dto/postImageInput.dto.js";

@Injectable()
export class PostImageService {
    constructor(private readonly postImageRepository: PostImageRepository) {}
    
    async execute(textId: number, image: Buffer, dto: PostImageInputDto): Promise<void> {
        await this.postImageRepository.postImage(textId, image, dto);
    }
}