import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";
import { GetPostDataDto } from "../dto/getPostData.dto.js";

@Injectable()
export class GetPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async getAllPosts() : Promise<GetPostDataDto[]> {
        const stmt = this.db.prepare('SELECT * FROM Posts');
        const data = await stmt.all() as GetPostDataDto[];
        return data;
    }

    async getPublishedPosts() : Promise<GetPostDataDto[]> {
        const stmt = this.db.prepare('SELECT * FROM Posts WHERE published = 1');
        const data = await stmt.all() as GetPostDataDto[];
        return data;
    }
}