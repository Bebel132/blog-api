import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";

@Injectable()
export class DeleteTextRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async deleteText(id: number): Promise<void> {
        await this.db.run('DELETE FROM Texts WHERE id = ?', [id]);
    }
}