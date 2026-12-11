import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";

@Injectable()
export class PublishPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async publishPost(id: number) : Promise<void> {
        const stmt = this.db.prepare('UPDATE Posts SET is_draft = 0 WHERE id = ?');
        await stmt.run(id);
    }
}