import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { PostSectionInputDto } from "../dto/postSectionInput.dto.js";

@Injectable()
export class PostSectionRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async insertSection(dto: PostSectionInputDto): Promise<void> {
        await this.db.run('INSERT INTO Sections (title, created_at, postId) VALUES (?, ?, ?)');
    }
}