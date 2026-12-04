import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { PostTextInputDto } from "../dto/postTextInput.dto.js";

@Injectable()
export class PostTextRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async insertText(dto: PostTextInputDto): Promise<number> {
        const stmt = this.db.prepare('INSERT INTO Texts (Content, created_at, sectionId) VALUES (?, ?, ?)');

        const result = await stmt.run(
            dto.content, 
            new Date().toISOString(), 
            dto.sectionId
        );

        return result.lastInsertRowid as number;
    }
}