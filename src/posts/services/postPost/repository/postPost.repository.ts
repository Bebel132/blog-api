import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { PostPostInputDto } from "../dto/postPostInput.dto.js";

@Injectable()
export class PostPostRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async insertPost(dto: PostPostInputDto): Promise<void> {
        await this.db.run('INSERT INTO Posts (title, created_at, is_draft) VALUES (?, ?, ?)');
    }
}