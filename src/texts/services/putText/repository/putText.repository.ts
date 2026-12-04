import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { PutTextInputDto } from "../dto/putTextInput.dto.js";
import { PutTextOutputDto } from "../dto/putTextOutput.dto.js";

@Injectable()
export class PutTextRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async updateText(dto: PutTextInputDto, id: number): Promise<PutTextOutputDto> {
        const stmt = this.db.prepare('UPDATE Texts SET Content = ? WHERE id = ?');
        
        const info = await stmt.run(dto.content, id);

        if (info.changes === 0) {
            throw new Error(`Text with id ${id} not found`);
        }

        return {
            id: id,
            content: dto.content
        };
    }
}