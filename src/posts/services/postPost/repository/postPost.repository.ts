import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { PostPostInputDto } from "../dto/postPostInput.dto.js";

@Injectable()
export class PostPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async insertPost(dto: PostPostInputDto): Promise<number> {
        const stmt = this.db.prepare('INSERT INTO Posts (title, created_at, is_draft) VALUES (?, ?, ?)');

        const result = await stmt.run(
            dto.title,
            new Date().toISOString(),
            0
        );

        return result.lastInsertRowid as number;
    }
}