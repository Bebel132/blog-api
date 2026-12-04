import { Injectable } from "@nestjs/common";
import { DeleteTextRepository } from "../repository/deleteText.repository.js";

@Injectable()
export class DeleteTextService {
    constructor(private readonly deleteTextRepository: DeleteTextRepository) {}

    async execute(id: number): Promise<void> {
        return await this.deleteTextRepository.deleteText(id);
    }
}