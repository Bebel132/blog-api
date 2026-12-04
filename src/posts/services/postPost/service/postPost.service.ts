import { Injectable } from "@nestjs/common";
import { PostPostRepository } from "../repository/postPost.repository.js";
import { PostPostInputDto } from "../dto/postPostInput.dto.js";

@Injectable()
export class PostPostService {
    constructor(private readonly postPostRepository: PostPostRepository) {}

    async execute(dto: PostPostInputDto): Promise<number> {
        return await this.postPostRepository.insertPost(dto);
    }
}