import { Injectable } from "@nestjs/common";
import { DeletePostRepository } from "../repository/deletePost.repository.js";

@Injectable()
export class DeletePostService {
    constructor(private readonly deletePostRepository: DeletePostRepository) {}

    async execute(id: number): Promise<void> {
        return await this.deletePostRepository.deletePost(id);
    }
}