import { Injectable } from "@nestjs/common";
import { GetTextRepository } from "../repository/getText.repository.js";
import { GetTextOutputDto } from "../dto/getTextOutput.dto.js";

@Injectable()
export class GetTextService {
    constructor(private readonly getTextRepository: GetTextRepository) {}

    async execute() : Promise<GetTextOutputDto[]> {
        const data = await this.getTextRepository.getTexts();
        return data.map(({image, ...text}) => ({
            ...text,
            withImage: image === null ? false : true
        }));
    }
}