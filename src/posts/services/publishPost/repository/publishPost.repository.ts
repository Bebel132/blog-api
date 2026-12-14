import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";

@Injectable()
export class PublishPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async publishPost(id: number) : Promise<void> {
        await this.db.run('UPDATE Posts SET is_draft = 0 WHERE id = ?', [id]);
    }
}