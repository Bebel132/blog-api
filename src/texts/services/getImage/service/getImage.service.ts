import { Injectable } from "@nestjs/common";
import { GetImageRepository } from "../repository/getImage.repository.js";

@Injectable()
export class GetImageService {
    constructor(private readonly getImageRepository: GetImageRepository) {}

    async execute(id: number): Promise<Buffer | null> {
        return await this.getImageRepository.getImage(id);
    }
}