import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";

@Injectable()
export class GetImageRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }
    
    async getImage(id: number): Promise<Buffer | null> {
        const smtp = await this.db.prepare('SELECT image FROM texts WHERE id = ?');
        const row = smtp.get(id) as { image: Buffer } | null;

        return row ? row.image : null;
    }
}