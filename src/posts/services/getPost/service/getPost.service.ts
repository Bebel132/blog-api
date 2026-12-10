import { Injectable } from "@nestjs/common";
import { GetPostOutputDto } from "../dto/getPostOutput.dto.js";
import { GetPostRepository } from "../repository/getPost.repository.js";

@Injectable()
export class GetPostService {
    constructor(private readonly getPostRepository: GetPostRepository) {}

    async execute() : Promise<GetPostOutputDto[]> {
        return await this.getPostRepository.getAllPosts();
    }

    async executePublished(page: number) : Promise<GetPostOutputDto[]> {
        return await this.getPostRepository.getPublishedPosts(page);
    }

    async getCount() : Promise<number> {
        return await this.getPostRepository.getCount();
    }
}