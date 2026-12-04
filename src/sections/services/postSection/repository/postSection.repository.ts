import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { PostSectionInputDto } from "../dto/postSectionInput.dto.js";

@Injectable()
export class PostSectionRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async insertSection(dto: PostSectionInputDto): Promise<number> {
        const stmt = this.db.prepare('INSERT INTO Sections (title, created_at, postId) VALUES (?, ?, ?)');

        const result = await stmt.run(
            dto.title, 
            new Date().toISOString(), 
            dto.postId
        );

        return result.lastInsertRowid as number;
    }
}