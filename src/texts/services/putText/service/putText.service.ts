import { Injectable } from "@nestjs/common";
import { PutTextInputDto } from "../dto/putTextInput.dto.js";
import { PutTextRepository } from "../repository/putText.repository.js";

@Injectable()
export class PutTextService {
    constructor(private readonly putTextRepository: PutTextRepository) {}

    async execute(dto: PutTextInputDto, id: number): Promise<void> {
        await this.putTextRepository.updateText(dto, id);
    }
}