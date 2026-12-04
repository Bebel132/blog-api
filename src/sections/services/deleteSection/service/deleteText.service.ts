import { Injectable } from "@nestjs/common";
import { DeleteSectionRepository } from "../repository/deleteSection.repository.js";

@Injectable()
export class DeleteSectionService {
    constructor(private readonly deleteSectionRepository: DeleteSectionRepository) {}

    async execute(id: number): Promise<void> {
        return await this.deleteSectionRepository.deleteSection(id);
    }
}