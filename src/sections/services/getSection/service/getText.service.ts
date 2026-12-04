import { Injectable } from "@nestjs/common";
import { GetSectionOutputDto } from "../dto/getSectionOutput.dto.js";
import { GetSectionRepository } from "../repository/getSection.repository.js";

@Injectable()
export class GetSectionService {
    constructor(private readonly getSectionRepository: GetSectionRepository) {}

    async execute() : Promise<GetSectionOutputDto[]> {
        return await this.getSectionRepository.getSections();
    }
}