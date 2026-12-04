import { Injectable } from "@nestjs/common";
import { PutSectionInputDto } from "../dto/putSectionInput.dto.js";
import { PutSectionRepository } from "../repository/putSection.repository.js";

@Injectable()
export class PutSectionService {
    constructor(private readonly putSectionRepository: PutSectionRepository) {}

    async execute(dto: PutSectionInputDto, id: number): Promise<void> {
        await this.putSectionRepository.updateSection(dto, id);
    }
}