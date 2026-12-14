import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { PutSectionInputDto } from "../dto/putSectionInput.dto.js";
import { PutSectionOutputDto } from "../dto/putSectionOutput.dto.js";

@Injectable()
export class PutSectionRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async updateSection(dto: PutSectionInputDto, id: number): Promise<PutSectionOutputDto> {
        await this.db.run('UPDATE Sections SET title = ? WHERE id = ?', [dto.title, id]);
        
        return {
            id: id,
            title: dto.title
        };
    }
}