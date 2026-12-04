import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { PutPostInputDto } from "../dto/putPostInput.dto.js";
import { PutPostOutputDto } from "../dto/putPostOutput.dto.js";

@Injectable()
export class PutPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async updatePost(dto: PutPostInputDto, id: number): Promise<PutPostOutputDto> {
        const stmt = this.db.prepare('UPDATE Posts SET title = ? WHERE id = ?');
        
        const info = await stmt.run(dto.title, id);

        if (info.changes === 0) {
            throw new Error(`Post with id ${id} not found`);
        }

        return {
            id: id,
            title: dto.title
        };
    }
}