import { Injectable } from "@nestjs/common";
import { DeleteImageRepository } from "../repository/deleteImage.repository.js";

@Injectable()
export class DeleteImageService {
    constructor(private readonly deleteImageRepository: DeleteImageRepository) {}

    async execute(id: number): Promise<void> {
        await this.deleteImageRepository.deleteImage(id);
    }
}