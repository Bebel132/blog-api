import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { PutSectionInputDto } from "../dto/putSectionInput.dto.js";
import { PutSectionOutputDto } from "../dto/putSectionOutput.dto.js";

@Injectable()
export class PutSectionRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async updateSection(dto: PutSectionInputDto, id: number): Promise<PutSectionOutputDto> {
        const stmt = this.db.prepare('UPDATE Sections SET title = ? WHERE id = ?');
        
        const info = await stmt.run(dto.title, id);

        if (info.changes === 0) {
            throw new Error(`Section with id ${id} not found`);
        }

        return {
            id: id,
            title: dto.title
        };
    }
}