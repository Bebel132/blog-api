import { Injectable } from "@nestjs/common";
import { PostImageRepository } from "../repository/postImage.repository.js";

@Injectable()
export class PostImageService {
    constructor(private readonly postImageRepository: PostImageRepository) {}

    async execute(id: number, image: Buffer): Promise<void> {
        await this.postImageRepository.postImage(id, image);
    }
}