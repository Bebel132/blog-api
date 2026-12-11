import { Injectable } from "@nestjs/common";
import { PublishPostRepository } from "../repository/publishPost.repository.js";

@Injectable()
export class PublishPostService {
    constructor(private readonly publishPostRepository: PublishPostRepository) {}

    async execute(id: number) : Promise<void> {
        return await this.publishPostRepository.publishPost(id);
    }
}