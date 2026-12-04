import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";

@Injectable()
export class PostImageRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }
    
    async postImage(id: number, image: Buffer): Promise<void> {
        const stmt = this.db.prepare('UPDATE Texts SET image = ? WHERE id = ?');
        await stmt.run(image, id)
    }
}