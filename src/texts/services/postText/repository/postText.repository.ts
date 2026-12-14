import { Inject, Injectable } from "@nestjs/common";
import { DatabaseModule, DB_CONNECTION } from "../../../../shared/database/database.module.js";
import { SQLiteWrapper } from "../../../../shared/database/sqlite-wrapper.js";
import { PostTextInputDto } from "../dto/postTextInput.dto.js";

@Injectable()
export class PostTextRepository {
    constructor(@Inject(DB_CONNECTION) private readonly db: SQLiteWrapper) { }

    async insertText(dto: PostTextInputDto): Promise<void> {
        await this.db.run('INSERT INTO Texts (Content, created_at, sectionId) VALUES (?, ?, ?)', [
            dto.content,
            new Date().toISOString(),
            dto.sectionId
        ]);
    }
}