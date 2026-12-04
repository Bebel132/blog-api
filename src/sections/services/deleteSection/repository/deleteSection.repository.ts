import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import betterSqlite3 from "better-sqlite3";

@Injectable()
export class DeleteSectionRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: betterSqlite3.Database) { }

    async deleteSection(id: number): Promise<void> {
        const stmt = this.db.prepare('DELETE FROM Sections WHERE id = ?');
        const info = stmt.run(id);

        if (info.changes === 0) {
            throw new NotFoundException(`Section with id ${id} not found`);
        }
    }
}