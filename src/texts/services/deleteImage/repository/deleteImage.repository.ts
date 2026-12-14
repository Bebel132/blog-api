import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";

@Injectable()
export class DeleteImageRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }
    
    async deleteImage(id: number): Promise<void> {
        await this.db.run('UPDATE texts SET image = NULL WHERE id = ?', [id]);
    }
}