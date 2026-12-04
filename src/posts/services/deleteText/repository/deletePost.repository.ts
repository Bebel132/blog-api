import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";

@Injectable()
export class DeletePostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async deletePost(id: number): Promise<void> {
        const stmt = this.db.prepare('DELETE FROM Posts WHERE id = ?');
        const info = stmt.run(id);

        if (info.changes === 0) {
            throw new NotFoundException(`Post with id ${id} not found`);
        }
    }
}