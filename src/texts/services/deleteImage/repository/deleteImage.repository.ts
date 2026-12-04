import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";

@Injectable()
export class DeleteImageRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }
    
    async deleteImage(id: number): Promise<void> {
        const stmt = await this.db.prepare('UPDATE texts SET image = NULL WHERE id = ?');
        await stmt.run(id);
    }
}