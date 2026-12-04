import { Injectable } from "@nestjs/common";
import { PutPostInputDto } from "../dto/putPostInput.dto.js";
import { PutPostRepository } from "../repository/putPost.repository.js";

@Injectable()
export class PutPostService {
    constructor(private readonly putPostRepository: PutPostRepository) {}

    async execute(dto: PutPostInputDto, id: number): Promise<void> {
        const result = await this.putPostRepository.updatePost(dto, id);
    }
}