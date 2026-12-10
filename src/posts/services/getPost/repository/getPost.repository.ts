import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { GetPostDataDto } from "../dto/getPostData.dto.js";

@Injectable()
export class GetPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async getAllPosts() : Promise<GetPostDataDto[]> {
        const stmt = this.db.prepare('SELECT * FROM Posts ORDER BY created_at DESC');
        const data = await stmt.all() as GetPostDataDto[];
        return data;
    }

    async getPublishedPosts(page: number) : Promise<GetPostDataDto[]> {
        const stmt = this.db.prepare('SELECT * FROM Posts WHERE is_draft = 0 ORDER BY created_at DESC LIMIT 5 OFFSET ?');
        const data = await stmt.all(page * 5) as GetPostDataDto[];
        return data;
    }

    async getCount() : Promise<number> {
        const stmt = this.db.prepare('SELECT COUNT(*) as count FROM Posts WHERE is_draft = 0');
        const data = await stmt.get() as { count: number };
        return data.count;
    }
}